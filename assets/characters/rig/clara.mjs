import { PI, add, keys, rng, smooth, ballSurface, limbSurface } from "./engine.mjs";
import { Person } from "./body.mjs";
import { folds, hem } from "./cloth.mjs";

export const CLARA = {
  name: "Clara", age: 42, H: 160, hip: 78, neck: 128, shoulderY: 121.5, shoulderW: 18, hipW: 16, neckR: 5.2, arm: [26, 23.5], wrist: 3.3, hand: 0.98, restZ: 7, finger: 0.94, foot: 0.96, stance: 9, armR: 7.8, hangOut: 5,
  skin: "#cf9a6c", blush: "#c8503a", eyeColor: "#4f5a34", browColor: "#5a2c1c", hair: "#7d3a22", lip: "#8d3d30",
  head: { h: 26.5, w: 23.5, d: 25, jaw: 1.14, chin: 0.94, cheek: 1.07, ear: 0.95 },
  eye: { gap: 4.6, y: -1, w: 4.1, h: 3, iris: 1.3, lid: 0.7, tilt: 0.1, crease: 0.7 },
  brow: { y: 3, w: 4, arch: 0.75, t: 0.85 }, nose: { y: -4.9, len: 4, w: 3.4, out: 1.55 }, mouth: { y: -8.2, w: 5.6 },
  restFace: { smile: 0.5, cheek: 0.7 }, lines: [{ p: [[6.9, -0.7], [7.8, -0.2]] }, { p: [[6.9, -1.5], [7.9, -1.7]] }, { p: [[2.7, -4.8], [3.9, -6.3], [4.2, -7.4]], o: 0.35 }],
  dress: "#bb5f3c", apron: "#f0e2c9", collar: "#f0e2c9", shoes: "#5b3b2e", stockings: "#6b4438",
};
export function clara(fig, pose = {}) {
  const C = CLARA, p = new Person(fig, C, pose);
  for (const s of [1, -1]) p.leg(s, { color: C.stockings, r: [9, 8, 7, 5.6, 4.6], bootColor: C.shoes, boot: [5, 5, 5] });
  // a round loaf: full hips, soft waist, generous chest
  const S = p.garment([[30, 27, 22, 23], [48, 26, 21, 22], [68, 24.5, 19, 21], [84, 20.5, 16.5, 17], [93, 19, 16.2, 15.4], [106, 20.4, 17.4, 15.4], [116, 19.4, 15.4, 14.4], [123, 15.5, 10.6, 11.6], [129, 8.4, 7.6, 8], [131.5, 6.6, 6.6, 7]], { folds: 0.06, n: 8, phase: 0.3 });
  const head = p.garment([[130, 6, 6, 6], [158, 12, 13, 12]]), waist = S.y(92);
  fig.solid(S, { name: "dress", at: p.spine(80), z: -3, color: C.dress, nT: 32, nA: 44, hatch: 1.9, soft: 2.6, shadows: [{ S: head, dx: 2, dy: 5, o: 0.35 }], extra: () => folds(fig, S, [[-2.8, 0.45], [-2.3, 0.5], [-1.8, 0.42], [-1.4, 0.5], [1.4, 0.5], [1.8, 0.42], [2.3, 0.5], [2.8, 0.45]]) + hem(fig, S, 0.03) + hem(fig, S, waist, 0.45, 0.6) });
  // apron: skirt and bib, worn close to the dress, with flour where her hands wipe
  const z = fig.project(p.spine(80))[2] - 1.6;
  const skirt = fig.patch(S, { a0: -1.22, a1: 1.22, lo: (a) => 0.115 + 0.05 * smooth(0.7, 1.22, Math.abs(a)), hi: () => waist + 0.012, lift: 1.035, nA: 40, nT: 14 });
  const bib = fig.patch(S, { a0: -0.72, a1: 0.72, lo: () => waist - 0.01, hi: (a) => 0.83 - 0.02 * Math.cos(a * 2.2), lift: 1.03, nA: 20, nT: 8 });
  const dust = rng(19), flour = Array.from({ length: 70 }, () => { const s = dust() < 0.5 ? 1 : -1, a = s * (0.3 + dust() * 0.75), t = 0.2 + dust() * 0.28; return fig.line(S, [[a, t], [a + 0.012, t + 0.003]], 0.5 + dust() * 0.9, { color: "#fffdf6", o: 0.85, profile: [0.8, 0.8] }); }).join("");
  const pockets = [1, -1].map((s) => fig.line(S, [[s * 0.35, 0.45], [s * 0.4, 0.33], [s * 0.85, 0.34], [s * 0.82, 0.45]], 0.42) + fig.line(S, [[s * 0.82, 0.45], [s * 0.35, 0.455]], 0.4)).join("");
  if (skirt.d) p.flatPart(skirt.d, C.apron, { z, name: "apron", shadeOf: S, soft: 2.6, extra: flour + pockets + folds(fig, S, [[-0.9, 0.5, -0.7], [-0.2, 0.42, -0.15], [0.2, 0.45, 0.18], [1, 0.5, 0.8]], 0.4) });
  if (bib.d) p.flatPart(bib.d, C.apron, { z: z + 0.2, name: "bib", shadeOf: S, soft: 2.6, extra: flour + fig.line(S, [[-0.66, 0.8], [0, 0.785], [0.66, 0.8]], 0.3, { o: 0.5 }) });
  // straps, waist ties and the bow at the back
  const strap = (pts) => { const K = keys(pts.map((q, i) => [i / (pts.length - 1), q])), at = Array.from({ length: 17 }, (_, i) => K(i / 16)), q = at.map(([a, t]) => { const v = S(a, t), c = p.spine(v[1]); return [c[0] + (v[0] - c[0]) * 1.03, v[1], c[2] + (v[2] - c[2]) * 1.03]; }), vis = at.map(([a, t]) => fig.normal(S, a, t)[2] > 0.05); return fig.stroke(q, 3, { vis, profile: [1, 1] }) + fig.stroke(q, 2.1, { vis, color: C.apron, profile: [1, 1] }); };
  fig.push("straps", z + 0.1, [1, -1].map((s) => strap([[s * 0.62, 0.8], [s * 0.66, 0.88], [s * 0.9, 0.94], [s * 1.57, 0.965], [s * 2.4, 0.93], [s * 2.9, 0.8], [s * 3, waist]]) + strap([[s * 1.1, waist], [s * 2, waist], [s * PI, waist]])).join(""));
  if (fig.turn([0, 0, -1])[2] > 0.1) {
    const c = add(p.spine(92), [0, 0, -16.4]), o = { color: C.apron, w: 0.45, at: p.spine(80), soft: 0.6 };
    for (const s of [1, -1]) {
      fig.solid(limbSurface([[0, c], [0.5, add(c, [s * 5, 2.6, -1.5])], [1, add(c, [s * 8.5, 0.4, -1])]], [[0, 0.8], [0.6, 2.8], [1, 1.4]], [0, 0, 1], 0.5), { ...o, name: "bow", nT: 10, nA: 14, z: 0 });
      fig.solid(limbSurface([[0, c], [0.5, add(c, [s * 2.5, -10, -2.5])], [1, add(c, [s * 4, -21, -5])]], [[0, 0.9], [1, 1.8]], [0, 0, 1], 0.3), { ...o, name: "bow end", nT: 10, nA: 12, z: -0.2 });
    }
    fig.solid(ballSurface(c, 1.8, 1.7, 1.4), { ...o, name: "knot", nT: 8, nA: 12, z: 0.2 });
  }
  const sleeve = { color: C.dress, r: [7.8, 7.8, 6.8, 6.1, 5.9], sleeveEnd: 0.46, bare: 1, cuff: 0.17, cuffColor: C.dress, lines: [[[0.2, 0.5], [0.8, 0.54], [1.3, 0.5]], [[-0.7, 0.6], [0, 0.63], [0.6, 0.6]]] };
  const L = p.arm(1, sleeve), R = p.arm(-1, sleeve);
  p.roll((f) => { const b = (1 - Math.cos(f)) / 2, g = 0.3 + 0.7 * smooth(0.05, 0.4, Math.abs(f)); return { r: [8.8, 8.2], y: 127.6 + b * 2.2 - (1 - g) * 0.8, w: 3 * g, h: 1.3 }; }, { color: C.collar, name: "collar", z: 5, hatch: 0, shadows: [{ S: head, dx: 1, dy: 1, o: 0.3 }] });
  p.head();
  p.scalp(1.075, [[0, 0.6], [0.35, 0.58], [0.8, 0.44], [1.15, 0.08], [1.4, -0.2], [1.7, -0.34], [3.2, -0.5]], C.hair, { strands: 54, sw: 0.32, wave: 0.03 });
  const hz = fig.project(p.hc)[2], bw = p.world([0.6, 10.4, -9.6]), q = fig.project(bw);
  const spiral = () => [0.9, 0.7, 0.48, 0.25].map((k) => `<path d="M${Array.from({ length: 20 }, (_, i) => `${(q[0] + Math.cos(i * 0.28 + k * 6) * 7 * k).toFixed(2)} ${(q[1] + Math.sin(i * 0.28 + k * 6) * 6.4 * k).toFixed(2)}`).join("L")}" fill="none" stroke="#2b211d" stroke-width=".36" opacity=".6"/>`).join("");
  fig.solid(ballSurface(bw, 7, 6.4, 6.6), { name: "bun", color: C.hair, nT: 14, nA: 24, hatch: 1.3, at: p.hc, z: q[2] > hz - 1 ? 16 : 8, extra: spiral });
  // a fringe swept aside, and strands that have come loose at work
  for (const l of [[[-1, 11, 8.4], [-4, 9.8, 11], [-7.6, 6.4, 9.6], [-9.9, 2.2, 6.6]], [[-0.5, 11.2, 8.6], [3.4, 10, 11.1], [7.4, 6.8, 9.8], [10, 2.6, 6.6]]]) p.lock(l, [1.6, 2.4, 1.9, 0.5], C.hair, { z: 5, lines: 3 });
  for (const s of [1, -1]) p.lock([[s * 10.6, 2, 5.4], [s * 11.6, -2, 5.6], [s * 10.8, -6, 5.8], [s * 11.5, -9, 5.6]], [0.9, 0.75, 0.6, 0.15], C.hair, { z: 11, lines: 1, w: 0.4 });
  return { p, L, R, S };
}
