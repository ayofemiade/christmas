// Fetches the drawings along the way: near ones first, and of each travel every sixth one first, so there is always
// something to show. Files stay packed until the playhead comes near, because unpacked pictures are large.
// The fetching and unpacking happen in a worker where the browser has one, so the page itself only paints.
export type Wanted = { url: string; cost: number; hot: boolean };
/** A sheet of drawings for one act: each `w` by `h`, `cols` to a row. */
export type Cells = { w: number; h: number; cols: number; n: number };
/** A drawing unpacked, or a sheet unpacked and cut into its drawings. */
type Opened = { bitmap?: ImageBitmap; cells?: ImageBitmap[] };
type Item = {
  state: "new" | "busy" | "packed" | "gone";
  bitmap?: ImageBitmap;
  cells?: ImageBitmap[];
  opening?: boolean;
  tries: number;
  again: number;
};
/** Where the files are fetched and unpacked. */
type Loader = {
  fetch(url: string): Promise<void>;
  open(url: string, cells?: Cells): Promise<Opened>;
  stop(): void;
};

/** The small format if this browser can read it. Older iPhones cannot. */
export async function pictureFormat(): Promise<"avif" | "webp"> {
  const dot = new Image();
  dot.src =
    "data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADrbWV0YQAAAAAAAAAhaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAAAAAAAOcGl0bQAAAAAAAQAAAB5pbG9jAAAAAEQAAAEAAQAAAAEAAAETAAAAJwAAAChpaW5mAAAAAAABAAAAGmluZmUCAAAAAAEAAGF2MDFDb2xvcgAAAABqaXBycAAAAEtpcGNvAAAAFGlzcGUAAAAAAAAAAgAAAAIAAAAQcGl4aQAAAAADCAgIAAAADGF2MUOBAAwAAAAAE2NvbHJuY2x4AAEADQAGgAAAABdpcG1hAAAAAAAAAAEAAQQBAoMEAAAAL21kYXQSAAoIGAA2iAhoNCAyGRrHh4XhzDDDAoAAAJA1jjx+rpTMfMzq7EA=";
  return dot.decode().then(
    () => "avif" as const,
    () => "webp" as const,
  );
}

/** On the page itself, for a browser that cannot do it in a worker. */
function pageLoader(): Loader {
  const packed = new Map<string, Blob>();
  const stop = new AbortController();
  const idle = () =>
    new Promise<void>((go) =>
      typeof requestIdleCallback === "function"
        ? requestIdleCallback(() => go(), { timeout: 400 })
        : setTimeout(go, 16),
    );
  async function unpack(blob: Blob) {
    try {
      return await createImageBitmap(blob);
    } catch {
      const url = URL.createObjectURL(blob);
      try {
        const img = new Image();
        img.src = url;
        await img.decode();
        return await createImageBitmap(img);
      } finally {
        URL.revokeObjectURL(url);
      }
    }
  }
  return {
    async fetch(url) {
      const answer = await fetch(url, { signal: stop.signal });
      if (!answer.ok) throw new Error(`${answer.status}`);
      packed.set(url, await answer.blob());
    },
    async open(url, spec) {
      const blob = packed.get(url);
      if (!blob) throw new Error("not fetched");
      const whole = await unpack(blob);
      if (!spec) return { bitmap: whole };
      // One drawing at a time, when the page has a moment, so cutting never holds a frame up.
      const cells: ImageBitmap[] = [];
      try {
        for (let k = 0; k < spec.n; k++) {
          await idle();
          const { w, h, cols } = spec;
          cells.push(
            await createImageBitmap(whole, (k % cols) * w, Math.floor(k / cols) * h, w, h),
          );
        }
      } catch {
        cells.forEach((cell) => cell.close());
        return { bitmap: whole };
      }
      whole.close();
      return { cells };
    },
    stop: () => stop.abort(),
  };
}

/** In a worker: the page is told when a file has come, and is handed what was unpacked without a copy. */
function workerLoader(broken: () => void): Loader | undefined {
  let worker: Worker;
  try {
    worker = new Worker(new URL("./picture-worker.ts", import.meta.url), { type: "module" });
  } catch {
    return undefined;
  }
  let next = 0;
  const waiting = new Map<number, { done: (o: Opened) => void; fail: () => void }>();
  worker.onmessage = ({ data }: MessageEvent<{ id: number; ok: boolean } & Opened>) => {
    const one = waiting.get(data.id);
    waiting.delete(data.id);
    if (!one) return [data.bitmap, ...(data.cells ?? [])].forEach((b) => b?.close());
    if (data.ok) one.done(data);
    else one.fail();
  };
  worker.onerror = () => {
    waiting.forEach((one) => one.fail());
    waiting.clear();
    worker.terminate();
    broken();
  };
  const ask = (message: object) =>
    new Promise<Opened>((done, fail) => {
      const id = ++next;
      waiting.set(id, { done, fail: () => fail(new Error("worker")) });
      worker.postMessage({ ...message, id });
    });
  return {
    fetch: async (url) => void (await ask({ kind: "fetch", url })),
    open: (url, cells) => ask({ kind: "open", url, cells }),
    stop() {
      waiting.clear();
      worker.terminate();
    },
  };
}

export function createPictures(changed: () => void, sheetOf: (url: string) => Cells | undefined) {
  const items = new Map<string, Item>();
  const stop = new AbortController();
  let fetching = 0;
  let opening = 0;
  let wanted: Wanted[] = [];
  // If the worker fails, the page carries on by itself, and fetches again what the worker held.
  let loader: Loader =
    workerLoader(() => {
      loader = pageLoader();
      for (const one of items.values()) if (one.state === "packed") one.state = "new";
      pump();
    }) ?? pageLoader();

  const release = (one: Item) => {
    one.bitmap?.close();
    one.bitmap = undefined;
    one.cells?.forEach((c) => c.close());
    one.cells = undefined;
  };
  const item = (url: string) => {
    let one = items.get(url);
    if (!one) items.set(url, (one = { state: "new", tries: 0, again: 0 }));
    return one;
  };
  async function fetchOne(url: string, one: Item) {
    one.state = "busy";
    fetching++;
    try {
      await loader.fetch(url);
      one.state = "packed";
    } catch {
      one.tries++;
      one.again = performance.now() + 800 * 3 ** one.tries;
      one.state = one.tries > 3 ? "gone" : "new";
      // Somebody who is not scrolling still gets a second try.
      if (one.state === "new" && !stop.signal.aborted) setTimeout(pump, 850 * 3 ** one.tries);
    }
    fetching--;
    if (!stop.signal.aborted) pump();
  }
  async function openOne(url: string, one: Item) {
    one.opening = true;
    opening++;
    try {
      const { bitmap, cells } = await loader.open(url, sheetOf(url));
      if (stop.signal.aborted) [bitmap, ...(cells ?? [])].forEach((b) => b?.close());
      else {
        one.bitmap = bitmap;
        one.cells = cells;
      }
      changed();
    } catch {
      // A worker that gave up has handed over to the page, which fetches it again.
      if (one.state === "packed") one.state = one.tries++ > 2 ? "gone" : "new";
    }
    one.opening = false;
    opening--;
    if (!stop.signal.aborted) pump();
  }
  function pump() {
    if (stop.signal.aborted) return;
    const now = performance.now();
    for (const { url, hot } of wanted) {
      if (fetching >= 4 && opening >= 3) return;
      const one = item(url);
      if (one.state === "new" && fetching < 4 && now >= one.again) void fetchOne(url, one);
      else if (
        hot &&
        one.state === "packed" &&
        !one.bitmap &&
        !one.cells &&
        !one.opening &&
        opening < 3
      )
        void openOne(url, one);
    }
  }
  return {
    /** The whole wish list, nearest first. What is no longer near is packed away again. */
    want(list: Wanted[]) {
      wanted = list.sort((a, b) => a.cost - b.cost);
      const hot = new Set(wanted.filter((w) => w.hot).map((w) => w.url));
      for (const [url, one] of items) if ((one.bitmap || one.cells) && !hot.has(url)) release(one);
      pump();
    },
    get: (url: string) => items.get(url)?.bitmap,
    /** Downloaded, or given up on. */
    settled: (url: string) => ["packed", "gone"].includes(items.get(url)?.state ?? ""),
    /** One drawing of a sheet. */
    cell: (url: string, k: number) => items.get(url)?.cells?.[k],
    stop() {
      stop.abort();
      loader.stop();
      items.forEach(release);
      items.clear();
    },
  };
}
