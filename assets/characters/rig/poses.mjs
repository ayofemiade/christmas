// poses.mjs: expressions and story poses. Only actions that appear in STORY_BIBLE.md.
import { PI, add, rng, norm, cross, keys, limbSurface, ballSurface } from "./engine.mjs";
import { grip, pinch, cradle } from "./hands.mjs";
import { mia, MIA } from "./mia.mjs";
import { arthur, youngArthur, ARTHUR, YOUNG } from "./arthur.mjs";
import { clara, CLARA } from "./clara.mjs";
import { elian, ELIAN } from "./elian.mjs";
import { samuel, SAMUEL } from "./samuel.mjs";
import { june, JUNE } from "./june.mjs";

// ---------- props, kept plain: they exist here to test hands and scale ----------
/** Mia's paper star. Each point is folded, so one half is lit and the other is in shade. */
export function star(p, c, r, { face = [0, 0, 1], up = [0, 1, 0], z = 0, partial = 5, hook } = {}) {
  const f = norm(face), u = norm(up), s = cross(u, f), at = (a, k, d = 0) => add(add(add(c, s, Math.sin(a) * k), u, Math.cos(a) * k), f, d);
  for (let i = 0; i < partial; i++) {
    const a = (i / 5) * 2 * PI, tip = at(a, r), mid = at(a, 0, r * 0.22);
    p.flat([mid, at(a - PI / 5, r * 0.46), tip], "#fbf1dc", { z, w: 0.4, name: "star" }); p.flat([mid, tip, at(a + PI / 5, r * 0.46)], "#e3d2b4", { z: z + 0.01, w: 0.4, name: "star" });
  }
  if (hook) p.fig.push("thread", 999, p.fig.stroke([at(0, r), at(0, r * 1.5, 0.4), hook], 0.4));
}
/** The sheet Mia carries before it becomes a star. */
export const paper = (p, c, w, h, z = 0) => { p.flat([add(c, [-w, -h, 1]), add(c, [0, -h * 1.1, 0]), add(c, [0, h * 0.9, 0]), add(c, [-w, h, 1.4])], "#fbf1dc", { z, w: 0.45 }); p.flat([add(c, [0, -h * 1.1, 0]), add(c, [w, -h, 1.4]), add(c, [w * 0.9, h, 1]), add(c, [0, h * 0.9, 0])], "#e6d7bb", { z, w: 0.45 }); };
/** A fir branch, for the hands to meet. Not a design for the town's tree. */
export function branch(p, a, b, { z = 0, size = 1, seed = 3 } = {}) {
  const { fig } = p, r = rng(seed), K = keys([[0, a], [0.5, add([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2], [0, 2.5, 0])], [1, b]]); let back = "", front = "";
  const d = norm([b[0] - a[0], b[1] - a[1], b[2] - a[2]]), green = ["#3f5a43", "#53704f", "#344b3b"];
  for (let i = 0; i < 190; i++) { const t = 0.04 + r() * 0.96, c = K(t), w = r() * 6.28, l = (9.5 - t * 5) * size * (0.7 + r() * 0.5), q = [c[0] + d[0] * l * 0.75 + Math.cos(w) * l * 0.5 * (1 - Math.abs(d[0]) * 0.8), c[1] + Math.sin(w) * l * 0.55 - 0.8, c[2] + d[2] * l * 0.75 + Math.cos(w) * l * 0.5 * (1 - Math.abs(d[2]) * 0.8)], s = fig.stroke([c, [(c[0] + q[0]) / 2, (c[1] + q[1]) / 2 + 0.4, (c[2] + q[2]) / 2], q], 1.5) + fig.stroke([c, [(c[0] + q[0]) / 2, (c[1] + q[1]) / 2 + 0.4, (c[2] + q[2]) / 2], q], 1, { color: green[i % 3] }); if (i % 3) back += s; else front += s; }
  fig.push("branch", z, back + fig.stroke([0, 0.25, 0.5, 0.75, 1].map(K), 2.4, { profile: [1, 0.3] }) + fig.stroke([0, 0.25, 0.5, 0.75, 1].map(K), 1.6, { color: "#6b4f3a", profile: [1, 0.3] }) + front);
}
/** A warm pastry in a fold of paper. */
export function pastry(p, c, z = 0) {
  const { fig } = p, o = { w: 0.45, at: c, soft: 0.6 };
  p.flat([add(c, [-7, 1, -1]), add(c, [-5, -4.5, 1]), add(c, [5, -4.5, 1]), add(c, [7, 1, -1])], "#f0e2c9", { z: z - 0.5 });
  fig.solid([0, 1, 2, 3, 4].map((i) => ballSurface(add(c, [(i - 2) * 2.4, 1.2 + (i % 4 ? 0.9 : 0), Math.abs(i - 2) * 0.4]), 2 - Math.abs(i - 2) * 0.25, 2.3 - Math.abs(i - 2) * 0.45, 2.2)), { ...o, name: "pastry", color: "#c88a4e", nT: 8, nA: 14, z });
  p.flat([add(c, [-7.4, 0.6, 2.4]), add(c, [-3, -1, 3.4]), add(c, [3, -0.6, 3.4]), add(c, [7.4, 0.8, 2.4]), add(c, [4.6, -5.4, 2.8]), add(c, [-4.6, -5.4, 2.8])], "#fbf1dc", { z: z + 2 });
}
/** A folded cloth between two hands. */
export const cloth = (p, c) => { p.flat([[-5, 2, -1], [5, 3, -1], [7, -6, 0], [4, -15, 1], [-1, -13, 1], [-6, -16, 1], [-7, -5, 0]].map((v) => add(c, v)), "#e6d7bb", { z: 2, name: "cloth" }); p.fig.push("cloth", p.fig.project(c)[2] + 2.1, p.fig.stroke([[-3, -2, 1], [-4, -8, 1], [-3.4, -13, 1]].map((v) => add(c, v)), 0.4, { o: 0.6 }) + p.fig.stroke([[2.5, -2, 1], [3.4, -8, 1], [3, -12.5, 1]].map((v) => add(c, v)), 0.4, { o: 0.6 })); };
const ring = (c, r, w, tilt) => (a, t) => { const f = t * 2 * PI, x = Math.cos(f) * (r + w * Math.cos(a)), y = Math.sin(f) * (r + w * Math.cos(a)), z = w * Math.sin(a); return [c[0] + x, c[1] + y * Math.cos(tilt) - z * Math.sin(tilt), c[2] + y * Math.sin(tilt) + z * Math.cos(tilt)]; };
const TILT = 0.85;
/** A point on the wheel rim, and the direction the rim runs there. f: 0 = viewer's right, counted upwards. */
const rim = (c, f) => [add(c, [18 * Math.cos(f), 18 * Math.sin(f) * Math.cos(TILT), 18 * Math.sin(f) * Math.sin(TILT)]), [-Math.sin(f), Math.cos(f) * Math.cos(TILT), Math.cos(f) * Math.sin(TILT)]];
export function wheel(p, c, z) { const o = { color: "#3a3230", w: 0.5, at: c, soft: 0.5 }; p.fig.solid(limbSurface([[0, add(c, [-17, 0, 0])], [0.5, add(c, [0, -2, -1])], [1, add(c, [17, 0, 0])]], [[0, 1.1], [0.5, 2.6], [1, 1.1]]), { ...o, name: "spoke", z: z - 0.3, nT: 12, nA: 12 }); for (let i = 0; i < 4; i++) { const R = ring(c, 18, 1.4, TILT); p.fig.solid((a, t) => R(a, (i + t * 1.02) / 4), { ...o, name: "wheel", z: z + i * 0.001, nT: 14, nA: 12 }); } }
const post = (p, x, z0, y0, y1, z) => p.fig.solid(limbSurface([[0, [x, y0, z0]], [1, [x, y1, z0]]], [[0, 1.3], [1, 1.3]]), { name: "rail", color: "#b9bcc0", nT: 8, nA: 12, w: 0.5, soft: 0.5, at: [x, 110, z0], z });
const step = (p, h) => { const b = (y0, y1, z0, z1, x) => { p.flat([[-x, y0, z0], [-x, y1, z0], [-x, y1, z1], [-x, y0, z1]], "#8f8b88", { z: -90 }); p.flat([[-x, y1, z1], [x, y1, z1], [x, y0, z1], [-x, y0, z1]], "#7d7a78", { z: -90 }); p.flat([[-x, y1, z0], [x, y1, z0], [x, y1, z1], [-x, y1, z1]], "#a8a4a0", { z: -90 }); }; b(0, h, -34, 2, 27); };

// sizes of the hands, so a grip lands exactly on its prop
const kM = MIA.hand, kA = ARTHUR.hand, kC = CLARA.hand, kE = ELIAN.hand, kS = SAMUEL.hand;
/** One hand resting over the other in front of the body: c = where they meet. `over` is the arm on top. */
const folded = (c, k, over = -1) => { const one = (s, d) => cradle(s, k, add(c, [0, s === over ? 0 : -0.6, d]), [-s * 0.9, -0.3, 0.12], [s * -0.1, 0.9, 0.35], { curl: s === over ? [0.5, 0.55, 0.6, 0.7] : 0.4, thumbIn: 0.3, spread: 0.4, hold: [7.6, 0, 1.2], pole: [s, -0.35, -0.5] }); return { armR: one(-1, over < 0 ? 1.6 : -1.6), armL: one(1, over > 0 ? 1.6 : -1.6) }; };
/** Both hands under and around something, offered or received. */
const both = (c, k, o = {}) => { const one = (s) => cradle(s, k, add(c, [s * 4.2, -3.6, 0.6]), [-s * 0.5, 0.12, 0.85], [s * 0.72, 0.68, 0], { curl: [0.5, 0.5, 0.52, 0.55], thumbIn: 0.1, hold: [8.4, 0, 1.6], pole: [s * 0.9, -0.8, -0.1], ...o }); return { armR: one(-1), armL: one(1) }; };

// ---------- who everyone is, how they feel, what they do ----------
export const CAST = {
  mia: {
    C: MIA, draw: mia,
    faces: {
      "Noticing": { browL: 0.75, browR: 0.35, open: 1.14, smile: 0.05, wide: 0.72, gaze: [0.5, 0.55], mouth: 0.12 },
      "Wondering": { browL: 0.9, browR: -0.15, knit: 0.25, open: 0.98, smile: -0.05, wide: 0.7, gaze: [-0.6, 0.6] },
      "Asking": { browL: 0.6, browR: 0.6, open: 1.08, smile: 0.25, mouth: 0.6, wide: 0.75, gaze: [0, 0.4] },
      "Busy folding": { browL: -0.1, browR: -0.1, knit: 0.45, open: 0.62, smile: 0, wide: 0.62, gaze: [0, -0.9] },
      "Shy, offering": { browL: 0.55, browR: 0.55, open: 0.96, smile: 0.55, wide: 0.85, gaze: [0, 0.3], cheek: 0.9 },
      "Delighted": { browL: 0.6, browR: 0.6, open: 0.95, squint: 0.55, smile: 1, mouth: 0.6, wide: 1.1, cheek: 1 },
    },
    poses: [
      { name: "Examines the empty branch", yaw: 36, pose: { head: { pitch: -18, yaw: 4 }, armL: { to: [17.5, 109, 24], dir: [-0.05, 0.62, 0.78], thumb: [-1, 0.1, 0], curl: [[0.02, 0.1, 0.05], 1.25, 1.3, 1.35], thumbIn: 0.95, lift: 3, pole: [0.9, -0.8, 0] }, armR: pinch(-1, kM, [-6.5, 70, 28], [0.45, 0.2, 0.85], [0.1, 0.9, -0.2], { pole: [-0.8, -0.6, -0.5] }), face: { browL: 0.7, browR: 0.5, open: 1.1, smile: 0.1, gaze: [0.2, 0.6], mouth: 0.15, wide: 0.75 } }, prop: (p) => { branch(p, [33, 150, 66], [14, 133, 44], { z: 30 }); paper(p, [-3, 74, 28], 5.5, 5, 4); } },
      { name: "Folds the paper star", yaw: -24, pose: { head: { pitch: 20 }, armR: pinch(-1, kM, [-5.5, 76, 27], [0.62, 0.25, 0.75], [0, 0.95, -0.3], { pole: [-0.9, -0.7, -0.2] }), armL: pinch(1, kM, [5.5, 76, 27], [-0.62, 0.25, 0.75], [0, 0.95, -0.3], { pole: [0.9, -0.7, -0.2] }), face: { knit: 0.35, open: 0.66, smile: 0.1, wide: 0.65, gaze: [0, -0.8] } }, prop: (p) => star(p, [0, 79, 28], 8, { face: [0, 0.45, 0.9], up: [0, 0.9, -0.45], partial: 3, z: 4 }) },
      { name: "Gives the star to Elian", yaw: 30, pose: { lean: [0, 2], head: { pitch: -14 }, armR: pinch(-1, kM, [-4.5, 88, 38], [0.4, 0.3, 0.85], [-0.1, 0.9, -0.3], { pole: [-0.8, -0.8, 0] }), armL: pinch(1, kM, [4.5, 88, 38], [-0.4, 0.3, 0.85], [0.1, 0.9, -0.3], { pole: [0.8, -0.8, 0] }), face: { browL: 0.55, browR: 0.55, open: 1, smile: 0.6, gaze: [0, 0.5], cheek: 0.9 } }, prop: (p) => star(p, [0, 94, 38], 9, { face: [0, 0.25, 0.97], z: 4 }) },
    ],
  },
  arthur: {
    C: ARTHUR, draw: arthur,
    faces: {
      "Content at work": { browL: 0.1, browR: 0.1, open: 0.78, smile: 0.35, squint: 0.35, gaze: [0.2, -0.3] },
      "Caught by the question": { browL: 0.7, browR: 0.55, open: 1.12, smile: 0.05, squint: 0, mouth: 0.14, wide: 0.85, gaze: [0, -0.3] },
      "Remembering June": { browL: 0.35, browR: 0.35, inner: 1, knit: -0.35, open: 0.72, smile: 0.35, squint: 0.2, gaze: [0.75, 0.35] },
      "Listening": { browL: 0.3, browR: 0.1, open: 0.9, smile: 0.2, squint: 0.2, gaze: [-0.4, -0.5] },
      "Making room": { browL: 0.45, browR: 0.45, open: 0.88, smile: 0.7, squint: 0.4, cheek: 0.8 },
      "Quiet, at the star": { browL: 0.3, browR: 0.3, knit: -0.3, open: 0.6, smile: 0.45, squint: 0.35, gaze: [0, 0.4] },
    },
    poses: [
      { name: "Adjusts the tree", yaw: 44, pose: { lean: [0, 3], head: { pitch: -9 }, armL: pinch(1, kA, [15, 160, 48], [-0.15, 0.62, 0.75], [-0.85, 0.1, 0.2], { lift: 4, pole: [0.9, -0.8, -0.2] }), armR: pinch(-1, kA, [4, 147, 47], [0.3, 0.5, 0.8], [0.75, 0.3, 0], { pole: [-0.8, -0.8, -0.2] }), face: { open: 0.85, smile: 0.3, squint: 0.3, gaze: [0, 0.3] } }, prop: (p) => branch(p, [34, 174, 72], [3, 147, 46], { z: 26, size: 1.2 }) },
      { name: "Listens to Mia", yaw: 28, pose: { lean: [2, 5], head: { pitch: 18, yaw: 10 }, ...folded([1, 90, 29], kA), face: { browL: 0.45, browR: 0.3, open: 0.85, smile: 0.3, gaze: [0.2, -0.6] } } },
      { name: "Steadies the branch for Elian", yaw: -42, pose: { lean: [1, 3], head: { pitch: -8, yaw: 2 }, armR: grip(-1, kA, [-17, 160, 46], [0.75, -0.45, -0.45], [0.1, 0.75, 0.6], 1.5, { lift: 4, pole: [-0.9, -0.8, -0.2] }), armL: { to: [13, 112, 33], dir: [0.05, 0.1, 0.95], thumb: [0.85, 0.5, 0], curl: [0.22, 0.28, 0.34, 0.42], thumbIn: 0, pole: [0.7, -0.9, 0] }, face: { browL: 0.4, browR: 0.4, open: 0.88, smile: 0.65, squint: 0.35, gaze: [0, 0.3] } }, prop: (p) => branch(p, [-38, 172, 70], [-5, 152, 40], { z: 26, size: 1.2 }) },
    ],
  },
  clara: {
    C: CLARA, draw: clara,
    faces: {
      "Busy, mid-thought": { browL: 0.1, browR: 0.1, open: 0.85, smile: 0.3, gaze: [-0.5, -0.4] },
      "Notices him": { browL: 0.65, browR: 0.45, open: 1.1, smile: 0.2, gaze: [0.6, 0], cheek: 0.6 },
      "Offering something warm": { browL: 0.5, browR: 0.3, open: 0.98, smile: 0.7, mouth: 0.4 },
      "Easy warmth": { browL: 0.3, browR: 0.3, open: 0.85, squint: 0.5, smile: 0.95, cheek: 1 },
      "Dry humour": { browL: 0.7, browR: -0.1, open: 0.82, smile: 0.5, wide: 0.9, gaze: [0.3, 0] },
      "Pointing the way": { browL: 0.45, browR: 0.45, open: 0.95, smile: 0.5, mouth: 0.3, gaze: [0.8, 0.1] },
    },
    poses: [
      { name: "Offers something warm", yaw: 32, pose: { lean: [0, 3], head: { pitch: 0, roll: 3 }, ...both([0, 101, 41], kC), face: { browL: 0.45, browR: 0.35, smile: 0.75, mouth: 0.3, cheek: 0.9 } }, prop: (p) => pastry(p, [0, 102, 42], 4) },
      { name: "Gestures towards the square", yaw: -20, pose: { lean: [2, 1], head: { yaw: 14, pitch: -2 }, armL: { to: [46, 118, 18], dir: [0.85, 0.35, 0.35], thumb: [-0.3, 0.9, -0.2], curl: [0.08, 0.14, 0.2, 0.28], thumbIn: 0, lift: 2, spread: 1.2, pole: [0.1, -1, -0.3] }, armR: { to: [-12, 88, 22], dir: [0.85, -0.25, 0.1], thumb: [0.1, 0.9, 0.3], curl: 0.32, pole: [-1, -0.3, -0.5] }, face: { browL: 0.45, browR: 0.45, smile: 0.6, mouth: 0.35, gaze: [0.7, 0] } } },
      { name: "Wipes her hands", yaw: 16, pose: { head: { pitch: 4, yaw: -16, roll: -3 }, ...folded([0, 90, 29], kC), face: { browL: 0.5, browR: 0.4, open: 1.05, smile: 0.3, gaze: [-0.4, 0] } }, prop: (p) => cloth(p, [0, 88, 29]) },
    ],
  },
  elian: {
    C: ELIAN, draw: elian,
    faces: {
      "Looking around": { browL: 0.4, browR: 0.3, open: 1.08, smile: 0.12, gaze: [0.8, 0.15] },
      "Not sure where to go": { browL: 0.35, browR: 0.1, knit: 0.2, open: 0.98, smile: -0.02, wide: 0.85, gaze: [-0.7, 0.1] },
      "Surprised by kindness": { browL: 0.75, browR: 0.75, open: 1.16, smile: 0.25, mouth: 0.2, wide: 0.85 },
      "\"Thank you.\"": { browL: 0.4, browR: 0.4, open: 0.9, smile: 0.6, mouth: 0.3, cheek: 0.6 },
      "Reading the star": { browL: 0.4, browR: 0.4, knit: -0.25, open: 0.6, smile: 0.35, gaze: [0, -0.8] },
      "At home, for a moment": { browL: 0.3, browR: 0.3, open: 0.84, squint: 0.45, smile: 0.85, cheek: 0.8 },
    },
    poses: [
      { name: "Arrives with his travel bag", yaw: 26, pose: { head: { yaw: -30, pitch: -5 }, armR: grip(-1, kE, [-3, 119, 16.5], [-0.62, 0.78, 0], [0.75, 0.6, -0.12], 1.2, { pole: [-0.9, -0.7, -0.2] }), legL: { at: [9, 0, 6] }, legR: { at: [-9, 0, -6], out: 20 }, face: { browL: 0.4, browR: 0.3, open: 1.05, smile: 0.12, gaze: [-0.4, 0.15] } } },
      { name: "Accepts the pastry", yaw: -30, pose: { lean: [0, 1], head: { pitch: 8 }, ...both([0, 117, 37], kE), face: { browL: 0.6, browR: 0.6, open: 1, smile: 0.55, mouth: 0.15, cheek: 0.6 } }, prop: (p) => pastry(p, [0, 118, 38], 4) },
      { name: "Hangs the star on the empty branch", yaw: 40, opts: { bag: false }, pose: { lean: [0, 2], head: { pitch: -14 }, armL: pinch(1, kE, [13, 173, 44], [-0.12, 0.8, 0.6], [-0.9, 0, 0.2], { lift: 4, pole: [0.9, -0.7, 0] }), armR: cradle(-1, kE, [6, 143, 43], [0.45, 0.45, 0.75], [-0.3, 0.75, -0.3], { curl: 0.4, thumbIn: 0.05, pole: [-0.8, -0.8, 0] }), face: { browL: 0.45, browR: 0.45, open: 0.95, smile: 0.55, gaze: [0, 0.4], cheek: 0.6 } }, prop: (p) => { branch(p, [32, 190, 68], [10, 176, 42], { z: 30, size: 1.2 }); star(p, [11, 153, 45], 9.5, { z: 5, face: [-0.45, 0, 0.9], hook: [12.6, 175, 44] }); } },
    ],
  },
  samuel: {
    C: SAMUEL, draw: samuel,
    faces: {
      "Eyes on the road": { browL: 0, browR: 0, knit: 0.12, open: 0.88, smile: 0.2, gaze: [0, 0.1] },
      "Glance in the mirror": { browL: 0.45, browR: 0.15, open: 0.95, smile: 0.35, gaze: [0.8, 0.5] },
      "Last stop": { browL: 0.4, browR: 0.4, open: 0.92, smile: 0.5, mouth: 0.3 },
      "A nod goodnight": { browL: 0.25, browR: 0.25, open: 0.7, smile: 0.6, squint: 0.4, gaze: [0, -0.3] },
      "Off the clock": { browL: 0.3, browR: 0.3, open: 0.84, smile: 0.85, squint: 0.5, cheek: 0.7 },
    },
    poses: [
      { name: "Drives the last evening bus", yaw: 24, crop: 84, pose: { head: { pitch: 1 }, ...Object.fromEntries([["armR", -1], ["armL", 1]].map(([n, s]) => { const [at, run] = rim([0, 104, 40], s > 0 ? 0.35 : PI - 0.35); return [n, grip(s, kS, at, run.map((v) => v * s), [-s * 0.1, -0.35, 0.8], 1.4, { pole: [s * 0.8, -0.9, 0] })]; })), face: { smile: 0.25, open: 0.9 } }, prop: (p) => wheel(p, [0, 104, 40], 3) },
      { name: "Steps down from the bus", yaw: 34, pose: { lean: [0, 2], head: { pitch: 6 }, legL: { at: [10, 0, 18], out: 10 }, legR: { at: [-10, 16, -8], out: 14 }, armL: grip(1, kS, [36, 119, 26], [0, 1, 0], [0.75, 0, 0.65], 1.3, { pole: [0.5, -1, -0.2] }), face: { smile: 0.4, open: 0.85, gaze: [0, -0.3] } }, prop: (p) => { step(p, 16); post(p, 36, 26, 60, 160, 2); } },
      { name: "Stands by his bus", yaw: -18, pose: { head: { yaw: 8, pitch: 3 }, ...folded([0, 86, 30], kS), face: { smile: 0.75, squint: 0.4, cheek: 0.6 } } },
    ],
  },
  june: {
    C: JUNE, draw: june, memory: true,
    faces: {
      "Newly arrived": { browL: 0.4, browR: 0.3, open: 1.08, smile: 0.2, gaze: [0.6, 0.2] },
      "Being welcomed": { browL: 0.6, browR: 0.6, open: 1, smile: 0.75, mouth: 0.2, cheek: 0.9 },
      "\"Leave a little room.\"": { browL: 0.45, browR: 0.3, open: 0.95, smile: 0.6, mouth: 0.35 },
      "Certain of it": { browL: 0.2, browR: 0.2, open: 0.8, smile: 0.7, squint: 0.4 },
    },
    poses: [
      { name: "Points to the empty branch", yaw: 34, pose: { lean: [-1, 1], head: { yaw: -22, pitch: -2 }, armL: { to: [17, 143, 34], dir: [0, 0.55, 0.82], thumb: [-0.9, 0.1, 0], curl: [[0.02, 0.1, 0.05], 1.2, 1.28, 1.35], thumbIn: 0.95, lift: 3, pole: [0.9, -0.8, 0] }, armR: { to: [-8, 98, 23], dir: [0.85, 0.2, 0.2], thumb: [0, 0.9, 0.3], curl: 0.35, pole: [-1, -0.4, -0.4] }, face: { browL: 0.45, browR: 0.35, smile: 0.7, mouth: 0.25, cheek: 0.8 } }, prop: (p) => branch(p, [34, 180, 76], [16, 165, 54], { z: 30, size: 1.15 }) },
      { name: "Welcomed, the first Christmas", yaw: -26, pose: { head: { yaw: 12, pitch: -3 }, armR: { to: [-11, 115, 22], dir: [0.8, 0.5, 0], thumb: [-0.4, 0.8, 0.25], curl: [0.12, 0.16, 0.2, 0.26], thumbIn: 0.1, pole: [-1, -0.5, -0.3] }, face: { browL: 0.6, browR: 0.6, smile: 0.75, mouth: 0.2, cheek: 0.9 } } },
    ],
  },
  youngArthur: { C: YOUNG, draw: youngArthur, memory: true, faces: {}, poses: [] },
};
// ---------- body language: what the rest of the body does with each expression ----------
// `act` borrows a story pose. Anything else is a pose of its own.
const side = (s, v) => ({ [s > 0 ? "armL" : "armR"]: v }), size = (C) => (C.arm[0] + C.arm[1]) / 57;
/** A hand laid on the chest. z = how far forward the clothes reach. */
const heart = (C, z, s = -1) => side(s, { to: [s * C.shoulderW * 0.72, C.shoulderY - 15 * size(C), z], dir: [-s * 0.8, 0.5, 0], thumb: [s * 0.4, 0.8, 0.25], curl: [0.12, 0.16, 0.2, 0.26], thumbIn: 0.1, pole: [s, -0.5, -0.3] });
/** An open hand, palm up, held a little forward. out = how far to the side. */
const open = (C, s = 1, out = 0.2, lift = 0) => side(s, { to: [s * (C.shoulderW * 0.75 + 26 * out * size(C)), C.shoulderY - (27 - lift) * size(C), (33 - 14 * out) * size(C)], dir: [s * out, 0.15, 0.95 - out * 0.4], thumb: [s * 0.85, 0.5, 0], curl: [0.22, 0.28, 0.34, 0.42], thumbIn: 0, pole: [s * 0.7, -0.9, 0] });
const onHip = (C, s = -1) => side(s, { to: [s * (C.hipW + 12), C.hip + 12, 6], dir: [-s * 0.62, -0.5, 0.55], thumb: [-s * 0.35, 0.84, 0.35], curl: 0.3, thumbIn: 0.1, pole: [s, 0.1, -0.5] });
const low = (C, z) => folded([0, C.hip + 4, z], C.hand);
const MOODS = {
  mia: {
    "Noticing": { pose: { lean: [0, 2], head: { pitch: -14, yaw: 8 }, ...open(MIA, 1, 0.25, 4) } },
    "Wondering": { pose: { head: { roll: 8, pitch: -6, yaw: -6 }, armR: { to: [-6, 87, 23], dir: [0.42, 0.9, -0.2], thumb: [-0.5, 0.4, 0.75], curl: [[0.25, 0.3, 0.1], 1.1, 1.2, 1.3], thumbIn: 0.5, pole: [-0.7, -1, 0] }, armL: { to: [-3, 70, 21], dir: [-0.95, 0.1, 0.1], thumb: [0, 0.9, 0.3], curl: 0.5, pole: [1, -0.5, 0] } } },
    "Asking": { pose: { head: { pitch: -14 }, ...open(MIA, 1, 0.35, 6), ...open(MIA, -1, 0.35, 6) } },
    "Busy folding": { act: 1 }, "Shy, offering": { act: 2 },
    "Delighted": { pose: { lean: [0, -1], head: { pitch: -8, roll: -4 }, ...folded([0, 79, 23], kM) } },
  },
  arthur: {
    "Content at work": { act: 0 },
    "Caught by the question": { pose: { lean: [0, 1], head: { yaw: 16, pitch: 12 }, ...open(ARTHUR, 1, 0.1, 2) } },
    "Remembering June": { pose: { head: { yaw: 8, pitch: -9 }, ...heart(ARTHUR, 25) } },
    "Listening": { act: 1 }, "Making room": { act: 2 },
    "Quiet, at the star": { pose: { head: { pitch: -12 }, ...low(ARTHUR, 29) } },
  },
  clara: {
    "Busy, mid-thought": { act: 2 },
    "Notices him": { pose: { head: { yaw: 14, roll: 3 }, ...heart(CLARA, 26) } },
    "Offering something warm": { act: 0 },
    "Easy warmth": { pose: { head: { roll: 5 }, ...low(CLARA, 30) } },
    "Dry humour": { pose: { lean: [-1, 0], head: { roll: -6, yaw: 6 }, ...onHip(CLARA) } },
    "Pointing the way": { act: 1 },
  },
  elian: {
    "Looking around": { act: 0 },
    "Not sure where to go": { pose: { head: { yaw: -16, roll: 4 }, armR: CAST.elian.poses[0].pose.armR, ...open(ELIAN, 1, 0.45, 0) } },
    "Surprised by kindness": { pose: { lean: [0, -1.5], head: { pitch: -3 }, ...open(ELIAN, 1, 0.3, 5), ...open(ELIAN, -1, 0.3, 5) } },
    "\"Thank you.\"": { pose: { lean: [0, 3], head: { pitch: 9, roll: 3 }, ...heart(ELIAN, 22) } },
    "Reading the star": { opts: { bag: false }, pose: { head: { pitch: 18 }, armR: pinch(-1, kE, [-5, 113, 33], [0.5, 0.3, 0.8], [0, 0.95, -0.3], { pole: [-0.9, -0.7, -0.2] }), armL: pinch(1, kE, [5, 113, 33], [-0.5, 0.3, 0.8], [0, 0.95, -0.3], { pole: [0.9, -0.7, -0.2] }) }, prop: (p) => star(p, [0, 119, 34], 9.5, { face: [0, 0.35, 0.94], up: [0, 0.94, -0.35], z: 4 }) },
    "At home, for a moment": { opts: { bag: false }, pose: { head: { roll: 4, pitch: -3 }, ...low(ELIAN, 24) } },
  },
  samuel: {
    "Eyes on the road": { act: 0 }, "Glance in the mirror": { act: 0, head: { yaw: 14, pitch: -5 } },
    "Last stop": { pose: { head: { yaw: 10 }, ...open(SAMUEL, 1, 0.7, 4) } },
    "A nod goodnight": { pose: { lean: [0, 2], head: { pitch: 10 }, ...heart(SAMUEL, 27) } },
    "Off the clock": { act: 2 },
  },
  june: {
    "Newly arrived": { pose: { head: { yaw: 14, pitch: -5 }, ...low(JUNE, 26) } },
    "Being welcomed": { act: 1 }, "\"Leave a little room.\"": { act: 0 },
    "Certain of it": { pose: { head: { roll: -5 }, ...onHip(JUNE) } },
  },
};
/** The body that goes with an expression: a pose, its prop and its options. */
export function mood(who, face) { const m = MOODS[who]?.[face]; if (!m) return null; const a = m.act === undefined ? m : CAST[who].poses[m.act]; return { ...a, pose: { ...a.pose, head: { ...a.pose.head, ...m.head } } }; }

/** Draw one pose, with its prop. */
export function drawPose(who, fig, k) { const e = CAST[who], q = e.poses[k], r = e.draw(fig, q.pose, q.opts ?? {}); q.prop?.(r.p, r); return r; }
