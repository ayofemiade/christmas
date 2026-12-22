import { PI, lerp, rng, smooth } from "./engine.mjs";
import { Person } from "./body.mjs";
import { wool, folds, hem, button, collar } from "./cloth.mjs";
import { cap, moustache } from "./arthur.mjs";

export const SAMUEL = {
  name: "Samuel", age: 51, H: 172, hip: 85, neck: 139, shoulderY: 132, shoulderW: 22.5, hipW: 17, neckR: 6.4, arm: [28.5, 26], wrist: 3.5, hand: 1.08, finger: 0.96, palm: 0.34, foot: 1.1, stance: 10.5, armR: 8.4, hangOut: 3,
  skin: "#79492f", blush: "#a03c2c", eyeColor: "#2c1812", browColor: "#33262a", hair: "#6f6763", lip: "#5d2a20",
  head: { h: 27, w: 23.2, d: 25, jaw: 1.2, chin: 1, cheek: 1.02, ear: 1.05 },
  eye: { gap: 4.7, y: -0.6, w: 3.9, h: 2.7, iris: 1.25, lid: 0.7, tilt: 0.02, crease: 0.7 },
  brow: { y: 2.8, w: 4.6, arch: 0.35, t: 1.15 }, nose: { y: -4.9, len: 4.8, w: 4.5, out: 1.8 }, mouth: { y: -8.8, w: 5.8 },
  restFace: { smile: 0.4, cheek: 0.4 }, lines: [{ p: [[6.8, -0.4], [7.8, 0.1]] }, { p: [[6.8, -1.2], [7.9, -1.4]] }, { p: [[3.2, -4.6], [4.6, -6.4], [4.9, -7.8]], o: 0.45 }],
  coat: "#37465f", band: "#232c3e", trousers: "#2f3647", boots: "#2e2523", metal: "#b9bcc0", shirt: "#e6dccb", tie: "#7a3b3b",
};
export function samuel(fig, pose = {}) {
  const C = SAMUEL, p = new Person(fig, C, pose);
  for (const s of [1, -1]) p.leg(s, { color: C.trousers, r: [10.4, 8.8, 7.6, 6.9, 6.6], boot: [5, 5, 5], bootColor: C.boots, sole: "#1f1817", lines: [[[0, 0.1], [0.02, 0.5], [0, 0.95]], [[0.3, 0.9], [0.7, 0.87], [1, 0.9]]] });
  // a square: straight sides, broad shoulders
  const S = p.garment([[66, 24.6, 18.4, 19], [80, 23.6, 18.2, 18.6], [98, 23, 18.6, 17.8], [114, 24, 17.6, 17.6], [126, 24, 15.2, 16.4], [132, 21, 12.6, 14], [138, 12, 9.4, 10.4], [142, 8, 8, 8.2]], { folds: 0.02, n: 4 });
  const head = p.garment([[143, 7, 7, 7], [168, 13, 14, 13]]), B = [23, 76], z = fig.project(p.spine(100))[2];
  const flaps = () => [1, -1].map((s) => fig.line(S, [[s * 0.68, 0.28], [s * 1.2, 0.28], [s * 1.2, 0.22], [s * 0.68, 0.22], [s * 0.68, 0.28]], 0.45)).join("");
  fig.solid(S, { name: "coat", at: p.spine(100), z: -3, color: C.coat, nT: 28, nA: 44, hatch: 2, soft: 2.4, shadows: [{ S: head, dx: 2, dy: 6, o: 0.4 }], extra: () => hem(fig, S, 0.03) + wool(fig, S, 90, 14, "#a9b8d0") + fig.line(S, [[0.42, 0], [0.42, 0.4], [0.5, 0.72]], 0.5, { profile: [0.8, 0.6] }) + folds(fig, S, [[-2.4, 0.3], [-1.4, 0.24], [1.4, 0.26], [2.4, 0.3]]) + flaps() + [0.62, 0.46, 0.3].map((t) => [0.27, -0.27].map((a) => button(fig, S, a, t, 1.15, C.metal, B)).join("")).join("") + fig.line(S, [[PI, 0], [PI, 0.3]], 0.5) });
  const v = fig.patch(S, { a0: -0.36, a1: 0.36, lo: (a) => 0.76 + Math.abs(a) * 0.45, hi: () => 0.985, lift: 1.01, nA: 24, nT: 6 }), edge = 'stroke="#2b211d" stroke-width=".35"';
  if (v.d) p.flatPart(v.d, C.shirt, { z: z - 2, name: "shirt", w: 0.4, extra: fig.area(S, [[-0.07, 0.94], [0.07, 0.94], [0.1, 0.8], [0, 0.75], [-0.1, 0.8]], C.tie, 1, edge) + fig.area(S, [[-0.12, 0.985], [0.12, 0.985], [0.07, 0.93], [-0.07, 0.93]], C.tie, 1, edge) });
  for (const s of [1, -1]) {
    const l = fig.patch(S, { a0: s * 0.02, a1: s * 0.95, lo: (a) => lerp(0.7, 0.88, smooth(0.02, 0.95, Math.abs(a))), hi: (a) => lerp(0.765, 0.985, smooth(0, 0.42, Math.abs(a))), lift: 1.05, nA: 18, nT: 5 });
    if (l.d) p.flatPart(l.d, C.coat, { z: z + (s > 0 ? -1.8 : -1.7), name: "lapel", w: 0.45, shadeOf: S });
  }
  const sleeve = { color: C.coat, r: [8.4, 8.4, 7.4, 6.4, 6.2], cuff: 0.12, cuffColor: C.band };
  const L = p.arm(1, sleeve), R = p.arm(-1, sleeve);
  collar(p, { y: 137.5, r: [8.8, 8], color: C.coat, h: 3, w: 1.6, open: 0.75, shadows: [{ S: head, dx: 1, dy: 1.5, o: 0.35 }] });
  p.head();
  const H = p.scalp(1.045, [[0, 0.5], [0.95, 0.4], [1.2, -0.05], [1.48, -0.22], [2, -0.45], [3.2, -0.56]], C.hair, { top: 0.84 }), r = rng(44); let g = "";
  for (let i = 0; i < 260; i++) { const a = (r() * 2 - 1) * PI, t = 0.24 + r() * 0.45; if (Math.abs(a) < 1.15 || t * 2 - 1 < -0.2 - 0.36 * smooth(1.4, 2.6, Math.abs(a))) continue; g += fig.line(H, [[a, t], [a + 0.05, t + 0.012]], 0.36, { o: 0.6, color: r() < 0.4 ? "#c9c1ba" : undefined }); }
  fig.push("hair texture", fig.project(p.hc)[2] + 13, g);
  moustache(p, C.hair, [0.75, 0.95, 0.7, 0.18], -6.6);
  cap(p, C, { color: C.coat, band: C.band, badge: C.metal });
  return { p, L, R, S };
}
