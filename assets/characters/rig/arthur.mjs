import { PI, add, sub, lerp, keys, rng, smooth } from "./engine.mjs";
import { Person } from "./body.mjs";
import { wool, folds, hem, button, bands, scarf, scarfEnd, collar } from "./cloth.mjs";

export const ARTHUR = {
  name: "Arthur", age: 74, H: 178, hip: 88, neck: 146, shoulderY: 139, shoulderW: 18.5, hipW: 15, neckR: 5.4, arm: [30, 27], wrist: 3.1, hand: 1.04, foot: 1.08, stance: 9, armR: 7.4, hangOut: 3,
  skin: "#e3b591", blush: "#c9604a", eyeColor: "#5d7686", lip: "#8d4a3c", hair: "#ece4d6", browColor: "#a2968a",
  head: { h: 27.5, w: 21, d: 25, jaw: 1.02, chin: 1, cheek: 0.98, ear: 1.2, fwd: 5 },
  eye: { gap: 4.3, y: -0.4, w: 3.7, h: 2.5, iris: 1.12, lid: 0.6, tilt: -0.14, crease: 0.65 },
  brow: { y: 2.5, w: 4.6, arch: 0.5, t: 1.35, out: -0.5 }, nose: { y: -4.6, len: 5.8, w: 4.1, out: 2.3, bend: 0.1, blush: "#c9604a", form: 0.5 }, mouth: { y: -8, w: 5 },
  restLean: [0, 4], restHead: { pitch: -2 }, restFace: { smile: 0.22, cheek: 0.5, open: 0.92, squint: 0.15 },
  lines: [{ p: [[6.3, -0.2], [7.3, 0.5]] }, { p: [[6.3, -0.9], [7.5, -0.9]] }, { p: [[6.2, -1.5], [7.1, -2.2]] }, { p: [[2.9, -2.6], [4.4, -3.1], [5.8, -2.4]], o: 0.45 }, { p: [[2.4, -4], [3.5, -5.4], [4, -6.8]], o: 0.5 }, { p: [[0.3, 5.9], [2.2, 6.2], [4.4, 5.8]], o: 0.35 }],
  coat: "#5d6b4c", trousers: "#4f443c", boots: "#51372a", cap: "#7c6a56", scarfA: "#7a5262", scarfB: "#d9c8aa", button: "#3c2a22",
};
/** Arthur in June's memory: the same bones, decades earlier. */
export const YOUNG = { ...ARTHUR, name: "Young Arthur", H: 183, hair: "#6a4630", browColor: "#5a3b28", restLean: [0, 0.5], restHead: { pitch: 0 }, lines: [], restFace: { smile: 0.25, cheek: 0.4, open: 1 }, head: { ...ARTHUR.head, ear: 1.05, fwd: 2.5 }, brow: { ...ARTHUR.brow, t: 1, w: 4.3, out: -0.2 }, eye: { ...ARTHUR.eye, h: 2.9, tilt: 0.05 }, nose: { ...ARTHUR.nose, blush: null }, coat: "#8a7355" };

export function arthur(fig, pose = {}, o = {}) {
  const young = o.young, C = young ? YOUNG : ARTHUR, p = new Person(fig, C, pose);
  for (const s of [1, -1]) p.leg(s, { color: C.trousers, r: [9, 7.6, 6.6, 6, 6], boot: [5, 5, 5], bootColor: C.boots, lines: [[[0.2, 0.9], [0.5, 0.86], [0.9, 0.9]], [[-0.6, 0.5], [0, 0.52], [0.5, 0.49]]] });
  // a long straight coat: one tall column, worn soft
  const S = p.garment([[40, 25, 18, 19], [60, 22.5, 16.5, 17.5], [85, 20.2, 15, 16], [105, 19.4, 14.2, 15.4], [125, 20.2, 14, 15.2], [137, 18.6, 12.2, 13.6], [144, 11.5, 9, 10], [149, 7, 7, 7.5]], { folds: 0.05, n: 6, phase: 1 });
  const head = p.garment([[148, 6, 6, 6], [176, 12, 13, 12]]), B = [20, 109];
  fig.solid(S, {
    name: "coat", at: p.spine(95), z: -3, color: C.coat, nT: 32, nA: 44, hatch: 2.1, soft: 2.6, shadows: [{ S: head, dx: 2, dy: 7, o: 0.35 }],
    extra: () => folds(fig, S, [[-2.5, 0.5], [-1.7, 0.38], [-1.1, 0.5], [-0.5, 0.32], [0.55, 0.34], [1.2, 0.5], [1.8, 0.4], [2.6, 0.5]]) + fig.line(S, [[0.22, 0], [0.22, 0.5], [0.2, 0.8]], 0.55, { profile: [0.8, 0.6] }) + hem(fig, S, 0.025) + wool(fig, S, 170, 4)
      + [1, -1].map((s) => fig.line(S, [[s * 0.62, 0.43], [s * 1.12, 0.47]], 0.55) + fig.line(S, [[s * 0.6, 0.395], [s * 1.1, 0.435], [s * 1.12, 0.47]], 0.4)).join("")
      + [0.72, 0.57, 0.42].map((t) => button(fig, S, 0.02, t, 1.35, C.button, B)).join("") + fig.line(S, [[PI, 0], [PI, 0.2], [PI, 0.38]], 0.5),
  });
  for (const s of [1, -1]) {
    const l = fig.patch(S, { a0: s * 0.04, a1: s * 1.15, lo: (a) => lerp(0.76, 0.9, smooth(0.04, 1.15, Math.abs(a))), hi: (a) => lerp(0.86, 0.985, smooth(0, 0.6, Math.abs(a))), lift: 1.05, nA: 16, nT: 5 });
    if (l.d) p.flatPart(l.d, C.coat, { z: fig.project(p.spine(95))[2] - 1.8, name: "lapel", w: 0.45, shadeOf: S });
  }
  const sleeve = { color: C.coat, r: [7.4, 7.6, 6.9, 6.1, 5.9], cuff: 0.13, cuffColor: C.coat, pattern: (T) => wool(fig, T, 40, 9) };
  const L = p.arm(1, sleeve), R = p.arm(-1, sleeve);
  if (young) collar(p, { y: 146, r: [7.8, 7.4], color: C.coat });
  else {
    scarf(p, { y: 146.5, r: [8.2, 7.8], w: 2.7, color: C.scarfA, stripe: C.scarfB, head });
    if (fig.turn([0, 0, 1])[2] > -0.6) scarfEnd(p, [add(p.spine(146), [3, 0, 10]), add(p.spine(136), [5, 0, 13.5]), add(p.spine(126), [5.6, 0, 15.2]), add(p.spine(114), [5.8, 0, 15.8])], 4, { color: C.scarfA, stripe: C.scarfB, n: 7, z: 2, worn: true });
  }
  p.head();
  if (young) {
    p.scalp(1.07, [[0, 0.56], [0.5, 0.6], [0.95, 0.42], [1.25, -0.05], [1.5, -0.3], [2, -0.5], [3.2, -0.62]], C.hair, { strands: 40, wave: 0.05 });
    for (const [x, y, dx] of [[-6, 8.6, -2], [-3, 9.6, 1], [0.5, 9.8, 3.4], [4, 9, 3.6]]) p.lock([[x, y + 1, 7.5], [x + dx * 0.4, y + 2.6, 10], [x + dx, y + 0.6, 11.6], [x + dx * 1.3, y - 1.6, 11.2]], [1.4, 2.2, 1.8, 0.3], C.hair, { z: 8 });
  } else {
    p.scalp(1.06, [[0, 0.5], [0.95, 0.42], [1.22, -0.1], [1.5, -0.32], [2, -0.5], [3.2, -0.66]], C.hair, { strands: 46, sw: 0.3, top: 0.84 });
    beard(p, C); cap(p, C, { color: C.cap, tweed: true });
  }
  return { p, L, R, S };
}
export const youngArthur = (fig, pose, o) => arthur(fig, pose, { ...o, young: true });

/** A short beard that follows the jaw, with a moustache over the lip. */
export function beard(p, C) {
  const { fig } = p, S = p.shell(1.07), T = keys([[0, 0.195], [0.22, 0.19], [0.42, 0.27], [0.75, 0.35], [1.1, 0.43], [1.38, 0.52]]), hi = (a) => T(Math.abs(a)) - Math.sin(a * 23) * 0.006;
  const b = fig.patch(S, { a0: -1.38, a1: 1.38, lo: () => 0.004, hi, nA: 54, nT: 8 }), z = fig.project(p.hc)[2];
  if (b.d) {
    const r = rng(3); let x = "";
    for (let i = 0; i < 90; i++) { const a = (r() * 2 - 1) * 1.3, t = 0.03 + r() * (hi(a) - 0.05); x += fig.line(S, [[a, t + 0.05], [a * 0.98 + 0.02, t + 0.02], [a * 0.94, t - 0.02]], 0.28, { o: 0.42 }); }
    p.flatPart(b.d, C.hair, { z: z + 11.5, extra: x, name: "beard", w: 0.5, shadeOf: S });
  }
  moustache(p, C.hair, [0.9, 1.15, 0.85, 0.2], -6.1);
}
export function moustache(p, color, r, y) {
  const { fig } = p, k = p.pose.face.smile * 0.6, hz = fig.project(p.hc)[2];
  if (fig.turn(sub(p.at(0, 0, 1), p.at(0, 0, 0)))[2] < -0.3) return;
  for (const s of [1, -1]) { const at = p.world([s * 2, y, 11.5]); p.lock([[s * 0.1, y, 11.4], [s * 2, y + 0.1, 11.5], [s * 3.8, y - 0.8 + k, 10.3], [s * 5, y - 1.8 + k * 1.6, 8.7]], r, color, { at, z: hz - fig.project(at)[2] + 12.3, w: 0.42, lines: 3 }); }
}
/** A soft flat cap, or a driver's cap with a stiff band. */
export function cap(p, C, { color, tweed, band, badge }) {
  const { fig } = p, w = p.world, W = C.head.w / 2, D = C.head.d / 2, y0 = p.hh * 0.47, r = rng(12);
  const K = band ? keys([[0, 1.08], [0.26, 1.09], [0.3, 1.16], [0.62, 1.34], [0.8, 1.2], [1, 0.1]]) : keys([[0, 1.1], [0.2, 1.2], [0.5, 1.22], [0.8, 0.86], [1, 0.06]]);
  const Y = band ? keys([[0, 0], [0.3, 3], [0.62, 6.4], [0.8, 8], [1, 8.4]]) : keys([[0, 0], [0.2, 1.2], [0.5, 3.8], [0.8, 7.6], [1, 8.4]]);
  const S = (a, t) => { const k = K(t), c = Math.cos(a); return w([Math.sin(a) * W * k, y0 + Y(t) + (c > 0 ? 0 : c * 1.6) * (1 - t) + (band ? c * 1.6 * t : -c * 0.9 * t), c * D * k * (c > 0 && !band ? 1.07 : 1) - 0.3]); };
  const peak = (a, t) => { const f = (t - 0.5) * PI, k = Math.cos(f), x = Math.sin(a) * k; return w([x * W * 0.88, y0 - 0.2 + Math.sin(f) * 0.55 - Math.cos(a) * k * 1.4 - x * x * 1.3, D * 0.86 + Math.cos(a) * k * 5.2]); };
  const weave = () => { let g = ""; for (let i = 0; i < 130; i++) { const a = (r() * 2 - 1) * PI, t = r() * 0.95; g += fig.line(S, [[a, t], [a + 0.07, t + 0.03]], 0.28, { o: 0.4, color: r() < 0.5 ? "#f2e3c8" : undefined }); } for (const a of [-2.2, -1.1, 0, 1.1, 2.2]) g += fig.line(S, [[a, 0.1], [a, 0.5], [a, 0.96]], 0.35, { o: 0.5 }); return g; };
  const emblem = () => (badge ? fig.area(S, [[-0.16, 0.3], [0, 0.22], [0.16, 0.3], [0.13, 0.5], [0, 0.58], [-0.13, 0.5]], badge, 1, 'stroke="#2b211d" stroke-width=".4"') : "");
  fig.solid(S, { name: "cap", color, nT: 22, nA: 36, hatch: 1.4, soft: 1.4, at: p.hc, z: 18, extra: () => (tweed ? weave() : "") + (band ? bands(fig, S, [[0, 0.27]], band) + hem(fig, S, 0.275, 0.4, 0.8) : ""), over: emblem });
  if (fig.turn(sub(w([0, 0, 1]), w([0, 0, 0])))[2] > -0.5) fig.solid(peak, { name: "peak", color: band ?? color, nT: 8, nA: 30, soft: 0.8, at: p.hc, z: band ? 18.5 : 17.8 });
}
