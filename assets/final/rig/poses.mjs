// poses.mjs: the poses the final stills need and the storyboard did not have.
import { grip, pinch, cradle } from "../../characters/rig/hands.mjs"; import { P, bothUnder } from "../../storyboard/rig/poses.mjs"; import { pastry } from "../../characters/rig/poses.mjs"; import { add, star, limbSurface } from "../../storyboard/rig/staging.mjs";
const arm = (s, v) => ({ [s > 0 ? "armL" : "armR"]: v });
/** Elian's hands come up under the pastry while Clara still holds it. */
export const take = (at) => (c) => ({ pose: { lean: [0, 5], ...bothUnder(c.k, add(c.L(at), [0, -2, -1]), 5) } });

/** Clara's hands stay under it, and it sits high enough to be seen. */
export const offerUp = (at) => (c) => ({ ...P.offer(at)(c), prop: (p) => pastry(p, add(c.L(at), [0, 4, 4]), 8) });

/** A small old travelling case with a real handle. q = the top of the handle, where a hand closes. */
function suitcase(p, q) {
  const [x, y, z] = q, b = (dx, dy, dz) => [x + dx, y + dy, z + dz], w = 5.5, l = 21, t = -5.5, h = t - 25, o = { name: "case", z: -2 };
  for (const s of [-1, 1]) { p.flat([b(s * w, t, -l), b(s * w, t, l), b(s * w, h, l), b(s * w, h, -l)], "#a88a6c", o); p.flat([b(-w, t, s * l), b(w, t, s * l), b(w, h, s * l), b(-w, h, s * l)], "#967a5f", { ...o, z: -1.95 }); }
  p.flat([b(-w, t, -l), b(w, t, -l), b(w, t, l), b(-w, t, l)], "#b5977a", { ...o, z: -1.9 });
  for (const s of [-1, 1]) for (const k of [-0.55, 0.55]) p.flat([b(s * (w + 0.2), t, l * k - 1.4), b(s * (w + 0.2), t, l * k + 1.4), b(s * (w + 0.2), h, l * k + 1.4), b(s * (w + 0.2), h, l * k - 1.4)], "#6d5440", { ...o, z: -1.7 });
  const handle = limbSurface([[0, b(0, t, -7)], [0.25, b(0, 0, -5.5)], [0.75, b(0, 0, 5.5)], [1, b(0, t, 7)]], [[0, 1], [1, 1]]); p.fig.solid(handle, { name: "case handle", color: "#6d5440", nT: 16, nA: 10, w: 0.5, soft: 0.5, at: q, z: -0.5 });
}
export const carry = (at, s) => (c) => { const q = c.L(at); return { pose: arm(s, grip(s, c.k, q, [0, 0, 1], [0, -1, 0.1], 1.3, { pole: [s, 0, -0.6] })), prop: (p) => suitcase(p, q) }; };
/** The resident closes a hand on the same handle. */
export const takeCase = (at, s) => (c) => ({ pose: { lean: [0, 9], ...arm(s, grip(s, c.k, c.L(at), [0, 0, 1], [0, -1, 0.1], 1.3, { pole: [s, 0, -0.6] })), ...arm(-s, { to: [-s * 14, 104, 25], dir: [-s * 0.2, 0.25, 0.9], thumb: [-s * 0.6, 0.7, 0], curl: 0.25, pole: [-s, -0.8, 0] }) } });

/** June under the branch. One body, one raised left arm; only her head turns. */
export const JUNE = { at: [-1.35, 2.5], face: [-2.2, 3.1] };
const HOOK_THEN = [-2.415, 1.91, 1.394];
export const june = (back) => (c) => { const h = P.invite(HOOK_THEN, [-1.9, 1.62, 2.72], 1)(c), l = c.look(HOOK_THEN, 1); return { pose: { ...h.pose, head: back ? { yaw: 74, pitch: 2, roll: -3 } : l.head, face: { browL: 0.4, browR: 0.4, smile: back ? 0.7 : 0.6, mouth: back ? 0.3 : 0, gaze: back ? [1, 0.1] : l.gaze } } }; };

/** Elian ties the star on. `hand` = where his fingers close on the wool, `hook` = where the wool goes over the branch, `at` = the star. */
export const tie = (hand, hook, at, s = -1) => (c) => { const h = c.L(hand), q = c.L(at); return { opts: { bag: false }, pose: { lean: [0, 3], ...arm(s, pinch(s, c.k, h, [0, 0.55, 0.82], [-s * 0.8, 0.2, 0.3], { lift: 4, pole: [s * 0.6, -1, 0] })), ...arm(-s, cradle(-s, c.k, add(q, [0, -9.5, 0]), [s * 0.2, 0.15, 0.95], [-s * 0.75, 0.6, 0], { curl: 0.4, thumbIn: 0.05, pole: [-s * 0.6, -1, 0] })) }, prop: (p) => star(p, q, 12, { face: [c.cam[0], 0, c.cam[1]], z: 6, hook: c.L(hook) }) }; };
