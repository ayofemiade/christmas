// staging.mjs: puts the approved characters into a shot.
// People are placed in the town in metres and face real things. A hand can be sent to a real point,
// such as the tip of the branch, and lands on it in the finished picture.
// Poses made here are STORYBOARD DRAFTS. They show the action; they are not production artwork.
import { Figure, DEFS, add, norm, clamp, limbSurface, ballSurface, rng } from "../../characters/rig/engine.mjs";
import { Person } from "../../characters/rig/body.mjs"; import { CAST, mood } from "../../characters/rig/poses.mjs"; import { bag, ELIAN } from "../../characters/rig/elian.mjs";
import { folds, hem, button } from "../../characters/rig/cloth.mjs"; import { CARD } from "../../environments/rig/stage.mjs"; import { star as miaStar, folding, STAR_DEFS } from "../../star/rig/star.mjs";

const FAR = 900, deg = Math.PI / 180;
const v3 = (p, y = 0) => (p.length === 2 ? [p[0], y, p[1]] : p);
/** Everything a pose needs to know about where the figure stands, for one camera. */
function place(view, q, C) {
  const [x, z] = q.at, y = q.y ?? 0, D = norm([view.eye[0] - x, 0, view.eye[2] - z]), R = [D[2], 0, -D[0]], t = v3(q.face ?? [view.eye[0], view.eye[2]]), w = norm([t[0] - x, 0, t[2] - z]);
  const dotH = (a, b) => a[0] * b[0] + a[2] * b[2], yaw = (Math.atan2(dotH(w, R), dotH(w, D)) / deg) + (q.turn ?? 0), th = yaw * deg, pitch = q.pitch ?? 3, cp = Math.cos(pitch * deg), sp = Math.sin(pitch * deg);
  const body = (a, b) => [a * Math.cos(th) - b * Math.sin(th), a * Math.sin(th) + b * Math.cos(th)]; // camera-sideways and camera-forward -> the body's own x and z
  /** A world point in metres -> the figure's own centimetres, corrected so the drawing meets the point on screen. */
  const L = (P) => {
    const v = [P[0] - view.eye[0], P[1] - view.eye[1], P[2] - view.eye[2]], k = dotH([x - view.eye[0], 0, z - view.eye[2]], D) / dotH(v, D), at = view.eye.map((e, i) => e + v[i] * k);
    const u = dotH([at[0] - x, 0, at[2] - z], R) * 100, up = (at[1] - y) * 100 - 90, zz = dotH([P[0] - x, 0, P[2] - z], D) * 100; let s = 1, Y = up;
    for (let i = 0; i < 6; i++) { Y = (up / s + zz * sp) / cp; s = FAR / (FAR - (zz * cp + Y * sp)); }
    const [bx, bz] = body(u / s, zz); return [bx, Y + 90, bz];
  };
  /** Head and eyes towards a world point. `k` = how much of the turn the head does; the eyes do the rest. */
  const look = (P, k = 0.8) => {
    const h = [x, y + (C.H - 14) / 100, z], p = v3(P, h[1]), d = [p[0] - h[0], p[1] - h[1], p[2] - h[2]], [a, b] = body(dotH(d, R), dotH(d, D)), l = Math.hypot(a, b), Y = Math.atan2(a, b) / deg, E = Math.atan2(d[1], l) / deg;
    const hy = clamp(Y * k, -62, 62), hp = clamp(-E * k, -24, 26); return { head: { yaw: hy, pitch: hp }, gaze: [clamp((Y - hy) / 22, -1, 1), clamp((E + hp) / 22, -0.9, 0.8)] };
  };
  const dir = (P, Q) => { const d = [Q[0] - P[0], Q[1] - P[1], Q[2] - P[2]], [a, b] = body(dotH(d, R), dotH(d, D)); return norm([a, d[1], b]); };
  return { L, look, dir, yaw, C, k: C.hand, cam: body(0, 1) };
}
const svg = (f, g = "") => `<svg xmlns="http://www.w3.org/2000/svg" width="1020" height="1470" viewBox="${CARD.x0} ${CARD.y0} ${CARD.w} ${CARD.h}"><defs>${DEFS}${STAR_DEFS}</defs><g filter="url(#ink)">${f.svg()}</g>${g}</svg>`;
/** q: {who, at, face, look, pose: number | mood name | fn(ctx), edit: fn(ctx, pose), res, light} -> something stage.mjs can paint. */
export function person(view, q) {
  if (q.who === "bag") return { at: q.at, y: q.y, res: q.res, svg: svg(looseBag(q.turn ?? 60)) };
  const e = q.who === "resident" ? RESIDENT : CAST[q.who], c = place(view, q, e.C), f = new Figure({ yaw: c.yaw, pitch: q.pitch ?? 3, ...(q.light && { light: q.light }) });
  let s = typeof q.pose === "function" ? q.pose(c) : typeof q.pose === "string" ? mood(q.who, q.pose) : q.pose === undefined ? { pose: {} } : e.poses[q.pose];
  const face = typeof q.pose === "string" ? e.faces[q.pose] : {}; let pose = { ...s.pose, face: { ...face, ...s.pose?.face, ...q.face2 } };
  if (q.look) { const l = c.look(q.look, q.turnHead); pose = { ...pose, head: { ...pose.head, ...l.head }, face: { ...pose.face, gaze: l.gaze } }; }
  if (q.edit) pose = { ...pose, ...q.edit(c, pose) };
  const r = e.draw(f, pose, { ...s.opts, ...q.opts }); const prop = q.prop ?? s.prop; if (prop && !q.plain) prop(r.p, c);
  return { at: q.at, y: q.y, res: q.res, svg: svg(f) };
}
export const people = (view, list = []) => list.map((q) => person(view, q));

/** Elian's own bag, set down on the snow. */
function looseBag(yaw) { const f = new Figure({ yaw, pitch: 12 }), p = new Person(f, ELIAN, {}); bag(p, null, ELIAN, { bagAt: [0, 10, 0] }); return f; }

// ---------- Mia's star, as chosen by the owner: see assets/star ----------
/** Draws a flat paper thing, in units where 100 = r, lying at c with the given face and up. */
function lay(p, c, r, { face = [0, 0, 1], up = [0, 1, 0], z = 0 }, name, art) {
  const f = norm(face), d = up[0] * f[0] + up[1] * f[1] + up[2] * f[2], u = norm(up.map((v, i) => v - f[i] * d)), s = [u[1] * f[2] - u[2] * f[1], u[2] * f[0] - u[0] * f[2], u[0] * f[1] - u[1] * f[0]], O = p.fig.project(c), X = p.fig.project(add(c, s)), Y = p.fig.project(add(c, u, -1)), k = r / 100;
  const T = [X[0] - O[0], X[1] - O[1], Y[0] - O[0], Y[1] - O[1]].map((n) => (n * k).toFixed(5)).join(" "); p.fig.push(name, O[2] + z, `<g transform="matrix(${T} ${O[0].toFixed(3)} ${O[1].toFixed(3)})">${art}</g>`);
}
/** partial 5 = finished, with words and wool. 1 to 4 = still being folded. hook = where the wool is tied. */
export function star(p, c, r, { partial = 5, hook, loose = 24, text = true, ...o } = {}) {
  const ink = Math.max(1.5, 34 / r); if (partial < 5) return lay(p, c, r, o, "star", folding(partial, { ink }));
  let up = loose; if (hook) { const a = p.fig.project(c), b = p.fig.project(hook), one = p.fig.project(add(c, [0, r, 0])); up = Math.max(8, (Math.hypot(b[0] - a[0], b[1] - a[1]) / Math.hypot(one[0] - a[0], one[1] - a[1])) * 100 - 102); }
  lay(p, c, r, o, "star", miaStar({ up, ink, text, drape: !hook }));
}
export const paper = (p, c, w, fold = 0, z = 0) => lay(p, c, w, { z, face: [0, 0.25, 1] }, "paper", folding(fold, { ink: 34 / w }));

// ---------- the resident who welcomes Arthur and June: a SKETCH FIGURE, not a designed character ----------
const R = { name: "Resident", H: 166, hip: 82, neck: 133, shoulderY: 126, shoulderW: 18, hipW: 16, neckR: 5, arm: [27, 25], wrist: 3, hand: 0.98, foot: 1, stance: 9, armR: 7.4, hangOut: 3,
  skin: "#cfae8e", blush: "#b98a70", eyeColor: "#4a3a30", browColor: "#6a5a4c", hair: "#8d7c6a", head: { h: 26, w: 22, d: 24, cheek: 1.04 }, eye: { gap: 4.4, y: -1, w: 3.4, h: 2.2, iris: 1.1, lid: 0.6 }, brow: { y: 2.6, w: 4, arch: 0.5, t: 0.8 }, nose: { y: -5, len: 4.4, w: 3.4, out: 1.6 }, mouth: { y: -8.6, w: 5 }, restFace: { smile: 0.6, squint: 0.3 } };
function resident(fig, pose = {}) {
  const p = new Person(fig, R, pose), coat = "#b9a78f"; for (const s of [1, -1]) p.leg(s, { color: "#9a8a78", r: [8, 7, 6, 5.6, 5.4], boot: [4.8, 5, 5.2], shaft: 12, bootColor: "#8a7764" });
  const S = p.garment([[36, 25, 19, 20], [60, 21.5, 17, 18], [90, 19.5, 16, 16.5], [115, 19.5, 14.5, 15], [126, 18, 12, 13], [132, 11, 9, 9.6], [137, 7, 7, 7.4]], { folds: 0.05, n: 6 });
  fig.solid(S, { name: "coat", at: p.spine(90), z: -3, color: coat, nT: 28, nA: 40, hatch: 2, soft: 2.4, extra: () => folds(fig, S, [[-1.6, 0.4], [-0.6, 0.35], [0.7, 0.4], [1.7, 0.4]]) + hem(fig, S, 0.03) + [0.8, 0.64, 0.48].map((t) => button(fig, S, 0, t, 1.2, "#7d6b58", [17, 100])).join("") });
  const sl = { color: coat, r: [7.4, 7.2, 6.4, 5.8, 5.8], cuff: 0.12, cuffColor: "#a8967e" }, L = p.arm(1, sl), A = p.arm(-1, sl); p.roll(() => ({ r: [7.6, 7.4], y: 134, w: 3, h: 3 }), { color: "#a8967e" });
  p.head(); p.scalp(1.14, [[0, 0.42], [1.2, 0.2], [1.6, -0.1], [3.2, -0.3]], "#a8967e", { strands: 30, name: "knitted hat" }); p.roll((a) => ({ r: [11.6, 12.4], y: R.H - 9 + Math.cos(a) * 1.2, w: 1.6, h: 2.6 }), { color: "#97856e", z: 24, zFar: 8 });
  return { p, L, R: A, S };
}
const RESIDENT = { C: R, draw: resident, faces: {}, poses: [] };

/** What Elian sees when he looks down: his own sleeves, hands and the star. Drawn from behind his eyes. */
export function ownHands(who, pose, opts, prop, { pitch = 52, box = [-34, -150, 68, 53] } = {}) {
  const f = new Figure({ yaw: 180, pitch }), r = CAST[who].draw(f, pose, opts ?? {}); prop?.(r.p); const keep = ["sleeve", "cuff", "cuff opening", "palm", "finger", "thumb", "star", "words", "thread"]; f.parts = f.parts.filter((q) => keep.includes(q.part));
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box.join(" ")}" preserveAspectRatio="xMidYMid slice"><defs>${DEFS}${STAR_DEFS}</defs><g filter="url(#ink)">${f.svg()}</g></svg>`;
}
export { add, norm, limbSurface, ballSurface, rng, place, svg, RESIDENT };
