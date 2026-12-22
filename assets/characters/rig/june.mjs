import { add, rng } from "./engine.mjs";
import { Person } from "./body.mjs";
import { wool, folds, hem, button, scarf, scarfEnd } from "./cloth.mjs";

export const JUNE = {
  name: "June", age: "about 30", H: 168, hip: 85, neck: 136, shoulderY: 129, shoulderW: 14.5, hipW: 14, neckR: 4.5, arm: [27, 25], wrist: 2.5, hand: 0.92, finger: 1.03, palm: 0.32, foot: 0.94, stance: 8, armR: 5.8, hangOut: 3,
  skin: "#80502f", blush: "#b04a36", eyeColor: "#33190f", browColor: "#2a1b18", hair: "#3a2722", lip: "#7a2f2b",
  head: { h: 26.5, w: 21.4, d: 24, jaw: 0.94, chin: 0.94, cheek: 1.05, ear: 0.9 },
  eye: { gap: 4.4, y: -1.2, w: 4.3, h: 3.1, iris: 1.35, lid: 0.8, tilt: 0.26, crease: 0.75 },
  brow: { y: 3, w: 4.1, arch: 0.85, t: 0.8 }, nose: { y: -5, len: 4, w: 3.6, out: 1.35 }, mouth: { y: -8.4, w: 5.2 },
  restFace: { smile: 0.5, cheek: 0.6 },
  coat: "#8f6079", scarfA: "#6f3d55", scarfB: "#ecdcc0", tights: "#5d4650", boots: "#5c3c30", button: "#4a2c38",
};
export function june(fig, pose = {}) {
  const C = JUNE, p = new Person(fig, C, pose);
  for (const s of [1, -1]) p.leg(s, { color: C.tights, r: [7, 6, 5.4, 4.8, 3.9], boot: [4.4, 4.8, 5.2], shaft: 13, bootColor: C.boots, lace: "#c9ab8c" });
  // a teardrop: narrow shoulders falling to a wide soft hem
  const S = p.garment([[40, 28, 22, 24], [54, 24, 19, 20.5], [74, 19.4, 15.6, 16.4], [94, 15, 12, 12.4], [110, 15.4, 13.4, 12.4], [122, 15.4, 12, 12], [129, 13.4, 9.6, 10.4], [135, 8.6, 7.6, 8], [139, 6, 6, 6.4]], { folds: 0.085, n: 8, phase: 1.4 });
  const head = p.garment([[138, 6, 6, 6], [166, 12, 13, 12]]), B = [15, 99], w = S.y(94);
  fig.solid(S, { name: "coat", at: p.spine(90), z: -3, color: C.coat, nT: 32, nA: 44, hatch: 2, soft: 2.4, shadows: [{ S: head, dx: 2, dy: 6, o: 0.35 }], extra: () => folds(fig, S, [[-2.7, 0.48], [-2.1, 0.5], [-1.5, 0.46], [-0.9, 0.5], [-0.4, 0.4], [0.5, 0.42], [1, 0.5], [1.6, 0.46], [2.2, 0.5], [2.8, 0.46]]) + fig.line(S, [[0.16, 0], [0.16, 0.5], [0.14, 0.95]], 0.5, { profile: [0.8, 0.6] }) + hem(fig, S, 0.028) + hem(fig, S, w - 0.015, 0.45, 0.7) + hem(fig, S, w + 0.02, 0.45, 0.7) + wool(fig, S, 130, 24) + [0.86, 0.76, 0.66, 0.46].map((t) => button(fig, S, 0, t, 1.05, C.button, B)).join("") });
  const sleeve = { color: C.coat, r: [5.8, 5.9, 5.2, 4.9, 5.4], cuff: 0.12, cuffColor: C.coat };
  const L = p.arm(1, sleeve), R = p.arm(-1, sleeve);
  scarf(p, { y: 137, r: [7.4, 7.4], w: 2.6, color: C.scarfA, stripe: C.scarfB, head });
  if (fig.turn([0, 0, 1])[2] > -0.6) scarfEnd(p, [add(p.spine(136), [-3, 0, 9.6]), add(p.spine(127), [-5, 0, 13]), add(p.spine(117), [-5.4, 0, 14.6]), add(p.spine(107), [-5.8, 0, 14.8])], 4, { color: C.scarfA, stripe: C.scarfB, n: 7, z: 2 });
  p.head();
  // a full rounded crown of small soft curls
  p.scalp(1.1, [[0, 0.5], [0.6, 0.48], [1, 0.25], [1.3, -0.1], [1.6, -0.35], [3.2, -0.55]], C.hair, { z: 3 });
  const q = rng(15), list = [];
  for (let i = 0; i < 260; i++) {
    const y = 1 - (2 * (i + 0.5)) / 260, k = Math.sqrt(1 - y * y), a = i * 2.39996, P = [Math.sin(a) * k * 14.6, 4.2 + y * 14.2, -2.6 + Math.cos(a) * k * 14.6], f = Math.abs(Math.atan2(P[0], P[2] + 2.6));
    if ((P[2] > 2 && f < 1.15 && P[1] < 7.4 - f * 1.2) || P[1] < -7.5 || (P[1] < 2 && P[2] > -3.5)) continue;
    list.push({ p: P, r: 2 + q() * 0.7 });
  }
  p.curls(list, C.hair, { curl: 0.3, light: 0.9 });
  return { p, L, R, S };
}
