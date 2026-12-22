import { PI, rng } from "./engine.mjs";
import { Person } from "./body.mjs";

export const MIA = {
  name: "Mia", age: 9, H: 128, hip: 58, neck: 96, shoulderY: 91, shoulderW: 11.5, hipW: 12, neckR: 4, arm: [20, 18], wrist: 2.5, hand: 0.84, finger: 0.92, palm: 0.24, headK: 1.06, foot: 0.82, stance: 7.5, armR: 5.6, hangOut: 4,
  skin: "#b67a52", blush: "#c4503e", eyeColor: "#3a2016", browColor: "#2c1a16", hair: "#33201c", freckleColor: "#7d4630",
  head: { h: 28, w: 26, d: 26, jaw: 1.02, chin: 0.9, cheek: 1.06, ear: 0.85 },
  eye: { gap: 5.1, y: -3, w: 4.9, h: 4.5, iris: 1.78, lid: 0.8, tilt: 0.15, crease: 0.8 },
  brow: { y: 4.1, w: 4, arch: 0.6, t: 0.8 }, nose: { y: -6.3, len: 2.6, w: 2.5, out: 1.15, ink: 0.34, arc: 0.4 }, mouth: { y: -9, w: 4.4 },
  restFace: { smile: 0.3, cheek: 0.45 },
  coat: "#b23a3f", lining: "#e8d3b4", tights: "#8d8a92", boots: "#6d4a36", toggle: "#e8d3b4",
};
export function mia(fig, pose = {}) {
  const C = MIA, p = new Person(fig, C, pose), r = rng(21);
  p.headShadows = [];
  p.leg(1, { color: C.tights, r: [6, 5.2, 4.6, 4.2, 3.4], boot: [4.2, 4.5, 4.9], shaft: 9, bootColor: C.boots, lace: C.toggle });
  p.leg(-1, { color: C.tights, r: [6, 5.2, 4.6, 4.2, 3.4], boot: [4.2, 4.5, 4.9], shaft: 9, bootColor: C.boots, lace: C.toggle });
  // the coat is a kite: narrow shoulders, wide swinging hem
  const S = p.garment([[36, 23, 19, 20], [46, 20, 16.5, 17.5], [60, 16.5, 13.5, 14.5], [76, 13.6, 11.2, 11.6], [88, 12, 9.4, 9.6], [94, 8.6, 7.4, 7.6], [98, 5.2, 5.4, 5.6]], { folds: 0.075, n: 7, phase: 0.6 });
  const head = p.garment([[96, 6, 6, 6], [124, 13, 13, 12]]);
  fig.solid(S, { name: "coat", at: p.spine(60), z: -3, color: C.coat, nT: 30, nA: 44, hatch: 1.9, soft: 2.4, shadows: [{ S: head, dx: 2, dy: 5, o: 0.35 }], extra: () => {
    let g = "";
    for (const [a, t] of [[-2.6, 0.6], [-2, 0.5], [-1.25, 0.6], [-0.7, 0.42], [0.62, 0.45], [1.15, 0.6], [1.9, 0.5], [2.6, 0.58]]) g += fig.line(S, [[a, 0.01], [a * 0.97, t * 0.5], [a * 0.93, t]], 0.5, { o: 0.6, profile: [0.9, 0.05] });
    g += fig.line(S, [[0.1, 0], [0.1, 0.45], [0.1, 0.95]], 0.5, { profile: [0.8, 0.6] }); // front edge
    g += fig.line(S, [[-PI, 0.035], [-1.6, 0.035], [0, 0.035], [1.6, 0.035], [PI, 0.035]], 0.3, { o: 0.5 });
    // wool: short marks that follow the cloth
    for (let i = 0; i < 150; i++) { const a = (r() * 2 - 1) * PI, t = r() * 0.92; g += fig.line(S, [[a, t], [a + 0.03, t + 0.012]], 0.26, { o: 0.28, color: r() < 0.5 ? "#ffd9c0" : undefined }); }
    // pockets
    for (const s of [1, -1]) g += fig.line(S, [[s * 0.55, 0.4], [s * 0.6, 0.3], [s * 0.98, 0.3], [s * 0.96, 0.4], [s * 0.55, 0.4]], 0.45);
    // toggles
    for (const t of [0.82, 0.66, 0.5]) { g += fig.line(S, [[-0.2, t], [0.1, t + 0.006], [0.38, t]], 0.75, { color: C.toggle, profile: [1, 1] }); g += fig.line(S, [[0.06, t - 0.028], [0.12, t + 0.034]], 1.9, { profile: [0.7, 0.7] }); g += fig.line(S, [[0.06, t - 0.025], [0.12, t + 0.03]], 1.35, { color: C.toggle, profile: [0.7, 0.7] }); }
    return g; } });
  // hood lying on the back, and a soft collar
  p.roll((f) => { const k = (1 - Math.cos(f)) / 2; return { r: [9.2 + k * 1.5, 7.6 + k * 3.4], y: 92.5 + k * 3.6, w: 3 + k * 4.2, h: 3 + k * 4.4 }; }, { color: C.coat, name: "hood", shadows: [{ S: head, dx: 1.5, dy: 2, o: 0.4 }], extra: (H) => [0.55, 1.2].map((a) => fig.line(H, [[a, 0.02], [a, 0.25], [a, 0.5], [a, 0.75], [a, 0.98]], 0.4, { o: 0.5 })).join("") });
  const L = p.arm(1, { color: C.coat, r: [5.6, 5.8, 5.4, 5.4, 5.8], cuff: 0.1, cuffColor: C.lining });
  const R = p.arm(-1, { color: C.coat, r: [5.6, 5.8, 5.4, 5.4, 5.8], cuff: 0.1, cuffColor: C.lining });
  // curls: a wide soft cloud that stops at the chin
  const q = rng(5), list = [];
  const put = (a, y, k, s, e = {}) => list.push({ p: [Math.sin(a) * 13.3 * k * Math.sqrt(Math.max(0.05, 1 - (y / 15.5) ** 2 * 0.75)), y, Math.cos(a) * 13 * k * Math.sqrt(Math.max(0.05, 1 - (y / 15.5) ** 2 * 0.75)) - 0.5], r: s, ...e });
  for (let y = -10; y <= 16; y += 3.2) { const n = y > 13 ? 7 : y > 8 ? 12 : 16; for (let i = 0; i < n; i++) { const a = (i / n) * 2 * PI + q(), f = Math.abs(((a + PI) % (2 * PI)) - PI), edge = y > 9.4 ? 0 : y > 5 ? 0.78 : y > 0 ? 1.18 : 1.32; if (f < edge) continue; put(a, y + (q() - 0.5) * 2, 1.04 + q() * 0.1, 2.9 + q() * 1.1); } }
  p.head();
  p.scalp(1.07, [[0, 0.62], [0.6, 0.6], [1.05, 0.3], [1.35, -0.25], [1.7, -0.75], [3.2, -0.85]], C.hair, { z: 3 });
  p.curls(list, C.hair, { curl: 0.42 });
  const fr = []; for (const [a, y] of [[-0.85, 7.6], [-0.5, 8], [-0.15, 8.8], [0.2, 8.2], [0.55, 7.4], [0.85, 6.8]]) fr.push({ p: [Math.sin(a) * 12.4, y, Math.cos(a) * 11.8], r: 2.5 + q() * 0.5, split: -30 });
  if (fig.turn([0, 0, 1])[2] > -0.5) p.curls(fr, C.hair, { z: 1.2, curl: 0.42, seed: 4 });
  return { p, L, R, S };
}
