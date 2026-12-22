// moves.mjs: who moves, when, and how. The times follow SHOT_ANIMATION_BREAKDOWN.md.
// A move starts from a resting picture (`from`) and ends exactly on the approved still (`to`).
// `parts` is made of drawings: [second, (person, i) => how far each part of that person has gone].
import { SHOTS } from "../../final/rig/shots.mjs"; import { HOOK, STAR } from "../../storyboard/rig/shots.mjs"; import { P } from "../../storyboard/rig/poses.mjs"; import * as Q from "../../final/rig/poses.mjs"; import { person, held, between, mix } from "./tween.mjs";
const L = "abcdef", clamp01 = (v) => Math.max(0, Math.min(1, v));
export const shotOf = (id) => SHOTS.find((s) => s.id === id.slice(0, 3));
/** The phone picture, 0.78 wide for its height, is the middle of a taller one (0.46) that fills the screen. Same camera, more sky and snow. */
export const TALL = { aspect: 0.78, tall: 0.78 / 0.46, above: 0.17 };
const fill = (view) => (view && process.env.TALL ? { ...view, lens: TALL, ink: (view.ink ?? 1) / TALL.tall } : view);
/** One still as the painter needs it: camera, town, people. */
export function frame(id, tall) {
  const s = shotOf(id), f = s.frames[L.indexOf(id[3])];
  return { view: tall ? fill(f.tall ?? s.tall) : (f.view ?? s.view), mood: f.mood ?? s.mood ?? "eve", over: s.over, opts: { ...s.opts, ...f.opts, ...(tall && f.tallOpts) }, people: ((tall && f.tallPeople) || f.people || s.people || []), f };
}
const out = (t) => 1 - (1 - clamp01(t)) ** 2, inOut = (t) => { t = clamp01(t); return t * t * (3 - 2 * t); };
/** goes from 0 to 1 between drawings a and b, arriving softly */
const go = (i, a, b) => out((i - a) / (b - a)), both = (i, a, b) => inOut((i - a) / (b - a));
const many = (n, from, step = 1 / 12) => Array.from({ length: n }, (_, i) => +(from + i * step).toFixed(3));
/** One walking step after another. cm = how far the body has come, stride = half a step, end = 0..1 how far it has come to rest. */
const walk = (cm, stride, end, { x = 9, lift = 8 } = {}) => { const a = (cm / (4 * stride)) * 2 * Math.PI, k = 1 - end, leg = (s, p) => ({ at: [s * x, 0, stride * Math.cos(p) * k], lift: Math.max(0, -Math.sin(p)) * lift * k, out: 10 }); return { legL: leg(1, a), legR: leg(-1, a + Math.PI), end }; };
const change = (list, who, o) => list.map((p) => (p.who === who ? { ...p, ...o } : p));

/** Resting pictures that did not exist as stills: the moment before somebody moves. */
export const STARTS = {
  "2.1s": { like: "2.1b", people: (l) => change(l, "clara", { pose: 2, look: [18.4, 0.85, -7.9] }) },
  "2.4s": { like: "2.4b", people: (l) => change(l, "mia", { pose: P.paper(3), look: [11.3, 0.55, -4.1], face2: { smile: 0.15, knit: 0.2 } }) },
  "3.1s": { like: "3.1a", people: (l, tall) => change(l, "mia", { at: tall ? [4.95, 2.1] : [6.55, 1.0] }) },
  "3.2s": { like: "3.2a", people: (l) => change(l, "arthur", { look: [3.6, 1.9, 1.2], pose: P.calm({ lean: [0, 0] }), face2: { browL: 0.1, browR: 0.1 } }) },
  "4.1s": { like: "4.1b", people: (l) => change(change(l, "resident", { pose: Q.takeCase([4.3, 1.0, 2.24], 1) }), "june", { face2: { smile: 0.02, browL: 0.35, browR: 0.35 } }) },
  "5.2s": { like: "5.2a", people: (l) => change(l, "elian", { pose: P.receive([5.14, 0.9, 2.6], 4), face2: { browL: 0.5, browR: 0.5, open: 1.1, smile: 0.05 } }) },
  "5.4s": { like: "5.4a", people: (l) => change(l, "elian", { look: [4.4, 1.12, 2.25] }) },
};
const made = {}; // the same picture is always the same object, so people who stand still are drawn once
export const still = (id, tall) => (made[id + !!tall] ??= make(id, tall));
function make(id, tall) { const s = STARTS[id]; if (!s) return frame(id, tall); const f = frame(s.like, tall); return { ...f, people: s.people(f.people, tall) }; }

const HELD = {}; // a person who stays exactly as in the first picture
export const MOVES = {
  // He comes clear of the bus. Then Samuel's small nod.
  "1.4c": { from: "1.4b", parts: [
    { at: many(16, 0.1, 0.1), draw: (w, i) => { if (w === "samuel") return { head: go(i, 4, 12), eyes: i > 3 ? 1 : 0, body: 0 }; const t = clamp01(i / 15), k = 0.3 * t + 0.7 * inOut(t); return { feet: k, turn: go(i, 0, 8), body: go(i, 0, 8), head: go(i, 8, 15), eyes: i > 9 ? 1 : 0, face: go(i, 6, 12), legs: walk(k * 163, 20, clamp01((i - 12) / 3)) }; } },
    { at: many(6, 2.0, 0.085), draw: (w, i) => (w === "samuel" ? { body: 1, nod: [2, 5, 7, 5, 2.5, 0.8][i] } : { body: 1 }) }] },
  // Her eyes lift, her head follows, then her hand.
  "2.1b": { from: "2.1s", parts: [{ at: many(9, 0.7, 0.085), draw: (w, i) => (w === "clara" ? { eyes: 1, head: go(i, 0, 6), face: go(i, 1, 6), body: go(i, 3, 9), prop: i > 3 ? 1 : 0, opts: 1 } : HELD) }] },
  // The pastry goes from hands to hands.
  "2.2b": { from: "2.2a", parts: [{ at: many(7, 0.1), draw: (w, i) => ({ body: both(i, -1, 7), prop: 0 }) }] },
  "2.2c": { from: "2.2b", parts: [{ at: many(9, 0.2), draw: (w, i) => (w === "clara" ? { body: both(i, 1, 9), prop: 1, face: go(i, 0, 6) } : w === "elian" ? { body: both(i, 0, 6), prop: 1, face: go(i, 3, 9) } : HELD) }] },
  // The fold is made. She looks up at the tree.
  "2.4b": { from: "2.4s", parts: [{ at: many(8, 0.55, 0.085), draw: (w, i) => ({ eyes: i > 0 ? 1 : 0, head: go(i, 0, 8), face: go(i, 2, 8), body: both(i, 0, 8) }) }] },
  // Mia comes up to the tree.
  "3.1a": { from: "3.1s", parts: [{ at: many(13, 0.1, 0.1), draw: (w, i, tall) => { if (w !== "mia") return HELD; const t = clamp01((i + 1) / 13), k = 0.35 * t + 0.65 * out(t); return { feet: k, body: 0, legs: walk(k * (tall ? 94 : 103), 13, clamp01((i - 10) / 3), { x: 7, lift: 6 }) }; } }] },
  // Arthur bends towards her, ready for an easy question.
  "3.2a": { from: "3.2s", parts: [{ at: many(9, 0.5, 0.09), draw: (w, i) => (w === "arthur" ? { eyes: i > 0 ? 1 : 0, head: go(i, 0, 7), body: both(i, 1, 9), face: go(i, 2, 8) } : HELD) }] },
  // He remembers. First the eyes, then the head, then one hand.
  "3.3b": { from: "3.3a", parts: [{ at: many(11, 0.05, 0.095), draw: (w, i) => ({ eyes: go(i, 0, 2), head: go(i, 1, 8), face: go(i, 2, 9), body: both(i, 3, 11) }) }] },
  // The case changes hands, and June sees that they are welcome.
  "4.1b": { from: "4.1s", parts: [{ at: many(9, 1.0, 0.095), draw: (w, i) => (w === "resident" ? { body: both(i, -1, 6) } : w === "june" ? { body: go(i, 3, 9) } : HELD) }] },
  // June turns to him.
  "4.2b": { from: "4.2a", parts: [{ at: many(9, 0.05, 0.085), draw: (w, i) => (w === "june" ? { eyes: go(i, 0, 3), head: both(i, 0, 8), face: go(i, 3, 9), body: both(i, 0, 8) } : { body: both(i, 4, 9) }) }] },
  // The star is whole. Somebody is coming.
  "5.1b": { from: "5.1a", parts: [{ at: many(16, 0.3, 0.1), draw: (w, i) => { if (w === "mia") return { prop: i > 1 ? 1 : 0, eyes: i > 9 ? 1 : 0, head: go(i, 9, 15), turn: both(i, 9, 16), body: both(i, 9, 16), face: go(i, 11, 16) }; const t = clamp01((i + 1) / 13), k = 0.35 * t + 0.65 * out(t); return { feet: k, body: 1, legs: walk(k * 150, 20, clamp01((i - 10) / 3)) }; } }], enter: { elian: [7.65, -0.5] } },
  // His hands arrive under the star. Four hands.
  "5.2a": { from: "5.2s", parts: [{ at: many(7, 0.5, 0.095), draw: (w, i) => (w === "elian" ? { body: both(i, -1, 7), face: go(i, 2, 7) } : HELD) }] },
  // A look at the branch. A look at Arthur. The nod.
  "5.4b": { from: "5.4s", parts: [
    { at: many(6, 0.5, 0.09), via: "5.4a", draw: (w, i) => (w === "elian" ? { eyes: 1, head: go(i, 0, 6), body: go(i, 0, 6) } : HELD) },
    { at: many(6, 1.5, 0.09), from: "5.4a", draw: (w, i) => (w === "elian" ? { eyes: 1, head: go(i, 0, 6), body: go(i, 0, 6) } : HELD) },
    { at: many(11, 2.35, 0.085), from: "5.4a", draw: (w, i) => (w === "elian" ? { body: 1 } : { head: both(i, 0, 4), nod: [2, 5, 8, 7, 4, 0, -2, -1.5, -1, -0.5, 0][i], face: go(i, 0, 6), body: both(i, 2, 10), eyes: 1 }) }] },
  // He comes to the branch, and Arthur holds it still for him.
  "5.5a": { from: "5.4b", parts: [{ at: many(13, 0.1, 0.1), draw: (w, i) => (w === "arthur" ? { body: both(i, 3, 13), head: both(i, 1, 9), eyes: i > 2 ? 1 : 0, face: go(i, 2, 10) } : i < 5 ? { first: both(i, -1, 5) } : { lift: both(i, 4, 12) }) }] },
  // The star is raised and the wool goes over the branch.
  "5.5b": { from: "5.5a", parts: [{ at: many(13, 0.3, 0.1), draw: (w, i) => (w === "arthur" ? { body: go(i, 0, 5) } : { tie: both(i, -1, 13) }) }] },
  // He lets go: the near hand first, then the wool. Then Arthur's hand leaves the branch.
  "5.5c": { from: "5.5b", star: 0.35, parts: [{ at: many(13, 0.35, 0.095), draw: (w, i) => (w === "arthur" ? { body: both(i, 3, 13), head: both(i, 2, 9), face: go(i, 3, 10), eyes: i > 2 ? 1 : 0 } : { prop: 1, opts: 1, armL: both(i, -1, 6), armR: both(i, 2, 10), feet: both(i, 4, 13), body: both(i, 3, 12), head: both(i, 2, 10), face: go(i, 4, 12), eyes: 1 }) }] },
};
/** Elian from 5.5a to 5.5b: hand, wool and star travel together, so it is one pose at every instant. */
function tying(a, b, t) {
  const up = [0, 0.05 * Math.sin(Math.PI * t), 0], plus = (p) => p.map((v, i) => v + up[i]), hand = plus(mix([3.95, 1.82, 1.75], [HOOK[0] - 0.05, HOOK[1] - 0.07, HOOK[2] + 0.06], t)), hook = plus(mix([3.95, 1.825, 1.75], HOOK, t)), star = plus(mix([3.95, 1.4, 1.75], STAR, t));
  return { ...b, at: mix(a.at, b.at, t), look: mix(HOOK, b.look, t), pose: Q.tie(hand, hook, star), face2: mix(a.face2, b.face2, t) };
}
/** Elian from 5.4b to 5.5a. One hand finds the wool, then hand, wool and star go to the branch together. */
function lifting(a, b, t) {
  const hand = mix([4.33, 1.41, 2.12], [3.95, 1.82, 1.75], t), star = mix([4.36, 1.08, 2.18], [3.95, 1.4, 1.75], t), hook = [hand[0], hand[1] + 0.005, hand[2]];
  return { ...b, at: mix(a.at, b.at, t), look: mix(star, HOOK, Math.min(1, t * 1.6)), pose: Q.tie(hand, hook, star), face2: mix(a.face2, b.face2, t) };
}
/** The people of one drawing, ready for the painter. */
export function drawing(id, part, i, tall) {
  const m = MOVES[id], p = m.parts[part], A = still(p.from ?? m.from, tall), B = still(p.via ?? id, tall), list = [];
  for (const b of B.people) {
    let a = A.people.find((q) => q.who === b.who); if (b.who === "bag") { list.push(held(B.view, b)); continue; }
    if (!a) { if (m.enter?.[b.who]) a = { ...b, at: m.enter[b.who] }; else continue; }
    const t = p.draw(b.who, i, tall);
    if (t === HELD) list.push(held(B.view, a)); else if (t.first !== undefined) list.push(between(B.view, a, lifting(a, b, 0), { body: t.first })); else if (t.lift !== undefined) list.push(person(B.view, lifting(a, b, t.lift))); else if (t.tie !== undefined) list.push(person(B.view, tying(a, b, t.tie))); else list.push(between(B.view, a, b, t));
  }
  return { ...B, people: list };
}

/** Eyes that close for a moment, only while the story rests. */
export const BLINKS = { "2.2c": "elian", "2.4b": "mia", "3.2a": "arthur", "4.2b": "june", "5.2a": "mia", "5.4b": "elian", "6.2a": "samuel", "6.3a": "arthur" };
export const blinking = (id, open, tall) => { const s = still(id, tall); return { ...s, people: s.people.map((q) => (q.who === BLINKS[id] ? between(s.view, q, q, { body: 0, open }) : held(s.view, q))) }; };
