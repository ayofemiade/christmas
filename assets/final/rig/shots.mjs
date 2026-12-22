// shots.mjs: the final stills. Same cameras, shots and order as the approved storyboard, with the approved corrections (U26).
// The storyboard's own files are never changed: this list starts from them and says what is different.
import { SHOTS as DRAFT, HOOK, STAR } from "../../storyboard/rig/shots.mjs"; import { P } from "../../storyboard/rig/poses.mjs"; import { CHOSEN } from "../../star/rig/star.mjs";
import * as Q from "./poses.mjs";
CHOSEN.way = "final";
const copy = (s) => ({ ...s, opts: { ...s.opts }, frames: s.frames.map((f) => ({ ...f, opts: { ...f.opts }, people: f.people?.map((p) => ({ ...p })) })) });
export const SHOTS = DRAFT.map(copy);
const shot = (id) => SHOTS.find((s) => s.id === id), who = (f, n) => f.people.find((p) => p.who === n), set = (f, n, o) => Object.assign(who(f, n), o);
const LATE = [7, 25], BAG = { who: "bag", at: [5.62, 2.2], turn: 50 };

// 2.2: three moments, not two. The pastry is always in somebody's hand, and his face can be seen.
{ const s = shot("2.2"), [a, c] = s.frames, at = [12.72, 1.12, -6.6], b = copy({ frames: [a] }).frames[0]; s.frames = [a, b, c];
  for (const f of s.frames) set(f, "elian", { at: [12.95, -6.1], look: [12.2, 1.45, -6.75] });
  set(b, "clara", { at: [12.52, -7.12], face2: { smile: 0.5 } }); set(b, "elian", { pose: Q.take(at), prop: undefined, face2: { smile: 0.3, browL: 0.4, browR: 0.4 } }); who(b, "clara").pose = Q.offerUp(at); set(c, "elian", { pose: P.offer([12.78, 1.14, -6.55]) }); }
// 3.1: Mia was missing on the phone.
shot("3.1").frames[0].tallPeople = shot("3.1").frames[0].people.map((p) => (p.who === "mia" ? { ...p, at: [4.1, 2.5] } : p));
// 4.1: June stays to the right of him in both pictures, and the case is really handed over.
{ const [a, b] = shot("4.1").frames; set(a, "youngArthur", { at: [4.75, 2.0], pose: Q.carry([4.5, 0.82, 2.16], -1) }); set(a, "june", { at: [5.4, 2.55] });
  const grip = [4.64, 0.84, 2.14]; set(b, "youngArthur", { pose: Q.carry(grip, -1) }); set(b, "resident", { at: [4.02, 2.2], face: [4.9, 2.0], pose: Q.takeCase([4.58, 0.85, 2.17], 1) }); }
// 4.2: June keeps the same arm out and looks back over her shoulder.
{ const [a, b] = shot("4.2").frames; set(a, "june", { ...Q.JUNE, look: undefined, pose: Q.june(0) }); set(b, "june", { ...Q.JUNE, look: undefined, pose: Q.june(1) }); set(a, "youngArthur", { look: [-1.9, 1.5, 3.4] }); set(b, "youngArthur", { look: [-1.9, 1.6, 3.4] }); }
// 5.5: his fingers hold the wool.
set(shot("5.5").frames[1], "elian", { at: [4.14, 2.0], look: [3.2, 1.95, 2.35], pose: Q.tie([HOOK[0] - 0.05, HOOK[1] - 0.07, HOOK[2] + 0.06], HOOK, STAR) });
set(shot("5.5").frames[2], "elian", { look: [3.3, 1.5, 2.45] });
// 6: later on the clock, his bag on the snow beside him, and no halo round the star.
for (const s of SHOTS.filter((v) => v.id[0] === "6")) { s.opts.clock = LATE; for (const f of s.frames) if (f.people && who(f, "elian")) { f.people.unshift({ ...BAG }); f.glow = 0; f.edge = s.id === "6.4" && f === s.frames[0] ? 0 : 0.4; } }
set(shot("6.1").frames[0], "bag", { at: [5.2, 2.95] });
// On a phone the picture is narrower, so the bag stands just behind him instead of beside him.
for (const f of [...shot("5.4").frames, ...shot("5.5").frames, shot("6.4").frames[0]]) f.tallPeople = f.people.map((p) => (p.who === "bag" ? { ...p, at: [who(f, "elian").at[0] + 0.42, 1.75] } : p));
