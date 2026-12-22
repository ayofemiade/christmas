import { PI, add, lerp, keys, rng, limbSurface, tubeSurface } from "./engine.mjs";
import { Person } from "./body.mjs";
import { folds, hem, bands, collar } from "./cloth.mjs";

export const ELIAN = {
  name: "Elian", age: 26, H: 178, hip: 90, neck: 145, shoulderY: 138, shoulderW: 17.5, hipW: 13, neckR: 4.9, arm: [30, 27.5], wrist: 2.8, hand: 1, finger: 1.05, foot: 1.05, stance: 8.5, armR: 6.6, hangOut: 3,
  skin: "#c78f63", blush: "#c0523e", eyeColor: "#4a2c1b", browColor: "#241a1a", hair: "#2b2224", lip: "#8d4434",
  head: { h: 27, w: 20.8, d: 24.5, jaw: 0.96, chin: 0.98, cheek: 0.98, ear: 1.05, fwd: 2 },
  eye: { gap: 4.3, y: -0.9, w: 4, h: 3, iris: 1.3, lid: 0.66, tilt: 0.08, crease: 0.7 },
  brow: { y: 2.9, w: 4.4, arch: 0.4, t: 1.05 }, nose: { y: -5.1, len: 5.4, w: 3.2, out: 2 }, mouth: { y: -8.7, w: 5 },
  restFace: { smile: 0.3, cheek: 0.35, browL: 0.12, browR: 0.12 },
  jacket: "#7590a3", knit: "#d8cbb5", trousers: "#545763", shoes: "#8e8577", bag: "#a48a68", strap: "#5f4836",
};
export function elian(fig, pose = {}, o = {}) {
  const C = ELIAN, p = new Person(fig, C, pose);
  for (const s of [1, -1]) p.leg(s, { color: C.trousers, r: [8.4, 7.2, 6, 5.2, 4.7], boot: [4.4, 4.6, 4.8], bootColor: C.shoes, sole: "#e4d9c6", turnup: "#6b6f7c", lines: [[[-0.7, 0.5], [0, 0.53], [0.6, 0.5]], [[0.1, 0.86], [0.6, 0.83], [1, 0.87]]] });
  const S = p.garment([[78, 16.4, 12.6, 13.2], [84, 17.2, 13.6, 14], [95, 16.6, 13, 13.6], [112, 17, 13, 13.6], [128, 18.4, 12.6, 13.6], [137, 17, 11, 12.2], [143, 10.5, 8.6, 9.2], [147, 7, 7, 7.2]], { folds: 0.025, n: 5, phase: 2 });
  const head = p.garment([[148, 6, 6, 6], [176, 12, 13, 12]]);
  const ribs = () => Array.from({ length: 34 }, (_, i) => fig.line(S, [[-PI + i * 0.185, 0.01], [-PI + i * 0.185, 0.08]], 0.24, { o: 0.5 })).join("");
  fig.solid(S, { name: "jacket", at: p.spine(110), z: -3, color: C.jacket, nT: 26, nA: 44, hatch: 1.9, soft: 2.2, shadows: [{ S: head, dx: 2, dy: 6, o: 0.35 }], extra: () => hem(fig, S, 0.09, 0.45, 0.7) + folds(fig, S, [[-2.4, 0.3], [-1.5, 0.26], [1.4, 0.3], [2.3, 0.28]]) + ribs() + [1, -1].map((s) => fig.line(S, [[s * 0.75, 0.16], [s * 1.05, 0.36]], 0.5)).join("") });
  // open over a pale knitted jumper: dressed for autumn, not for this
  const knit = () => Array.from({ length: 13 }, (_, i) => fig.line(S, Array.from({ length: 14 }, (_, j) => [-0.5 + i * 0.083 + (j % 2 ? 0.02 : -0.02), 0.02 + j * 0.07]), 0.24, { o: 0.4 })).join("");
  const K = fig.patch(S, { a0: -0.55, a1: 0.55, lo: (a) => (Math.abs(a) < 0.2 ? 0.015 : Math.min(0.96, (Math.abs(a) - 0.2) / 0.36)), hi: () => 0.97, lift: 1.004, nA: 44, nT: 12 });
  if (K.d) p.flatPart(K.d, C.knit, { z: fig.project(p.spine(110))[2] - 2, name: "jumper", w: 0.5, shadeOf: S, extra: knit() });
  const sleeve = { color: C.jacket, r: [6.6, 6.8, 6, 5.3, 5], cuff: 0.08, cuffColor: C.jacket };
  const L = p.arm(1, sleeve), R = p.arm(-1, sleeve);
  collar(p, { y: 144.5, r: [7.8, 7.6], color: C.jacket, h: 2.8, open: 0.62, shadows: [{ S: head, dx: 1, dy: 1.5, o: 0.35 }] });
  if (o.bag !== false) bag(p, S, C, o);
  p.head();
  p.scalp(1.12, [[0, 0.5], [0.5, 0.52], [0.95, 0.32], [1.2, -0.02], [1.45, -0.2], [1.9, -0.5], [3.2, -0.72]], C.hair, { strands: 44, wave: 0.12, sw: 0.34 });
  // waves pushed back by hand, one always falling forward
  const waves = [[[-3, 12, 5], [-6.6, 11.6, 9], [-9.4, 7.4, 8.6], [-10.8, 3, 5.6], 2.6], [[0, 13, 5], [-1.6, 12.8, 10.6], [-4.8, 9, 12], [-7.4, 5.8, 10], 2.7], [[2, 13, 5], [4, 13, 10.4], [6.8, 9.6, 10.8], [9.6, 5, 7.8], 2.8], [[3, 12.6, 3], [8, 12, 6], [10.8, 8, 5], [11.4, 2.6, 3.4], 2.6], [[0.4, 13, 8], [1.6, 12.2, 11.6], [0.4, 9, 12.6], [-1.6, 6.6, 12.2], 1.9]];
  for (const [a, b, c, d, w] of waves) p.lock([a, b, c, d], [w * 0.7, w, w * 0.85, 0.3], C.hair, { z: 8, lines: 3, w: 0.5 });
  for (const s of [1, -1]) p.lock([[s * 8.6, 9.5, -1], [s * 11.3, 6, 0], [s * 11.3, 1.5, 0.4], [s * 10.6, -2.4, 1]], [1.6, 2, 1.5, 0.3], C.hair, { z: 11, lines: 2, w: 0.5 });
  return { p, L, R, S };
}
/** The travel bag: a worn canvas holdall, a little too big for him, slung across the body. */
export function bag(p, S, C, { bagAt } = {}) {
  const { fig } = p, c = bagAt ?? add(p.spine(84), [24.5, -7, -1]), length = 50, hang = !bagAt, E = keys([[0, 0.55], [0.03, 0.86], [0.12, 1], [0.5, 1.03], [0.88, 1], [0.97, 0.86], [1, 0.55]]);
  const B = tubeSurface((t) => { const x = lerp(-length / 2, length / 2, t), e = E(t), sag = -Math.cos((t - 0.5) * PI) * 1.4; return { c: add(c, hang ? [0, sag, x] : [x, sag, 0]), u: [0, 1, 0], v: hang ? [1, 0, 0] : [0, 0, 1], rx: 13.4 * e, rf: 10 * e, rb: 9 * e }; });
  const r = rng(6), belt = (t) => bands(fig, B, [[t - 0.03, t + 0.03]], C.strap) + [t - 0.03, t + 0.03].map((k) => fig.line(B, [-PI, -1.5, 0, 1.5, PI].map((a) => [a, k]), 0.4)).join("");
  const worn = () => Array.from({ length: 60 }, () => { const a = r() * 6.28, t = r(); return fig.line(B, [[a, t], [a + 0.02, t + 0.02]], 0.25, { o: 0.3, color: r() < 0.5 ? "#fff0dc" : undefined }); }).join("");
  fig.solid(B, { name: "bag", color: C.bag, nT: 26, nA: 30, hatch: 1.7, soft: 2, at: c, z: hang ? 3 : 0, extra: () => belt(0.22) + belt(0.78) + fig.line(B, [[1.45, 0.06], [1.45, 0.5], [1.45, 0.94]], 0.6) + worn() + fig.area(B, [[-0.5, 0.42], [0.1, 0.42], [0.1, 0.58], [-0.5, 0.58]], "#8b7354", 1, 'stroke="#2b211d" stroke-width=".35" stroke-dasharray=".9 .6"') });
  const handle = limbSurface([[0, B(1.5, 0.22)], [0.3, add(B(1.5, 0.3), [0.5, 7, 0])], [0.7, add(B(1.5, 0.7), [0.5, 7, 0])], [1, B(1.5, 0.78)]], [[0, 0.9], [1, 0.9]]);
  fig.solid(handle, { name: "handle", color: C.strap, nT: 16, nA: 10, w: 0.45, soft: 0.5, at: c, z: hang ? 3.2 : 0.3 });
  if (!hang) return B;
  const run = (pts, z) => fig.solid(limbSurface(pts.map((q, i) => [i / (pts.length - 1), q]), [[0, 1.7], [1, 1.7]], [0, 0, 1], 0.35), { name: "strap", color: C.strap, nT: 18, nA: 12, w: 0.45, soft: 0.5, at: p.spine(110), z });
  const on = (a, y, k = 1.05) => { const v = S(a, S.y(y)), m = p.spine(y); return [m[0] + (v[0] - m[0]) * k, v[1], m[2] + (v[2] - m[2]) * k]; }, f = fig.turn([0, 0, 1])[2] > 0;
  run([on(-1.45, 143.5, 1), on(-1.1, 140.5), on(-0.55, 133), on(0.05, 119), on(0.75, 103), on(1.2, 91), on(1.45, 82)], f ? -0.8 : -8);
  run([on(-1.45, 143.5, 1), on(-2, 140.5), on(-2.4, 135), on(-3.1, 119), on(-4, 103), on(-4.6, 91), on(-4.85, 82)], f ? -8 : -0.8);
  return B;
}
