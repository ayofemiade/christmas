// poses.mjs: draft poses the story needs that the approved pose sheets do not have.
// Every one is a STORYBOARD SKETCH. Final poses are drawn in production.
import { grip, pinch, cradle } from "../../characters/rig/hands.mjs"; import { pastry } from "../../characters/rig/poses.mjs"; import { add, paper, star } from "./staging.mjs";
const arm = (s, v) => ({ [s > 0 ? "armL" : "armR"]: v });
/** A thing held lightly between both hands. w = half the distance between them. */
export const bothPinch = (k, q, w = 4.6, drop = 5) => ({ ...arm(-1, pinch(-1, k, add(q, [-w, -drop, 0]), [0.45, 0.3, 0.85], [-0.05, 0.95, -0.3], { pole: [-0.9, -0.8, -0.1] })), ...arm(1, pinch(1, k, add(q, [w, -drop, 0]), [-0.45, 0.3, 0.85], [0.05, 0.95, -0.3], { pole: [0.9, -0.8, -0.1] })) });
export const bothUnder = (k, q, w = 4.4) => Object.assign({}, ...[-1, 1].map((s) => arm(s, cradle(s, k, add(q, [s * w, -4, 0.6]), [-s * 0.5, 0.12, 0.85], [s * 0.72, 0.68, 0], { curl: [0.5, 0.5, 0.52, 0.55], thumbIn: 0.1, hold: [8.4, 0, 1.6], pole: [s * 0.9, -0.8, -0.1] }))));
const pointTo = (c, s, P, from) => { const d = c.dir(from, P), to = add(c.L(from), [0, 0, 0]); return arm(s, { to, dir: d, thumb: [-s * 0.6, 0.7, 0], curl: [[0.02, 0.1, 0.05], 1.2, 1.28, 1.35], thumbIn: 0.95, lift: 3, pole: [s * 0.7, -1, -0.2] }); };
const openTo = (c, s, P, from) => arm(s, { to: c.L(from), dir: c.dir(from, P), thumb: [-s * 0.3, 0.9, -0.2], curl: [0.08, 0.14, 0.2, 0.28], thumbIn: 0, spread: 1.2, lift: 1, pole: [s * 0.2, -1, -0.4] });
const calmArm = (c, s, y = 90, z = 24) => arm(s, { to: [s * 9, y, z], dir: [-s * 0.85, 0.1, 0.25], thumb: [0, 0.9, 0.3], curl: 0.42, pole: [s, -0.35, -0.5] });

export const P = {
  /** Offers or takes the pastry at a real point. */
  offer: (at, show = 1) => (c) => ({ pose: { lean: [0, 3], ...bothUnder(c.k, c.L(at)) }, prop: show && ((p) => pastry(p, c.L(at), 4)) }),
  /** Mia with her sheet of paper. fold: -1 flat sheet, 0 first fold, 1 to 5 points of the star. */
  paper: (fold = 0, o = {}) => (c) => { const h = c.C.H * 0.6, q = [0, h, 27]; return { pose: { head: { pitch: o.up ? -8 : 20 }, ...bothPinch(c.k, add(q, [0, 2, 0]), fold > 0 ? 5.5 : 6.4, 5) , face: o.face }, prop: (p) => (fold > 0 ? star(p, add(q, [0, 3, 1]), 8, { face: [c.cam[0], 0.45, c.cam[1] + 0.4], up: [0, 1, 0], partial: fold, z: 4 }) : paper(p, add(q, [0, 1, 1]), 7, fold, 4)) }; },
  /** Points at a real place, paper kept in the other hand. */
  point: (target, from, s = 1) => (c) => ({ pose: { ...pointTo(c, s, target, from), ...arm(-s, pinch(-s, c.k, [-s * 7, c.C.H * 0.55, 27], [s * 0.45, 0.2, 0.85], [0, 0.9, -0.2], { pole: [-s * 0.8, -0.6, -0.5] })) }, prop: (p) => star(p, [-s * 5, c.C.H * 0.58, 29], 7, { face: [c.cam[0], 0.2, c.cam[1] + 0.4], partial: 3, z: 4 }) }),
  /** An open hand towards a place. Never a pointed finger: an invitation. */
  invite: (target, from, s = 1, o = {}) => (c) => ({ pose: { lean: [0, 1], ...openTo(c, s, target, from), ...(o.other ?? calmArm(c, -s, c.C.hip + 8)) } }),
  /** The star held out, or received. */
  give: (at, { show = 1, lean = 2, r = 9.5, w = 4.6 } = {}) => (c) => ({ pose: { lean: [0, lean], ...bothPinch(c.k, c.L(at), w) }, prop: show && ((p) => star(p, c.L(at), r, { face: [c.cam[0], 0.15, c.cam[1] + 0.5], z: 4 })) }),
  receive: (at, lean = 7) => (c) => ({ opts: { bag: false }, pose: { lean: [0, lean], ...bothUnder(c.k, add(c.L(at), [0, -4, 0]), 5) } }),
  /** One hand at the hook with the thread, the other under the star. s = the arm that reaches. */
  hang: (hook, at, { s = -1, show = 1, off = 0, under = 1, lean = 2 } = {}) => (c) => { const h = c.L(hook), q = c.L(at); return { opts: { bag: false }, pose: { lean: [0, lean], ...arm(s, pinch(s, c.k, add(h, [0, off, 0]), [0, 0.62, 0.78], [-s * 0.8, 0.2, 0.3], { lift: 4, pole: [s * 0.6, -1, 0] })), ...(under ? arm(-s, cradle(-s, c.k, add(q, [0, -9.5, 0]), [s * 0.2, 0.15, 0.95], [-s * 0.75, 0.6, 0], { curl: 0.4, thumbIn: 0.05, pole: [-s * 0.6, -1, 0] })) : calmArm(c, -s, 112, 26)) }, prop: show && ((p) => { star(p, q, 12, { face: [c.cam[0], 0, c.cam[1]], z: 6, hook: add(h, [0, off, 0]) }); }) }; },
  /** Arthur's hand under the branch, his other hand open and low. */
  steady: (at, s = 1, o = {}) => (c) => ({ pose: { lean: [0, 2], ...arm(s, grip(s, c.k, c.L(at), [0, 0.2, -1], [0.1 * s, 0.75, 0.6], 1.6, { lift: 4, pole: [s * 0.7, -0.9, -0.2] })), ...(o.low ?? calmArm(c, -s, 96, 26)) } }),
  /** Arthur busy with something hanging on the tree. */
  tend: (a, b) => (c) => ({ pose: { lean: [0, 3], ...arm(1, pinch(1, c.k, c.L(a), [-0.15, 0.62, 0.75], [-0.85, 0.1, 0.2], { lift: 4, pole: [0.9, -0.8, -0.2] })), ...arm(-1, pinch(-1, c.k, c.L(b), [0.3, 0.5, 0.8], [0.75, 0.3, 0], { pole: [-0.8, -0.8, -0.2] })) } }),
  /** Hands quiet in front. */
  calm: (o = {}) => (c) => ({ opts: o.opts, pose: { lean: o.lean ?? [0, 1], ...calmArm(c, 1, c.C.hip + 4, 27), ...calmArm(c, -1, c.C.hip + 5, 29), ...o.pose } }),
  rest: (o = {}) => () => ({ opts: o.opts, pose: o.pose ?? {} }),
  /** Carries a small old case in one hand, at a real point. */
  carry: (at, s = 1, show = 1) => (c) => { const q = c.L(at); return { pose: { ...arm(s, grip(s, c.k, q, [0, 0, 1], [0, -1, 0.1], 1.3, { pole: [s, 0, -0.6] })) }, prop: show && ((p) => suitcase(p, q)) }; },
  reachFor: (at, s = -1) => (c) => ({ pose: { lean: [0, 6], ...arm(s, { to: add(c.L(at), [0, 9, -8]), dir: [0, -0.6, 0.8], thumb: [-s, 0.2, 0.2], curl: 0.5, pole: [s, -0.2, -0.6] }), ...arm(-s, { to: [-s * 24, 112, 24], dir: [-s * 0.5, 0.3, 0.85], thumb: [-s * 0.6, 0.7, 0], curl: 0.2, pole: [-s, -0.8, 0] }) } }),
};
/** A small old travelling case. SKETCH PROP. */
export function suitcase(p, q) { const [x, y, z] = q, b = (dx, dy, dz) => [x + dx, y + dy, z + dz], o = { z: -2, name: "case" }, w = 5, h = 30, l = 22; p.flat([b(-w, -5, -l), b(w, -5, -l), b(w, -5, l), b(-w, -5, l)], "#b5977a", o); for (const s of [-1, 1]) p.flat([b(s * w, -5, -l), b(s * w, -5, l), b(s * w, -h, l), b(s * w, -h, -l)], "#a88a6c", o); p.flat([b(-w, -5, l), b(w, -5, l), b(w, -h, l), b(-w, -h, l)], "#967a5f", { ...o, z: -1.9 }); p.flat([b(-1, 0, -7), b(1, 0, -7), b(1, 0, 7), b(-1, 0, 7), b(1, -5, 8), b(-1, -5, 8)], "#6d5440", { ...o, z: -1.8 }); }
