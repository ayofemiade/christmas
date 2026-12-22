// Fetches the drawings along the way: near ones first, and of each travel every sixth one first, so there is always
// something to show. Files stay packed until the playhead comes near, because unpacked pictures are large.
export type Wanted = { url: string; cost: number; hot: boolean };
type Item = {
  state: "new" | "busy" | "packed" | "gone";
  blob?: Blob;
  bitmap?: ImageBitmap;
  opening?: boolean;
  tries: number;
  again: number;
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

/** Away from the page where the browser can, so nothing on screen waits for it. */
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

export function createPictures(changed: () => void) {
  const items = new Map<string, Item>();
  const stop = new AbortController();
  let fetching = 0;
  let opening = 0;
  let wanted: Wanted[] = [];

  const item = (url: string) => {
    let one = items.get(url);
    if (!one) items.set(url, (one = { state: "new", tries: 0, again: 0 }));
    return one;
  };
  async function fetchOne(url: string, one: Item) {
    one.state = "busy";
    fetching++;
    try {
      const answer = await fetch(url, { signal: stop.signal });
      if (!answer.ok) throw new Error(`${answer.status}`);
      one.blob = await answer.blob();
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
  async function openOne(one: Item) {
    one.opening = true;
    opening++;
    try {
      const bitmap = await unpack(one.blob!);
      if (stop.signal.aborted) bitmap.close();
      else one.bitmap = bitmap;
      changed();
    } catch {
      one.state = "gone";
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
      else if (hot && one.state === "packed" && !one.bitmap && !one.opening && opening < 3)
        void openOne(one);
    }
  }
  return {
    /** The whole wish list, nearest first. What is no longer near is packed away again. */
    want(list: Wanted[]) {
      wanted = list.sort((a, b) => a.cost - b.cost);
      const hot = new Set(wanted.filter((w) => w.hot).map((w) => w.url));
      for (const [url, one] of items)
        if (one.bitmap && !hot.has(url)) {
          one.bitmap.close();
          one.bitmap = undefined;
        }
      pump();
    },
    get: (url: string) => items.get(url)?.bitmap,
    stop() {
      stop.abort();
      items.forEach((one) => one.bitmap?.close());
      items.clear();
    },
  };
}
