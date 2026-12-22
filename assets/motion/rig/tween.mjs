// tween.mjs: draws a person part-way between two poses. Every in-between is a new drawing in the real light,
// never a stretched picture. A key is one entry of `people` in shots.mjs.
import { Figure, clamp } from "../../characters/rig/engine.mjs";
import { CAST, mood } from "../../characters/rig/poses.mjs";
import { place, svg, RESIDENT, person } from "../../storyboard/rig/staging.mjs";

const num = (v) => typeof v === "number", arr = Array.isArray;
/** Any pose value: numbers, lists, or lists against one number. What only one side has is kept. */
export function mix(a, b, t) {
  if (a === undefined) return b; if (b === undefined) return a;
  if (num(a) && num(b)) return a + (b - a) * t;
  if (num(a) && arr(b)) a = b.map(() => a); if (arr(a) && num(b)) b = a.map(() => b);
  if (arr(a) && arr(b) && a.length === b.length) return a.map((v, i) => mix(v, b[i], t));
  if (a && b && typeof a === "object" && typeof b === "object" && !arr(a) && !arr(b)) { const o = {}; for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) o[k] = mix(a[k], b[k], t); return o; }
  return t < 0.5 ? a : b;
}
const CALM = { browL: 0, browR: 0, knit: 0, open: 1, squint: 0, smile: 0.25, mouth: 0, wide: 1, gaze: [0, 0], cheek: 0.3 };
const REST = { lean: [0, 0], head: { yaw: 0, pitch: 0, roll: 0 } };
/** The finished pose of one key, the same way staging.mjs makes it. */
function solve(view, q) {
  const e = q.who === "resident" ? RESIDENT : CAST[q.who], c = place(view, q, e.C);
  const s = typeof q.pose === "function" ? q.pose(c) : typeof q.pose === "string" ? mood(q.who, q.pose) : q.pose === undefined ? { pose: {} } : e.poses[q.pose];
  const face = typeof q.pose === "string" ? e.faces[q.pose] : {}, C = e.C; let pose = { ...s.pose, face: { ...CALM, ...(C.restFace ?? {}), ...face, ...s.pose?.face, ...q.face2 } };
  pose = { ...pose, lean: pose.lean ?? REST.lean, head: { ...REST.head, ...(C.restHead ?? {}), ...pose.head } };
  if (q.look) { const l = c.look(q.look, q.turnHead); pose = { ...pose, head: { ...pose.head, ...l.head }, face: { ...pose.face, gaze: l.gaze } }; }
  if (q.edit) pose = { ...pose, ...q.edit(c, pose) };
  return { e, c, s, pose, opts: { ...s.opts, ...q.opts }, prop: q.prop ?? s.prop };
}
/** An arm that hangs at rest has no numbers of its own. To travel from or to it, it needs the ones body.mjs would use. */
function arm(C, s, a, b, t) {
  if (t <= 0 || (!a?.to && !b?.to)) return a ?? {}; if (t >= 1) return b ?? {};
  const rest = () => { const x = (C.shoulderW - C.armR * 0.36) * s, y = C.shoulderY - C.armR * 0.62, l = C.arm[0] + C.arm[1]; return { to: [x + s * (C.hangOut ?? 5), y - l * 0.97, 5], dir: [s * 0.1, -0.99, 0.1], thumb: [-s * 0.25, 0, 1], pole: [s * 0.6, -0.15, -1] }; };
  return mix(a?.to ? a : { ...rest(), ...a }, b?.to ? b : { ...rest(), ...b }, t);
}
/** parts: how far each part has gone, 0 to 1, as { body, head, eyes, armL, armR, face }. Missing ones follow `body`. */
export function between(view, a, b, parts) {
  const t = { body: 0, ...parts }, k = (n) => t[n] ?? t.body, at = mix(a.at, b.at, k("feet")), face = a.face && b.face ? mix(a.face, b.face, k("turn")) : (b.face ?? a.face), here = { at, face, turn: mix(a.turn, b.turn, k("turn")), y: mix(a.y, b.y, k("feet")) };
  const A = solve(view, { ...a, ...here }), B = solve(view, { ...b, ...here }), p = mix(A.pose, B.pose, k("body"));
  p.armL = arm(A.c.C, 1, A.pose.armL, B.pose.armL, k("armL")); p.armR = arm(A.c.C, -1, A.pose.armR, B.pose.armR, k("armR"));
  p.head = mix(A.pose.head, B.pose.head, k("head")); p.face = { ...mix(A.pose.face, B.pose.face, k("face")), gaze: mix(A.pose.face.gaze, B.pose.face.gaze, k("eyes")) };
  if (t.nod) p.head = { ...p.head, pitch: p.head.pitch + t.nod }; if (t.open !== undefined) p.face.open = t.open; if (t.legs) for (const n of ["legL", "legR"]) p[n] = mix({ out: 12, ...t.legs[n] }, { out: 12, lift: 0, at: [n === "legL" ? A.c.C.stance : -A.c.C.stance, 0, 0], ...B.pose[n] }, t.legs.end); if (t.mouth !== undefined) p.face.mouth = t.mouth;
  const light = a.light ?? b.light, f = new Figure({ yaw: A.c.yaw, pitch: a.pitch ?? 3, ...(light && { light }) }), r = A.e.draw(f, p, k("opts") < 0.5 ? A.opts : B.opts);
  const prop = t.prop === null ? null : typeof t.prop === "function" ? t.prop : k("prop") < 0.5 ? A.prop : B.prop; if (prop) prop(r.p, A.c);
  return { at, y: here.y, res: a.res ?? b.res, svg: svg(f) };
}
/** A person who does not move is drawn once. */
const once = new WeakMap(); export const held = (view, q) => { const k = JSON.stringify(view); let m = once.get(q); if (!m) once.set(q, (m = {})); return (m[k] ??= person(view, q)); };
export { person, clamp };
