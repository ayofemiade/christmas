// Fetches and unpacks the drawings away from the page, so a phone's page thread is left for scrolling and painting.
// Files stay packed here; the page asks for one to be unpacked when the playhead comes near, and gets it without a copy.
/// <reference lib="webworker" />
import type { Cells } from "./pictures";

type Ask =
  | { kind: "fetch"; id: number; url: string }
  | { kind: "open"; id: number; url: string; cells?: Cells }
  | { kind: "forget"; url: string };

const packed = new Map<string, Blob>();
const me = self as unknown as DedicatedWorkerGlobalScope;

me.onmessage = async ({ data }: MessageEvent<Ask>) => {
  if (data.kind === "forget") return void packed.delete(data.url);
  const { id, url } = data;
  try {
    if (data.kind === "fetch") {
      const answer = await fetch(url);
      if (!answer.ok) throw new Error(`${answer.status}`);
      packed.set(url, await answer.blob());
      return me.postMessage({ id, ok: true });
    }
    const blob = packed.get(url);
    if (!blob) throw new Error("not fetched");
    const whole = await createImageBitmap(blob);
    if (!data.cells) return me.postMessage({ id, ok: true, bitmap: whole }, [whole]);
    // A sheet of drawings is sent cut up: drawing from a whole sheet would send all of it to the GPU at once.
    const { w, h, cols, n } = data.cells;
    const cells: ImageBitmap[] = [];
    try {
      for (let k = 0; k < n; k++)
        cells.push(await createImageBitmap(whole, (k % cols) * w, Math.floor(k / cols) * h, w, h));
    } catch {
      // Cut or not, the act is shown: the whole sheet goes instead.
      cells.forEach((cell) => cell.close());
      return me.postMessage({ id, ok: true, bitmap: whole }, [whole]);
    }
    whole.close();
    me.postMessage({ id, ok: true, cells }, cells);
  } catch {
    me.postMessage({ id, ok: false });
  }
};
