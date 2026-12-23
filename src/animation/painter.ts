// Puts one moment of the journey on the canvas. Everything follows from the playhead, so going back is the same
// as going forward. Only acting has a clock of its own: it plays on arriving and plays backwards on going back.
import { align, between, type Camera } from "./camera";
import {
  ease,
  LENGTH,
  locate,
  soft,
  STEPS,
  WORDS,
  presence,
  type Rest,
  type Shape,
} from "./journey";
import { createPictures, pictureFormat, type Cells, type Wanted } from "./pictures";
import { createWeather, type Depth, type Puff } from "./weather";

type Sheet = { file: string; box: number[]; size: number[]; cols: number; mb?: number };
type Run = { from: string; parts: { at: number[]; sheets: Sheet[] }[]; star?: number };
/** What export.py writes next to the pictures. */
type Map_ = {
  runs: Record<string, Run>;
  blinks: Record<string, Sheet[]>;
  stars: Record<string, number[]>;
  stills: Record<string, { star?: { hook: number[] } }>;
  travels: Record<string, { cameras?: Camera[]; smoke?: number[][][]; n?: number }>;
  /** Pictures painted in two layers: what the near things hide, and the near things alone. x, y, w, h. */
  layers?: Record<string, { behind: number[]; front: number[] }>;
  /** Where the tree's lights, turned down, lie on a resting picture. They breathe against the still. */
  glow?: Record<string, number[]>;
  /** Resting pictures with a small picture of how far everything is, for the snow. */
  depth?: string[];
};
/** x, y, width and height of the whole picture on the canvas */
type View = { x: number; y: number; w: number; h: number };

const PICTURE: Record<Shape, [number, number]> = { wide: [1920, 1080], phone: [828, 1800] };
/** Samuel's mouth. His is the one breath that is seen. */
const SAMUEL: Record<Shape, [number, number]> = { wide: [0.6, 0.514], phone: [0.67, 0.467] };
const VERSION = 3;
/** How far ahead pictures are fetched, in screens; further for somebody scrolling fast. Packed, they are small. */
const AHEAD = 9;
/** While the visitor is still at the title, the first part of the story is downloaded this far ahead. */
const PRIME = 16;
/** The line under the title fills as the first screens of that arrive. */
const FIRST = 6;
/**
 * Unpacked pictures are large, so they are unpacked ahead only up to this much memory, in MB, nearest first.
 * What the next half screen needs is always unpacked, whatever this says.
 */
const BUDGET: Record<Shape, number> = { wide: 280, phone: 150 };
const MELT = 0.7;
const EVENING = 6.5;
/**
 * How far the near layer moves when the mouse is at the edge of the screen, against the picture's width
 * and then its height. The far layer stays where it is, so the paper of the page never moves.
 */
const LOOK: Record<string, [number, number]> = { "1.1b": [0.0032, 0], "2.2a": [0.0042, 0.0016] };
const part = (t: number, a: number, b: number) => Math.min(1, Math.max(0, (t - a) / (b - a)));
const follow = (v: number, to: number, dt: number, speed: number) =>
  v + (to - v) * (1 - Math.exp(-dt * speed));
/** Paper on 44 cm of wool. It swings as a real one would, and then it stops. */
export const swing = (t: number) =>
  t <= 0 ? 0 : 5 * Math.exp(-t / 0.9) * Math.sin((2 * Math.PI * t) / 1.33);

export type Parts = {
  root: HTMLElement;
  picture: HTMLCanvasElement;
  air: HTMLCanvasElement;
  words: HTMLElement[];
  /** Less movement was asked for: places dissolve into each other and nobody is hurried along. */
  calm: boolean;
  /** Called on reaching another step, for the sound. */
  reached: (step: string, scene: number) => void;
};

export function createPainter({ root, picture, air, words, calm, reached }: Parts) {
  const ink = picture.getContext("2d", { alpha: false })!;
  const weather = createWeather(air);
  const stage = picture.parentElement!;
  const shape: Shape = stage.clientWidth > stage.clientHeight ? "wide" : "phone";
  let map: Map_ | undefined;
  let format: "avif" | "webp" = "avif";
  let dirty = true;
  /** Every sheet of drawings, by its address: how to cut it. */
  let sheets: Map<string, Cells> | undefined;
  const pictures = createPictures(
    () => (dirty = true),
    (address) => {
      if (!map) return;
      if (!sheets) {
        sheets = new Map();
        for (const run of Object.values(map.runs))
          for (const { at, sheets: list } of run.parts)
            for (const { file, size, cols } of list)
              sheets.set(url(file), { w: size[0], h: size[1], cols, n: at.length });
        // a blink is eyes open and eyes closed
        for (const list of Object.values(map.blinks))
          for (const { file, size, cols } of list)
            sheets.set(url(file), { w: size[0], h: size[1], cols, n: 2 });
      }
      return sheets.get(address);
    },
  );
  const url = (file: string) =>
    `/pictures/${VERSION}/${shape}/${file}.${file.startsWith("d/") ? "webp" : format}`;
  const image = (file: string) => pictures.get(url(file));
  const away = new AbortController();

  // ---------- where we are ----------
  let target = 0;
  let s = -1;
  let evening = calm ? EVENING : 0;
  let alive = !calm;
  /** Seconds played of every act, one list for each step. */
  const clocks = STEPS.map((step) => (step.kind === "rest" ? step.acts.map(() => 0) : []));
  const lengthOf = (step: Rest, k: number) => {
    if (calm) return 0.6;
    const { run, melt } = step.acts[k];
    return (map?.runs[run]?.parts.at(-1)!.at.at(-1) ?? 1) + 0.1 + (melt ? MELT : 0);
  };
  /** 0 while scrolling, 1 at rest: then the camera settles on the nearest real drawing. */
  let settle = 0;
  let free = 0; // how long the star has been hanging free
  let blink = 3;
  let stood = 0; // how long we have been at this place

  function measure() {
    const unit = (root.offsetHeight - stage.offsetHeight) / LENGTH;
    target = Math.min(LENGTH, Math.max(0, -root.getBoundingClientRect().top / unit));
  }

  // ---------- what to have ready ----------
  let asked = -1;
  /** How fast the visitor is going, in screens a second, smoothed. */
  let pace = 0;
  /** About how much memory a picture takes unpacked, in MB. */
  let weights: Map<string, number> | undefined;
  function weight(file: string) {
    if (!weights) {
      weights = new Map();
      for (const run of Object.values(map!.runs))
        for (const { sheets: list } of run.parts)
          for (const { file: f, mb } of list) weights.set(f, mb ?? 20);
    }
    const [w, h] = PICTURE[shape];
    if (weights.has(file)) return weights.get(file)!;
    if (file.startsWith("t/")) return (w * h * 4) / 1048576 / 2.25; // travels are drawn at two thirds
    if (file.startsWith("d/")) return 0.1;
    if (/-(star|dim|front|behind|lit\d)$/.test(file)) return 2;
    return (w * h * 4) / 1048576;
  }
  function gather() {
    if (!map) return;
    asked = s;
    const atTitle = s < 0.6;
    const ahead = atTitle ? PRIME : Math.min(14, AHEAD + pace * 2);
    const list = new Map<string, Wanted & { far: number; mb: number }>();
    const add = (file: string, at: number, extra: number, near: number) => {
      const far = at - s;
      const cost = (far < 0 ? -far * 1.6 : far) + extra;
      const name = url(file);
      if (cost > ahead) return;
      // The same picture may be wanted by two steps: the nearer wish counts.
      const was = list.get(name);
      const hot = far > -near * 0.7 && far < near;
      list.set(name, {
        url: name,
        cost: Math.min(cost, was?.cost ?? 99),
        hot: hot || !!was?.hot,
        far: Math.min(far, was?.far ?? 99),
        mb: weight(file),
      });
    };
    STEPS.forEach((step, i) => {
      const { start, len } = step;
      if (start - s > ahead || s - start - len > 4) return;
      // a place is as near as its nearest edge
      const at = Math.min(Math.max(s, start), start + len);
      if (step.kind === "rest") {
        if (step.start === 0 && !calm)
          ["1.1-dark", ...[0, 1, 2, 3, 4].map((i) => `1.1-lit${i}`)].forEach((f) =>
            add(f, at, 0, 0.3),
          );
        if (!step.acts.length) add(step.still, at, -0.4, 0.9);
        else if (step.acts[0].melt) add(step.still, at, -0.4, 0.9);
        step.acts.forEach(({ run }) => {
          const { from, parts } = map!.runs[run];
          add(from, at, -0.4, 0.9);
          add(run, at, -0.3, 0.9);
          if (!calm)
            parts.forEach(({ sheets }) => sheets.forEach(({ file }) => add(file, at, 0.1, 0.7)));
        });
        if (step.star) add(`${step.star}-star`, at, 0, 0.8);
        if (map!.depth?.includes(step.still)) add(`d/${step.still}`, at, 0.3, 0.6);
        if (!calm && map!.glow?.[step.still]) add(`${step.still}-dim`, at, 0.8, 0.5);
        if (looks && map!.layers?.[step.still])
          [`${step.still}-behind`, `${step.still}-front`].forEach((f) => add(f, at, 0.6, 0.5));
        if (!calm) map!.blinks[last(step)]?.forEach(({ file }) => add(file, at, 1, 0.4));
      } else if (step.kind === "dive") {
        add(step.from, at, -0.2, 0.9);
        add(step.to, at, -0.2, 0.9);
      } else {
        [edge(i, false), edge(i, true)].forEach((file) => {
          add(file, at, -0.1, 0.9);
          if (map!.stars[file]) add(`${file}-star`, at, 0, 0.8);
        });
        if (calm) return;
        const ids = step.kind === "go" ? step.travels : [step.wash];
        ids.forEach((id, k) => {
          const n = count(id);
          for (let i = 0; i < n; i++) {
            const p = (k + inverse(i / (n - 1))) / ids.length;
            const level = i % 6 === 0 || i === n - 1 ? 0 : i % 2 === 0 ? 1.1 : 2;
            add(`t/${id}/${String(i).padStart(2, "0")}`, start + p * len, level, 0.5);
          }
        });
      }
    });
    // Then what lies ahead is made ready too, nearest first, as far as memory allows: further for a fast visitor.
    const all = [...list.values()].sort((a, b) => a.cost - b.cost);
    const lead = Math.min(3, 1.4 + pace * 0.8);
    let used = all.reduce((sum, w) => sum + (w.hot ? w.mb : 0), 0);
    for (const w of all) {
      if (w.hot || w.far > lead || w.far < -0.5 || used + w.mb > BUDGET[shape]) continue;
      w.hot = true;
      used += w.mb;
    }
    pictures.want(all.map(({ url, cost, hot }) => ({ url, cost, hot })));
    if (atTitle && primed < 1)
      opening = all.filter((w) => w.cost <= FIRST).map(({ url, mb }) => [url, mb]);
  }
  // ---------- the first part, made ready at the title ----------
  let opening: [string, number][] = [];
  let primed = 0;
  function prime() {
    if (primed >= 1 || !opening.length) return;
    let have = 0;
    let all = 0;
    for (const [url, mb] of opening) {
      all += mb;
      if (pictures.settled(url)) have += mb;
    }
    const was = primed;
    primed = all ? have / all : 1;
    if (primed === was) return;
    title.style.setProperty("--loaded", primed.toFixed(3));
    if (primed >= 1) title.dataset.primed = "true";
  }
  const count = (id: string) => map!.travels[id]?.cameras?.length ?? map!.travels[id]?.n ?? 0;
  const last = (step: Rest) => step.acts.at(-1)?.run ?? step.still;

  // ---------- the mouse ----------
  // Only a real mouse or trackpad, never touch, never with less motion asked for.
  const looks = !calm && matchMedia("(hover: hover) and (pointer: fine)").matches;
  /** Where the mouse is, -1 to 1 across the stage, and where the eye has got to. */
  const aim = { x: 0, y: 0 };
  const look = { x: 0, y: 0 };
  if (looks) {
    const point = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const r = stage.getBoundingClientRect();
      aim.x = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
      aim.y = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1));
    };
    const rest = () => (aim.x = aim.y = 0);
    addEventListener("pointermove", point, { passive: true, signal: away.signal });
    document.documentElement.addEventListener("pointerleave", rest, { signal: away.signal });
    addEventListener("blur", rest, { signal: away.signal });
  }
  // ---------- the tree's lights ----------
  /** 0 to 1: how much the lights breathe here. It comes and goes softly. */
  let breathing = 0;
  let glowing = 0;
  /** The lights changed and nothing else did. */
  let glow = false;
  /** Where the tree's lights are on the canvas just now, with a little to spare. */
  function lights(i: number, p: number): View | undefined {
    const step = STEPS[i];
    const dim = step.kind === "rest" && map?.glow?.[firstOf(step)];
    if (!dim || step.kind !== "rest") return;
    const v = zoomed(frame(), calm ? 1 : 1 + step.creep * p);
    const [x, y, w, h] = dim;
    const left = Math.floor(v.x + x * v.w) - 2;
    const top = Math.floor(v.y + y * v.h) - 2;
    return {
      x: left,
      y: top,
      w: Math.ceil(v.x + (x + w) * v.w) + 2 - left,
      h: Math.ceil(v.y + (y + h) * v.h) + 2 - top,
    };
  }
  // ---------- drawing ----------
  /** The whole picture, filling the stage. On a phone its width is the screen's width. */
  function frame(): View {
    const { width: W, height: H } = picture;
    const [pw, ph] = PICTURE[shape];
    const k = Math.max(W / pw, H / ph);
    return {
      x: (W - pw * k) / 2,
      y: (H - ph * k) * (shape === "wide" ? 0.35 : 0.5),
      w: pw * k,
      h: ph * k,
    };
  }
  const zoomed = (v: View, k: number, cx = 0.5, cy = 0.46): View => ({
    x: v.x + v.w * cx * (1 - k),
    y: v.y + v.h * cy * (1 - k),
    w: v.w * k,
    h: v.h * k,
  });
  /** Whether a picture laid here hides the whole canvas. */
  const covers = (r: View) =>
    r.x <= 0 && r.y <= 0 && r.x + r.w >= picture.width && r.y + r.h >= picture.height;
  /** False when something on the picture was missing and stood in for. */
  let whole = true;
  function lay(file: string, v: View, alpha = 1) {
    const img = image(file);
    if (!img && alpha > 0) whole = false;
    if (!img || alpha <= 0) return !!img;
    ink.globalAlpha = alpha;
    ink.drawImage(img, v.x, v.y, v.w, v.h);
    ink.globalAlpha = 1;
    return true;
  }
  /** A whole place. Where the star hangs free, the still has none, so it is hung there. */
  function place(file: string, v: View, alpha = 1) {
    const ok = lay(file, v, alpha);
    if (ok && alpha > 0 && map!.stars[file] && file !== "6.4a")
      hang(file, v, calm ? 0 : swing(free), alpha);
    return ok;
  }
  function patch({ file, box, size, cols }: Sheet, i: number, v: View) {
    const cell = pictures.cell(url(file), i);
    if (cell)
      return ink.drawImage(
        cell,
        v.x + box[0] * v.w,
        v.y + box[1] * v.h,
        box[2] * v.w,
        box[3] * v.h,
      );
    const img = image(file);
    if (!img) return;
    const [w, h] = size;
    ink.drawImage(
      img,
      (i % cols) * w,
      Math.floor(i / cols) * h,
      w,
      h,
      v.x + box[0] * v.w,
      v.y + box[1] * v.h,
      box[2] * v.w,
      box[3] * v.h,
    );
  }
  /** The travel at any point between two drawings. Both are moved to where the camera is, then one gives way. */
  function glide(id: string, f: number, v: View, alpha: number) {
    const { cameras } = map!.travels[id];
    const end = count(id) - 1;
    /** Where a drawing goes once it is moved to where the camera is. */
    const spot = ({ i }: { i: number }): View => {
      if (!cameras) return v;
      const { scale, x, y } = align(cameras[i], cameraAt(cameras, f), shape);
      const k = Math.min(1.6, Math.max(0.6, scale));
      return { x: v.x + x * v.w, y: v.y + y * v.h, w: v.w * k, h: v.h * k };
    };
    // A drawing not yet here may be stood in for by a near one, but only if, moved to where the camera is,
    // it still fills the screen: a far one would show as a smaller picture inside the picture.
    const find = (from: number, way: 1 | -1) => {
      for (let i = from; i >= 0 && i <= end && Math.abs(i - from) < 4; i += way) {
        const img = image(`t/${id}/${String(i).padStart(2, "0")}`);
        if (img && (i === from || !cameras || covers(spot({ i })))) return { img, i };
      }
    };
    const low = find(Math.min(end, Math.floor(f)), -1);
    const high = find(Math.min(end, Math.floor(f) + 1), 1);
    if (low?.i !== Math.min(end, Math.floor(f)) || (f < end && high?.i !== Math.floor(f) + 1))
      whole = false;
    const one = !low || (high && f - low.i > high.i - f) ? high! : low;
    if (!one) return false;
    const lay = (it: typeof one, strength: number, at = spot(it)) => {
      if (strength <= 0.002) return;
      ink.globalAlpha = Math.min(1, strength);
      ink.drawImage(it.img, at.x, at.y, at.w, at.h);
      ink.globalAlpha = 1;
    };
    // Drawings far apart are not blended: that would show a person twice.
    const pair = !!low && !!high && high.i - low.i === 1;
    const t = pair ? (f - low!.i) / (high!.i - low!.i) : 0;
    const turn = cameras ? soft((t - 0.4) / 0.2) : t;
    // The drawings have no clear parts, so whatever a whole drawing covers need not be drawn first.
    const top = pair && cameras && alpha === 1 ? high! : one;
    const topAt = spot(top);
    // A moved drawing can leave a thin edge free. First the same drawing unmoved, then both moved ones.
    if (alpha === 1 && !covers(topAt)) {
      ink.drawImage(one.img, v.x, v.y, v.w, v.h);
      if (top !== one) lay(one, 1);
    }
    lay(top, alpha, topAt);
    if (!pair) return true;
    if (!cameras) lay(high!, alpha * turn);
    else lay(alpha === 1 ? low! : high!, alpha * (alpha === 1 ? 1 - turn : turn));
    return true;
  }
  const cameraAt = (cameras: Camera[], f: number) => {
    const i = Math.min(cameras.length - 2, Math.max(0, Math.floor(f)));
    return between(cameras[i], cameras[i + 1], f - i);
  };
  /** The still a step begins or ends on. */
  function edge(i: number, end: boolean): string {
    const step = STEPS[i];
    if (step.kind === "rest") return end ? last(step) : firstOf(step);
    if (step.kind === "dive") return end ? step.to : step.from;
    const beside = i + (end ? 1 : -1);
    // Two travels with no stop between them meet at the picture both are named after.
    if (step.kind === "go" && STEPS[beside].kind === "go")
      return end ? step.travels.at(-1)!.split("-")[1] : step.travels[0].split("-")[0];
    return edge(beside, !end);
  }
  const firstOf = (step: Rest) =>
    step.acts[0] && !step.acts[0].melt && map ? map.runs[step.acts[0].run].from : step.still;

  /** People on the stage: which drawing of which act. */
  function play(step: Rest, i: number, v: View) {
    if (i === 0 && !calm && evening < EVENING && image("1.1-dark")) return nightfall(v);
    const at = clocks[i];
    let k = at.length - 1;
    while (k >= 0 && at[k] <= 0) k--;
    if (k < 0) return layered(firstOf(step), v);
    const { run: id, melt } = step.acts[k];
    const run = map!.runs[id];
    const before = k ? step.acts[k - 1].run : firstOf(step);
    if (calm) {
      lay(before, v);
      return lay(id, v, soft(at[k] / lengthOf(step, k)));
    }
    const t = at[k] - (melt ? MELT : 0);
    if (at[k] >= lengthOf(step, k)) {
      if (!lay(id, v)) return false;
      const eyes = blink < 0 && at.length - 1 === k ? map!.blinks[id] : undefined;
      eyes?.forEach((sheet) => patch(sheet, -blink > 0.06 && -blink < 0.18 ? 1 : 0, v));
      return true;
    }
    if (t < 0) {
      lay(before, v);
      return lay(run.from, v, soft(at[k] / MELT));
    }
    if (!lay(run.from, v)) return false;
    // Elian comes in at the edge of the picture, so the first drawings fade in.
    if (id === "5.1b") ink.globalAlpha = part(t, run.parts[0].at[0], run.parts[0].at[0] + 0.4);
    for (const { at: times, sheets } of run.parts) {
      const n = times.findLastIndex((time) => time <= t);
      if (n >= 0) sheets.forEach((sheet) => patch(sheet, n, v));
    }
    ink.globalAlpha = 1;
    return true;
  }
  /** A resting picture, with its near things moved a little towards where the mouse is. */
  function layered(file: string, v: View) {
    const ok = lay(file, v);
    const dim = map!.glow?.[file];
    if (ok && dim && breathing) {
      // the tree's lights swell and settle, slowly, about every seven seconds
      const [x, y, w, h] = dim;
      const k = 0.5 - 0.5 * Math.cos((glowing * Math.PI * 2) / 6.8);
      if (image(`${file}-dim`))
        lay(
          `${file}-dim`,
          { x: v.x + x * v.w, y: v.y + y * v.h, w: w * v.w, h: h * v.h },
          0.7 * k * breathing,
        );
    }
    const layers = map!.layers?.[file];
    const behind = image(`${file}-behind`);
    const front = image(`${file}-front`);
    if (!ok || !layers || !behind || !front || (look.x === 0 && look.y === 0)) return ok;
    const [bx, by, bw, bh] = layers.behind;
    const [fx, fy, fw, fh] = layers.front;
    const [mx, my] = LOOK[file] ?? [0, 0];
    ink.drawImage(behind, v.x + bx * v.w, v.y + by * v.h, bw * v.w, bh * v.h);
    ink.drawImage(
      front,
      v.x + (fx - look.x * mx) * v.w,
      v.y + (fy - look.y * my) * v.h,
      fw * v.w,
      fh * v.h,
    );
    return ok;
  }
  /** Evening falls. The windows come on, house by house, and then it is night. */
  function nightfall(v: View) {
    lay("1.1-dark", v);
    [0.5, 1.0, 1.5, 2.2, 2.9].forEach((at, i) =>
      lay(`1.1-lit${i}`, v, soft(part(evening, at, at + 0.5))),
    );
    return lay("1.1b", v, soft(part(evening, 2.2, EVENING)));
  }
  function hang(id: string, v: View, degrees: number, alpha = 1) {
    const img = image(`${id}-star`);
    if (!img) return;
    const [x, y, w, h] = map!.stars[id];
    const [hx, hy] = map!.stills[id].star!.hook;
    ink.save();
    ink.globalAlpha = alpha;
    ink.translate(v.x + hx * v.w, v.y + hy * v.h);
    ink.rotate((degrees * Math.PI) / 180);
    ink.drawImage(img, (x - hx) * v.w, (y - hy) * v.h, w * v.w, h * v.h);
    ink.restore();
  }

  // ---------- how far things are, for the snow ----------
  const distances = new Map<string, Omit<Depth, "at">>();
  const reader = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
  /** Read once for each place: the grey values, and the nearest and farthest that matter. */
  function distance(id: string) {
    const known = distances.get(id);
    if (known || !reader || !map?.depth?.includes(id)) return known;
    const img = image(`d/${id}`);
    if (!img) return undefined;
    const { width: w, height: h } = img;
    reader.canvas.width = w;
    reader.canvas.height = h;
    reader.drawImage(img, 0, 0);
    const rgba = reader.getImageData(0, 0, w, h).data;
    const data = new Uint8Array(w * h);
    for (let k = 0; k < data.length; k++) data[k] = rgba[k * 4];
    const sorted = data.filter((g) => g < 255).sort();
    const metres = (q: number) => 0.3 * 400 ** (sorted[Math.floor(q * (sorted.length - 1))] / 255);
    const one = { data, w, h, near: metres(0.02) * 0.8, far: metres(0.85) };
    if (sorted.length) distances.set(id, one);
    reader.canvas.width = reader.canvas.height = 0;
    return sorted.length ? one : undefined;
  }

  let smoke: Puff[] = [];
  let lens: Camera | undefined;
  function paint(i: number, p: number) {
    const step = STEPS[i];
    const full = frame();
    smoke = [];
    let seen: Camera | undefined;
    const before = STEPS[i - 1];
    if (step.kind === "rest") {
      const v = zoomed(full, calm ? 1 : 1 + step.creep * p);
      const ok = play(step, i, v);
      if (ok && step.star) {
        const let_go = step.star === "5.5c";
        const k = step.acts.length - 1;
        if (!let_go) hang(step.star, v, calm || step.star === "6.3a" ? 0 : swing(free) * 0.5);
        else if (clocks[i][k] >= (calm ? 0.3 : map!.runs["5.5c"].star!))
          hang(step.star, v, calm ? 0 : swing(free));
      }
      chimneys(i, p, v);
      return ok;
    }
    if (step.kind === "dive") {
      const [x, y] = step.point[shape];
      const inward = step.to === "5.3a";
      const near = (k: number) => (calm ? full : zoomed(full, k, x, y));
      const t = ease(p);
      const a = inward ? near(1 + 0.9 * t * t) : zoomed(full, calm ? 1 : 1 + 0.12 * t);
      const b = inward ? zoomed(full, calm ? 1 : 1.14 - 0.14 * t) : near(1 + 0.7 * (1 - t) ** 2);
      const ok = lay(step.from, a);
      return lay(step.to, b, soft(part(p, 0.3, 0.72))) || ok;
    }
    const ids = step.kind === "go" ? step.travels : [step.wash];
    if (calm || !ids.every(count)) {
      const a = edge(i, false);
      const b = edge(i, true);
      const ok = place(a, full);
      return place(b, full, soft(part(p, 0.35, 0.65))) || ok;
    }
    if (step.kind === "wash") return glide(step.wash, p * (count(step.wash) - 1), full, 1);
    // What is left of the slow step forward at the last place is given back while the camera sets off.
    const left = before?.kind === "rest" ? before.creep * (1 - soft(p / 0.5)) : 0;
    const v = zoomed(full, 1 + left);
    const [a, b] = step.travels;
    const f = b ? part(p, 0, 0.58) : ease(p);
    const cameras = map!.travels[a].cameras!;
    const raw = f * (cameras.length - 1);
    const at = raw + (Math.round(raw) - raw) * soft(settle);
    let ok = false;
    // The large still is laid over the first and last drawing, so arriving is seen as getting sharper, not as a jump.
    const still = (file: string, from: Camera, alpha: number) => {
      const { scale, x, y } = align(from, cameraAt(cameras, at), shape);
      return place(
        file,
        { x: v.x + x * v.w, y: v.y + y * v.h, w: v.w * scale, h: v.h * scale },
        alpha,
      );
    };
    ok = glide(a, at, v, 1);
    // Nothing near enough has arrived yet: the two places give way to each other, whole, until it has.
    if (!ok) {
      const ok2 = place(edge(i, false), full);
      place(edge(i, true), full, soft(part(p, 0.35, 0.65)));
      chimneys(i, p, v);
      return ok2;
    }
    const setOff = 1 - soft(at / 1.2);
    if (setOff > 0 || !ok) ok = still(edge(i, false), cameras[0], ok ? setOff : 1) || ok;
    if (!b) {
      const arrive = soft((at - cameras.length + 2.2) / 1.2);
      const end = cameras.length - 1;
      if (arrive > 0) ok = still(edge(i, true), cameras[end], arrive) || ok;
      else if (p > 0.5 && !image(`t/${a}/${String(Math.round(at)).padStart(2, "0")}`) && !ok)
        ok = place(edge(i, true), full, 1);
      seen = cameraAt(cameras, at);
    } else if (p > 0.42) {
      const g = soft(part(p, 0.42, 1)) * 0.6 + part(p, 0.42, 1) * 0.4;
      const other = map!.travels[b].cameras!;
      const reach = g * (other.length - 1);
      glide(b, reach, full, soft(part(p, 0.42, 0.6)));
      const arrive = soft((reach - other.length + 2.2) / 1.2);
      if (arrive > 0) place(edge(i, true), full, arrive);
    }
    chimneys(i, p, v);
    // Snow in the air is near us, so it slides past as the camera moves.
    if (seen && lens) {
      const { scale, x, y } = align(lens, seen, shape);
      if (Math.abs(x) < 0.3 && Math.abs(y) < 0.3) weather.move(x, y, scale);
    }
    lens = seen;
    return ok;
  }
  /** Which chimneys can be seen from here was worked out when the town was painted. */
  function chimneys(i: number, p: number, v: View) {
    const step = STEPS[i];
    const go = step.kind === "go" ? i : [i - 1, i + 1].find((n) => STEPS[n]?.kind === "go");
    const way = go === undefined ? undefined : STEPS[go];
    if (way?.kind !== "go") return;
    const id = step.kind === "go" || go! > i ? way.travels[0] : way.travels.at(-1)!;
    const { cameras, smoke: list } = map!.travels[id] ?? {};
    if (!cameras || !list || (way.travels[1] && step.kind === "go")) return;
    const f = (step.kind === "go" ? ease(p) : go! > i ? 0 : 1) * (cameras.length - 1);
    const n = Math.round(f);
    const { scale, x, y } = align(cameras[n], cameraAt(cameras, f), shape);
    // A chimney right in front of the camera would show its smoke as separate puffs.
    smoke = (list[n] ?? [])
      .filter(([, , , k]) => k * scale < 0.04)
      .map(([key, sx, sy, k]) => ({
        key,
        x: (v.x + (x + sx * scale) * v.w) / picture.width,
        y: (v.y + (y + sy * scale) * v.h) / picture.height,
        k: (k * scale * v.h) / picture.height,
      }));
  }

  // ---------- the loop ----------
  function act(i: number, dt: number) {
    let moving = false;
    STEPS.forEach((step, n) => {
      if (step.kind !== "rest" || !step.acts.length) return;
      const at = clocks[n];
      if (n !== i) {
        step.acts.forEach((_, k) => (at[k] = n < i ? lengthOf(step, k) : 0));
        return;
      }
      const here = s - step.start;
      for (let k = 0; k < at.length; k++) {
        const whole = lengthOf(step, k);
        const ready = k === 0 || at[k - 1] >= lengthOf(step, k - 1);
        const back = at.slice(k + 1).every((t) => t <= 0);
        if (here >= step.acts[k].at && ready && at[k] < whole) {
          // Somebody in a hurry is not kept waiting.
          const late = k + 1 < at.length ? here >= step.acts[k + 1].at : here > step.len * 0.8;
          at[k] = Math.min(whole, at[k] + dt * (late ? 2.6 : 1));
          moving = true;
          break;
        }
        if (here < step.acts[k].at && back && at[k] > 0) {
          at[k] = Math.max(0, at[k] - dt * 2.6);
          moving = true;
          break;
        }
      }
    });
    return moving;
  }
  const shown = words.map(() => -1);
  const title = root.querySelector<HTMLElement>(".journey-title")!;
  let called = -1;
  function say() {
    // The title leaves with the first turn of the wheel, before the roofs do.
    const name = Math.round((1 - soft((s - 0.08) / 0.5)) * 100) / 100;
    if (name !== called) {
      title.style.opacity = `${(called = name)}`;
      // Gone means gone: its little moving line would otherwise go on being drawn, unseen, on every frame.
      title.toggleAttribute("data-gone", !name);
    }
    WORDS.forEach((line, n) => {
      const v = Math.round(presence(line, s) * 100) / 100;
      if (v === shown[n]) return;
      shown[n] = v;
      const el = words[n];
      el.style.opacity = `${v}`;
      el.style.visibility = v ? "visible" : "hidden";
      // Read aloud in order by a screen reader, whatever is on the stage.
      if (!calm)
        (el.firstElementChild as HTMLElement).style.transform =
          `translateY(${(1 - v) * (line.from + 0.13 > s ? 0.6 : -0.6)}rem)`;
    });
  }

  let before = 0;
  let spent = 0;
  let frames = 0;
  let slow = 0;
  let handle = 0;
  let tone = "";
  function tick(now: number) {
    handle = requestAnimationFrame(tick);
    const gap = before ? (now - before) / 1000 : 0;
    before = now;
    const dt = Math.min(gap, 0.1);
    measure();
    if (s < 0 || Math.abs(target - s) > 5) {
      s = target; // a jump: the End key, or a link to a scene
      dirty = true;
    } else if (s !== target) {
      const from = s;
      s = follow(s, target, dt, calm ? 14 : 7.5);
      if (dt) pace = follow(pace, Math.abs(s - from) / dt, dt, 3);
      if (Math.abs(target - s) < 0.0006) s = target;
      dirty = true;
    } else pace = follow(pace, 0, dt, 3);
    if (Math.abs(s - asked) > 0.04) gather();
    prime();
    const resting = s === target;
    if (resting !== settle >= 1 || (!resting && settle > 0)) {
      settle = resting ? Math.min(1, settle + dt * 2.5) : 0;
      dirty = true;
    }
    const { i, p } = locate(s);
    const step = STEPS[i];
    const acting = !!map && act(i, dt);
    if (acting) dirty = true;
    if (step.start === 0 && evening < EVENING && image("1.1-dark") && image("1.1b")) {
      evening = Math.min(EVENING, evening + dt * (1 + 9 * part(s, 0.15, step.len)));
      dirty = true;
    } else if (i > 0) evening = EVENING;
    stood = stage.dataset.step === step.id ? stood + dt : 0;
    // the star
    const hangs =
      step.kind === "rest" &&
      step.star &&
      (step.star !== "5.5c" || clocks[i].at(-1)! >= (map?.runs["5.5c"]?.star ?? 9));
    free = hangs || (free && step.kind === "go") ? free + dt : 0;
    if (free && free < 6 && !calm) dirty = true;
    if (alive && step.kind === "rest" && map?.blinks[last(step)]) {
      const was = blink;
      blink -= dt;
      if (blink < 0) dirty = true;
      if (blink < -0.27) blink = 3.5 + Math.random() * 3;
      if (was < 0 !== blink < 0) dirty = true;
    }
    // The tree's lights breathe at rest, where there is a picture of them turned down.
    {
      const on =
        !calm &&
        alive &&
        slow === 0 &&
        evening >= EVENING &&
        step.kind === "rest" &&
        !!map?.glow?.[firstOf(step)] &&
        clocks[i].every((t) => t <= 0);
      const was = breathing;
      breathing = Math.max(0, Math.min(1, breathing + (on ? dt / 1.5 : -dt / 0.6)));
      if (breathing > 0) glowing += dt;
      else glowing = 0;
      if (breathing > 0 || was > 0) glow = true;
    }
    // The eye follows the mouse only where a picture has layers, and only while nothing else moves.
    if (looks) {
      const lookable =
        resting &&
        settle >= 1 &&
        !acting &&
        alive &&
        slow === 0 &&
        evening >= EVENING &&
        step.kind === "rest" &&
        clocks[i].every((t) => t <= 0) &&
        !!map?.layers?.[firstOf(step)];
      const k = 1 - Math.exp(-dt * 3.2);
      for (const a of ["x", "y"] as const) {
        const to = lookable ? aim[a] : 0;
        const was = look[a];
        look[a] += (to - look[a]) * k;
        if (Math.abs(look[a] - to) < 0.002) look[a] = to;
        if (look[a] !== was) dirty = true;
      }
    }
    if ((dirty || glow) && map) {
      // When only the tree's lights changed, only where they are is painted again.
      const only = !dirty && lights(i, p);
      dirty = glow = false;
      whole = true;
      if (only) {
        ink.save();
        ink.beginPath();
        ink.rect(only.x, only.y, only.w, only.h);
        ink.clip();
      }
      if (paint(i, p) && !stage.dataset.ready) stage.dataset.ready = "true";
      if (only) ink.restore();
    }
    say();
    // For tests: the picture is complete and nothing is on its way to another one.
    const still = resting && settle >= 1 && !acting && whole && !!map;
    // For tests: a drawing that should be on the picture has not come yet, and another stands in for it.
    const waiting = !whole && !!map;
    if (waiting !== (stage.dataset.waiting === "true")) stage.dataset.waiting = `${waiting}`;
    if (still !== (stage.dataset.still === "true")) stage.dataset.still = `${still}`;
    // Paper is pale, so what stands on it is dark.
    const pale = {
      "5.2a>5.3a": p > 0.5,
      "5.3a>5.4s": p < 0.5,
      "wash-1": p > 0.5,
      "wash-2": p < 0.5,
    }[step.id];
    const next = (pale ?? (step.scene === 4 || step.id === "5.3a")) ? "ink" : "";
    if (next !== tone) root.dataset.tone = tone = next;
    if (stage.dataset.step !== step.id) {
      stage.dataset.step = step.id;
      reached(step.id, step.scene);
    }
    // the air
    const snow =
      step.id === "5.3a"
        ? 0
        : step.id.startsWith("5.3") || step.id.endsWith("5.3a")
          ? 0.3
          : step.scene === 4
            ? 0.45
            : 1;
    // At rest, the snow knows how far things are, so most of it falls behind the people and the near houses.
    let depth: Depth | null = null;
    const far = step.kind === "rest" && snow === 1 && step.id !== "3.3a" && distance(step.still);
    if (far && step.kind === "rest") {
      const v = zoomed(frame(), 1 + (calm ? 0 : step.creep * p));
      const { width: W, height: H } = picture;
      depth = { ...far, at: { x: v.x / W, y: v.y / H, w: v.w / W, h: v.h / H } };
    }
    weather.draw(
      alive ? dt : 0,
      calm ? snow * 0.5 : snow * (slow > 1 ? 0.4 : slow ? 0.9 : 1),
      slow || calm ? [] : smoke,
      step.kind === "rest" && step.id === "3.3a",
      depth,
    );
    if (step.id === "6.2a" && !calm && alive) {
      const v = zoomed(frame(), 1 + (step.kind === "rest" ? step.creep * p : 0));
      const [x, y] = SAMUEL[shape];
      weather.breath(
        (v.x + x * v.w) / picture.width,
        (v.y + y * v.h) / picture.height,
        (stood - 0.5) / 1.8,
      );
    }
    // If frames come too slowly, the least important things go first.
    if (gap < 0.25 && (spent += gap) && ++frames >= 90) {
      if (spent / frames > 0.026 && slow < 2) slow++;
      if (slow && !lighter && picture.width > (shape === "wide" ? 1920 : 828)) {
        lighter = true;
        size();
      }
      spent = frames = 0;
    }
  }

  /** On a screen wider than the pictures, a computer that cannot keep up gets the canvas stretched by the browser. */
  let lighter = false;
  function size() {
    const sharp = Math.min(
      devicePixelRatio || 1,
      // No finer than the pictures themselves: a phone picture is 828 across.
      (shape === "wide" ? 1920 : 828) / Math.max(1, stage.clientWidth),
    );
    // Stretched by the canvas the lines stay crisper than stretched by the browser, so that is what happens first.
    const k = lighter ? sharp : Math.max(1, sharp);
    picture.width = Math.round(stage.clientWidth * k);
    picture.height = Math.round(stage.clientHeight * k);
    ink.fillStyle = "#1c1a38";
    ink.fillRect(0, 0, picture.width, picture.height);
    ink.imageSmoothingQuality = "high";
    dirty = true;
  }
  const fit = new ResizeObserver(size);
  fit.observe(stage);
  handle = requestAnimationFrame(tick);
  (async () => {
    format = await pictureFormat();
    const answer = await fetch(`/pictures/${VERSION}/${shape}/map.json`, { signal: away.signal });
    if (!answer.ok) throw new Error("map");
    map = (await answer.json()) as Map_;
    asked = -1;
    dirty = true;
  })().catch(() => {
    if (!away.signal.aborted) stage.dataset.failed = "true";
  });

  return {
    shape,
    /** Snow, smoke and blinking. Scrolling always works. */
    live(on: boolean) {
      alive = on && !calm;
    },
    stop() {
      cancelAnimationFrame(handle);
      away.abort();
      fit.disconnect();
      pictures.stop();
      weather.stop();
      picture.width = picture.height = 0; // phones are slow to give the memory back
      // A new painter starts from nothing, and says so.
      for (const key of ["ready", "still", "step", "failed"]) delete stage.dataset[key];
    },
  };
}

/** The inverse of `ease`, close enough to say when a drawing is needed. */
function inverse(u: number) {
  let a = 0;
  let b = 1;
  for (let i = 0; i < 12; i++) {
    const m = (a + b) / 2;
    if (ease(m) < u) a = m;
    else b = m;
  }
  return (a + b) / 2;
}
