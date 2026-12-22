// shots.mjs: every camera and every person in the storyboard. Positions are metres in the real town.
// x east, z south, tree at 0,0. Words about each shot are in notes.mjs.
import { P } from "./poses.mjs";
export const HOOK = [3.74, 1.955, 1.666], STAR = [3.74, 1.515, 1.666], HOOK_THEN = [-2.415, 1.91, 1.394], DOOR = [13.3, 1.4, -8.3], TREE = [0, 4, 0];
const turnTo = (p) => { const a = (126 * Math.PI) / 180, d = [p[0] - HOOK[0], p[1] - HOOK[1], p[2] - HOOK[2]]; return [HOOK_THEN[0] + d[0] * Math.cos(a) - d[2] * Math.sin(a), HOOK_THEN[1] + d[1], HOOK_THEN[2] + d[0] * Math.sin(a) + d[2] * Math.cos(a)]; };
/** The same framing of the branch, in the memory: the camera walks round the tree, nothing is mirrored. */
const then = (v) => ({ ...v, eye: turnTo(v.eye), to: turnTo(v.to) });

// cameras used more than once
const V = {
  above: { eye: [-26, 23, 4.5], to: [9, 0.5, -3.2], fov: 44 }, square: { eye: [-2.6, 1.9, 19], to: [3.9, 4.3, -2], fov: 46 }, branch: { eye: [3.15, 1.65, 5.2], to: [3.5, 1.83, 1.5], fov: 28 },
  stop: { eye: [24.6, 1.6, -5.9], to: [30.7, 1.6, -2.4], fov: 46 }, window: { eye: [16.2, 1.6, -2.1], to: [18.2, 1.75, -8.4], fov: 46 }, then: { eye: [0.2, 1.65, 12.4], to: [3.5, 2.4, 0], fov: 37 },
  match: { eye: [2.9, 1.45, 6.2], to: [4.0, 1.5, 1.5], fov: 36 }, pair: { eye: [3.4, 1.5, 6.4], to: [3.72, 1.52, 1.6], fov: 27 },
};
const T = { above: { eye: [-30, 27, 5.5], to: [7, 0.5, -2.6], fov: 50 }, square: { eye: [-1.4, 1.9, 21], to: [1.9, 5.1, 0], fov: 46 }, branch: { eye: [3.3, 1.6, 5.6], to: [3.45, 1.78, 1.5], fov: 32 }, stop: { eye: [24.6, 1.5, -4.6], to: [29.7, 1.45, -1.9], fov: 50 }, then: { eye: [1.2, 1.65, 11.4], to: [3.2, 2.5, 0], fov: 50 }, match: { eye: [2.9, 1.4, 6.8], to: [4.6, 1.45, 1.5], fov: 43 }, pair: { eye: [3.6, 1.5, 7.2], to: [3.86, 1.45, 1.6], fov: 39 } };
const gone = { bus: false };
const HANG = { elian: [4.28, 1.9], arthur: [3.02, 2.15], mia: [5.35, 2.9] };
const E = (o) => ({ who: "elian", at: HANG.elian, face: [3.3, 1.7], ...o }), A = (o) => ({ who: "arthur", at: HANG.arthur, face: [4.2, 1.75], ...o }), M = (o) => ({ who: "mia", at: HANG.mia, face: [3.7, 1.7], ...o });

export const SHOTS = [
  // ---------- 1 ----------
  { id: "1.1", view: V.above, tall: T.above, end: [0.07, 0.1, 0.86], frames: [{ mood: "dusk", opts: { bulb: 1.5, ...gone } }, { opts: { bulb: 1.7, busAt: -17 } }] },
  { id: "1.2", view: V.square, tall: T.square, opts: gone, end: [0.2, 0.28, 0.66], frames: [{}] },
  { id: "1.3", view: V.branch, tall: T.branch, opts: gone, frames: [{}] },
  { id: "1.4", view: V.stop, tall: T.stop, frames: [
    { opts: { busAt: -2.6 }, tallOpts: { busAt: -0.9 } },
    { opts: { busOpen: 1 }, people: [{ who: "samuel", at: [30.36, -1.72], y: 0.42, face: [26, -3], look: [29.3, 1.2, -2.3], pose: P.calm() }, { who: "elian", at: [29.35, -1.0], face: [26.4, -3.2], look: [28.2, 0.4, -2.2], pose: 0, res: 1.5 }] },
    { opts: { busOpen: 1 }, people: [{ who: "samuel", at: [30.36, -1.72], y: 0.42, face: [26, -3], look: [28.2, 1.6, -2], pose: P.calm() }, { who: "elian", at: [28.1, -2.05], face: [24.6, -4.4], look: [16, 2.4, -9], pose: 0, res: 1.5 }] }] },
  // ---------- 2 ----------
  { id: "2.1", view: V.window, tall: { eye: [17.0, 1.55, -0.8], to: [17.55, 1.65, -8.4], fov: 45 }, frames: [
    { people: [{ who: "elian", at: [16.5, -5.3], face: [17.3, -7.2], look: [17.6, 0.95, -7.3], res: 1.5 }, { who: "clara", at: [19.0, -8.8], face: [17.6, -7], pose: 2, look: [18.5, 0.9, -8.6] }] },
    { view: { eye: [16.5, 1.55, -3.2], to: [18.0, 1.6, -8.4], fov: 40 }, tall: { eye: [17.0, 1.55, -1.7], to: [17.5, 1.62, -8.4], fov: 45 }, people: [{ who: "elian", at: [16.5, -5.3], face: [17.3, -7.2], look: [17.6, 0.95, -7.3], res: 2 }, { who: "clara", at: [18.95, -8.5], face: [17.2, -6.0], pose: "Notices him", look: [16.5, 1.6, -5.3] }] }] },
  { id: "2.2", view: { eye: [8.9, 1.35, -3.3], to: [12.35, 1.2, -6.75], fov: 33 }, tall: { eye: [8.0, 1.4, -3.2], to: [12.0, 1.2, -6.4], fov: 46 }, opts: { door: 80 }, frames: [
    { people: [{ who: "clara", at: [12.5, -7.3], y: 0.1, face: [12.6, -5.6], look: [12.9, 1.65, -5.9], pose: P.offer([12.66, 1.12, -6.72]) }, { who: "elian", at: [12.95, -5.95], face: [12.5, -7.3], look: [12.6, 1.45, -7.2], pose: "Surprised by kindness" }, { who: "mia", at: [9.75, -5.35], face: [12.7, -6.6], look: [12.7, 1.3, -6.6], pose: P.paper(-1, { up: 1 }), res: 1.5 }] },
    { people: [{ who: "clara", at: [12.5, -7.3], y: 0.1, face: [12.6, -5.6], look: [12.9, 1.65, -5.9], pose: P.calm(), face2: { smile: 0.8 } }, { who: "elian", at: [12.95, -5.95], face: [12.5, -7.3], look: [12.6, 1.4, -7.2], pose: P.offer([12.78, 1.14, -6.4]), face2: { smile: 0.5, cheek: 0.6 } }, { who: "mia", at: [9.75, -5.35], face: [12.7, -6.6], look: [12.7, 1.3, -6.6], pose: P.paper(-1, { up: 1 }), res: 1.5 }] }] },
  { id: "2.3", view: { eye: [17.7, 1.5, -4.7], to: [8, 2.15, -5.5], fov: 37 }, tall: { eye: [18.9, 1.5, -5.0], to: [8, 2.3, -5.75], fov: 50 }, opts: { door: 80 }, frames: [
    { people: [{ who: "clara", at: [13.2, -6.8], y: 0.0, face: [10.4, -4.4], look: [11.9, 1.6, -5.2], pose: P.invite([0, 2.6, 0], [12.75, 1.32, -6.35], -1), face2: { smile: 0.6, mouth: 0.3 } }, { who: "elian", at: [12.2, -5.0], face: [9, -4.6], look: [0, 3.4, 0], pose: P.offer([11.85, 1.1, -4.95]) }, { who: "mia", at: [8.9, -4.4], face: [11.5, -5.0], look: [12.4, 1.3, -5.6], pose: P.paper(-1, { up: 1 }) }] }] },
  { id: "2.4", view: { eye: [13.0, 1.15, -5.7], to: [9.6, 1.2, -3.85], fov: 34 }, tall: { eye: [13.0, 1.15, -5.7], to: [10.2, 1.1, -4.3], fov: 38 }, frames: [
    { people: [{ who: "mia", at: [10.75, -4.75], face: [12.6, -4.4], pose: P.paper(0), look: [11.2, 0.55, -4.8], face2: { smile: 0.15, knit: 0.2 }, res: 2 }] },
    { people: [{ who: "mia", at: [10.75, -4.75], face: [11.8, -3.0], pose: P.paper(3, { up: 1 }), look: [11.2, 2.0, -2.2], face2: { smile: 0.2, browL: 0.5, browR: 0.4 }, res: 2 }] }] },
  // ---------- 3 ----------
  { id: "3.1", view: { eye: [1.5, 1.4, 8.9], to: [3.2, 1.85, 1.2], fov: 35 }, tall: { eye: [2.1, 1.45, 9.2], to: [2.8, 1.95, 1.2], fov: 42 }, opts: gone, frames: [
    { people: [{ who: "arthur", at: [2.05, 3.5], face: [0.2, 2.9], look: [1.3, 1.75, 3.0], pose: P.tend([1.55, 1.7, 3.1], [1.6, 1.52, 3.25]), face2: { smile: 0.3, squint: 0.3 } }, { who: "mia", at: [5.6, 1.4], face: [3.6, 2.2], look: [3.7, 2.2, 1.6], pose: P.paper(3, { up: 1 }) }] }] },
  { id: "3.2", view: { eye: [2.35, 1.0, 5.9], to: [3.55, 1.5, 1.6], fov: 40 }, tall: { eye: [2.5, 1.05, 7.4], to: [3.35, 1.45, 1.6], fov: 44 }, opts: gone, frames: [
    { people: [{ who: "mia", at: [4.45, 2.35], face: [3.2, 1.9], look: HOOK, pose: P.point(HOOK, [4.22, 1.22, 2.2], -1), face2: { mouth: 0.5, browL: 0.6, browR: 0.6 }, res: 2 }, { who: "arthur", at: [2.15, 2.95], face: [4.2, 2.6], look: [4.45, 1.0, 2.6], pose: P.calm({ lean: [0, 5] }), face2: { browL: 0.5, browR: 0.4 }, res: 2 }] }] },
  { id: "3.3", view: { eye: [3.95, 1.62, 4.7], to: [2.75, 1.6, 2.2], fov: 27 }, tall: { eye: [3.95, 1.62, 4.9], to: [2.5, 1.5, 2.4], fov: 32 }, opts: gone, frames: [
    { people: [{ who: "arthur", at: [2.35, 2.75], face: [4.0, 3.4], look: [4.45, 1.1, 2.9], pose: P.calm({ lean: [0, 3] }), face2: { browL: 0.7, browR: 0.55, open: 1.1, mouth: 0.1, smile: 0.05 }, res: 3 }] },
    { people: [{ who: "arthur", at: [2.35, 2.75], face: [4.0, 3.0], look: HOOK, pose: "Remembering June", res: 3 }] }] },
  { id: "3.4", view: V.then, tall: T.then, opts: gone, frames: [
    { people: [{ who: "arthur", at: [2.35, 2.75], face: [3.9, 1.6], look: HOOK, pose: P.rest() }, { who: "mia", at: [4.45, 2.35], face: [3.6, 1.7], look: HOOK, pose: P.paper(3, { up: 1 }) }] }, { blend: ["3.4a", "4.1a", 0.5] }] },
  // ---------- 4 ----------
  { id: "4.1", view: V.then, tall: T.then, mood: "memory", opts: { then: 1 }, end: [0.26, 0.28, 0.64], frames: [
    { people: [{ who: "youngArthur", at: [5.3, 1.9], face: [3.2, 2.5], look: [3.5, 1.5, 2.6], pose: P.carry([5.0, 0.68, 2.15], -1) }, { who: "june", at: [4.6, 2.5], face: [2.9, 2.5], look: [3.0, 2.6, 0], pose: "Newly arrived" }, { who: "resident", at: [2.6, 2.6], face: [4.6, 2.4], look: [4.6, 1.5, 2.5], pose: P.invite([3.4, 1.0, 2.5], [3.05, 1.05, 2.65], 1) }] },
    { view: { eye: [1.3, 1.6, 8.6], to: [3.75, 1.75, 1], fov: 34 }, tall: { eye: [2.7, 1.6, 9.8], to: [4.35, 1.9, 1], fov: 43 }, people: [{ who: "youngArthur", at: [4.95, 1.9], face: [3.4, 2.4], look: [3.5, 1.5, 2.5], pose: P.carry([4.45, 0.7, 2.25], -1) , face2: { smile: 0.5 } }, { who: "june", at: [5.55, 2.75], face: [3.2, 2.7], look: [3.4, 1.5, 2.6], pose: "Being welcomed", res: 1.5 }, { who: "resident", at: [3.2, 2.35], face: [4.5, 2.3], look: [4.9, 1.65, 2.2], pose: P.reachFor([4.35, 0.72, 2.3], 1), res: 1.5 }] }] },
  { id: "4.2", view: { eye: [-0.7, 1.5, 7.2], to: [-1.45, 1.6, 1.4], fov: 28 }, tall: { eye: [-0.5, 1.5, 7.9], to: [-1.05, 1.6, 1.4], fov: 41 }, mood: "memory", opts: { then: 1 }, frames: [
    { people: [{ who: "june", at: [-1.35, 2.35], face: [-2.2, 2.6], look: HOOK_THEN, pose: P.invite(HOOK_THEN, [-1.82, 1.6, 2.1], 1), face2: { browL: 0.4, browR: 0.4, smile: 0.6 }, res: 2 }, { who: "youngArthur", at: [0.15, 3.25], face: [-1.6, 2.5], look: [-1.35, 1.5, 2.35], pose: P.calm(), face2: { smile: 0.4 }, res: 2 }] },
    { people: [{ who: "june", at: [-1.35, 2.35], face: [-0.2, 3.6], look: [-0.1, 1.65, 2.6], pose: P.invite(HOOK_THEN, [-1.82, 1.55, 2.1], -1), face2: { browL: 0.4, browR: 0.4, smile: 0.7, mouth: 0.3 }, res: 2 }, { who: "youngArthur", at: [0.15, 3.25], face: [-1.6, 2.5], look: HOOK_THEN, pose: P.calm(), face2: { smile: 0.4 }, res: 2 }] }] },
  { id: "4.3", view: then(V.match), tall: then(T.match), mood: "memory", opts: { then: 1 }, frames: [{}, { blend: ["4.3a", "5.1a", 0.5] }] },
  // ---------- 5 ----------
  { id: "5.1", view: V.match, tall: T.match, opts: gone, frames: [
    { people: [{ who: "mia", at: [3.55, 3.0], face: [3.9, 5.2], pose: P.paper(4), look: [3.7, 0.5, 3.6], res: 2 }] },
    { people: [{ who: "mia", at: [3.55, 3.0], face: [5.2, 3.4], pose: P.paper(5, { up: 1 }), look: [6.6, 1.6, 0.6], face2: { browL: 0.6, browR: 0.5, smile: 0.35 }, res: 2 }, { who: "elian", at: [6.3, 0.2], face: [3.9, 1.8], look: [1.4, 4.4, 0.4], pose: 0 }] }] },
  { id: "5.2", view: { eye: [4.55, 1.15, 6.3], to: [4.95, 1.18, 2.2], fov: 32 }, tall: { eye: [4.6, 1.15, 6.6], to: [4.9, 1.14, 2.2], fov: 37 }, opts: gone, frames: [
    { people: [{ who: "elian", at: [5.45, 2.55], face: [4.4, 2.6], look: [4.95, 1.0, 2.6], pose: P.receive([5.0, 1.0, 2.6], 9), face2: { browL: 0.6, browR: 0.6, open: 1.05, smile: 0.25 }, res: 2 }, { who: "mia", at: [4.5, 2.6], face: [5.5, 2.6], look: [5.35, 1.6, 2.55], pose: P.give([4.94, 1.0, 2.6]), face2: { browL: 0.55, browR: 0.55, smile: 0.55, cheek: 0.9 }, res: 2 }, { who: "bag", at: [5.75, 2.3], turn: 50 }] }] },
  { id: "5.3", insert: "words", frames: [{}] },
  { id: "5.4", view: V.pair, tall: T.pair, opts: gone, frames: [
    { people: [{ who: "bag", at: [5.5, 2.2], turn: 50 }, A({ look: [4.6, 1.5, 2.1], pose: P.calm({ lean: [0, 2] }), res: 2, face2: { smile: 0.3 } }), E({ at: [4.75, 2.1], look: HOOK, pose: P.give([4.4, 1.12, 2.2], { lean: 1, w: 5 }), opts: { bag: false }, face2: { browL: 0.5, browR: 0.5, smile: 0.15 }, res: 2 })] },
    { people: [{ who: "bag", at: [5.5, 2.2], turn: 50 }, A({ look: [4.6, 1.5, 2.1], pose: P.invite(HOOK, [3.5, 1.5, 2.0], 1), edit: (c, p) => ({ head: { ...p.head, pitch: 12 } }), res: 2, face2: { smile: 0.65, squint: 0.35, open: 0.8 } }), E({ at: [4.75, 2.1], look: [3.02, 1.62, 2.15], pose: P.give([4.4, 1.12, 2.2], { lean: 1, w: 5 }), opts: { bag: false }, face2: { browL: 0.6, browR: 0.6, smile: 0.35 }, res: 2 })] }] },
  { id: "5.5", view: V.pair, tall: T.pair, opts: gone, frames: [
    { people: [{ who: "bag", at: [5.5, 2.2], turn: 50 }, A({ look: HOOK, pose: P.steady([3.42, 1.9, 1.55]), res: 2, face2: { smile: 0.5 } }), E({ at: [4.45, 2.0], look: HOOK, pose: P.hang([3.95, 1.82, 1.75], [3.95, 1.4, 1.75]), res: 2, face2: { smile: 0.25, open: 1 } })] },
    { people: [{ who: "bag", at: [5.5, 2.2], turn: 50 }, A({ look: HOOK, pose: P.steady([3.42, 1.9, 1.55]), res: 2, face2: { smile: 0.55 } }), E({ look: HOOK, pose: P.hang(HOOK, STAR, { off: 1 }), res: 2, face2: { smile: 0.35, open: 0.95 } })] },
    { opts: { star: 1 }, people: [{ who: "bag", at: [5.5, 2.2], turn: 50 }, A({ look: STAR, pose: P.calm(), res: 2, face2: { smile: 0.55 } }), E({ at: [4.5, 2.0], look: STAR, pose: P.hang([3.98, 1.72, 1.8], [4.1, 1.3, 1.9], { show: 0, under: 0 }), res: 2, face2: { smile: 0.6, open: 0.9, cheek: 0.6 } })] }] },
  { id: "5.6", view: V.branch, tall: T.branch, opts: { star: 1, ...gone }, frames: [{}] },
  // ---------- 6 ----------
  { id: "6.1", view: { eye: [13.9, 1.62, -8.6], to: [2.2, 2.9, 1.4], fov: 46 }, tall: { eye: [14.0, 1.6, -8.5], to: [3.0, 2.8, 1.2], fov: 46 }, mood: "late", opts: { star: 1, door: 80 }, over: { power: { lamp: 0.8, window: 0.8, tree: 1.15, bakery: 0.45 } }, frames: [
    { big: 1.4, glow: 1.6, people: [{ who: "clara", at: [12.75, -6.5], face: [3.5, 2], look: [3.7, 1.5, 1.7], pose: P.calm(), face2: { smile: 0.6 }, res: 1.5 }, A({ at: [3.0, 2.95], look: STAR, pose: P.calm() }), E({ at: [4.75, 2.2], look: STAR, pose: P.calm({ opts: { bag: false } }) }), M({ at: [3.3, 3.2], look: STAR, pose: P.rest() })] }] },
  { id: "6.2", view: { eye: [25.4, 1.5, -5.2], to: [30.6, 1.55, -3.0], fov: 42 }, tall: { eye: [25.8, 1.5, -5.0], to: [30.4, 1.5, -2.9], fov: 46 }, mood: "late", frames: [{ people: [{ who: "samuel", at: [29.4, -3.0], face: [24, -5], look: [10, 3, -3], pose: P.calm(), face2: { smile: 0.5, squint: 0.3 }, res: 1.5 }] }] },
  { id: "6.3", view: { eye: [5.15, 1.62, 4.3], to: [3.15, 1.62, 1.85], fov: 30 }, tall: { eye: [5.15, 1.62, 5.0], to: [3.0, 1.55, 1.85], fov: 41 }, mood: "late", opts: { star: 1, ...gone }, frames: [{ people: [A({ at: [2.85, 2.6], face: [4.1, 2.2], look: STAR, pose: "Quiet, at the star", res: 3 })] }] },
  { id: "6.4", mood: "late", opts: { star: 1 }, frames: [
    { view: { eye: [2.6, 1.6, 7.6], to: [3.75, 1.65, 1.6], fov: 34 }, tall: { eye: [2.9, 1.6, 8.4], to: [3.75, 1.55, 1.6], fov: 36 }, people: [A({ at: [2.6, 2.5], look: STAR, pose: P.calm(), res: 1.5 }), E({ at: [4.9, 2.1], look: STAR, pose: P.calm({ opts: { bag: false } }), res: 1.5, face2: { smile: 0.6 } }), M({ at: [3.1, 3.1], look: STAR, pose: P.rest(), res: 1.5 })] },
    { view: { eye: [3.3, 2.9, 12.4], to: [3.65, 2.7, 0], fov: 39 }, tall: { eye: [3.5, 3.0, 13.2], to: [3.6, 2.8, 0], fov: 43 }, big: 1.3, glow: 2, opts: { bulb: 1.2 }, people: [A({ at: [2.6, 2.5], look: STAR, pose: P.calm() }), E({ at: [4.9, 2.1], look: STAR, pose: P.calm({ opts: { bag: false } }) }), M({ at: [3.1, 3.1], look: STAR, pose: P.rest() }), { who: "clara", at: [12.7, -7.0], face: [3.5, 2], look: STAR, pose: P.calm() }] },
    { view: { eye: [4.2, 5.2, 19], to: [3.6, 5.0, 0], fov: 42 }, tall: { eye: [4.2, 5.4, 20], to: [3.5, 5.3, 0], fov: 48 }, big: 2.2, glow: 2.6, opts: { bulb: 1.4 }, people: [A({ at: [2.6, 2.5], look: STAR, pose: P.calm() }), E({ at: [4.9, 2.1], look: STAR, pose: P.calm({ opts: { bag: false } }) }), M({ at: [3.1, 3.1], look: STAR, pose: P.rest() }), { who: "clara", at: [12.7, -7.0], face: [3.5, 2], look: STAR, pose: P.calm() }] }] },  { id: "6.5", mood: "late", opts: { star: 1 }, frames: [{ copy: "6.4c" }] },
];
/** Not in the story. An ending the owner considered and did not choose: see assets/star/endings. */
export const OPTION_CLOSE = { view: { eye: [4.45, 1.35, 3.75], to: [2.6, 1.95, -0.6], fov: 40 }, mood: "late", opts: { star: 1, bulb: 1.2 } };
