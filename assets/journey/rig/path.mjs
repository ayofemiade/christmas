// path.mjs: the way through the town, from each approved picture to the next.
// A travel starts exactly on one station and ends exactly on another. In between, the camera goes where a
// person (or, at the beginning and the end, a bird) could really go. Metres; x east, z south, the tree at 0,0.
import { still, TALL } from "../../motion/rig/moves.mjs"; import { between, mix } from "../../motion/rig/tween.mjs"; import { person, place, RESIDENT } from "../../storyboard/rig/staging.mjs"; import { CAST } from "../../characters/rig/poses.mjs";
import { MOODS } from "../../environments/rig/moods.mjs"; import { P } from "../../storyboard/rig/poses.mjs";
const clamp = (v) => Math.max(0, Math.min(1, v)), part = (u, a, b) => clamp((u - a) / (b - a)), soft = (t) => t * t * (3 - 2 * t), sub = (a, b) => a.map((v, i) => v - b[i]), len = (v) => Math.hypot(...v);
const who = (q, n) => q.people.find((p) => p.who === n);

// ---------- the camera ----------
/** A smooth line through all points. */
function spline(pts, t) { const n = pts.length - 1, x = Math.min(n - 1e-6, Math.max(0, t * n)), i = Math.floor(x), f = x - i, p = (k) => pts[Math.max(0, Math.min(n, k))], [a, b, c, d] = [p(i - 1), p(i), p(i + 1), p(i + 2)]; return b.map((_, k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * f + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * f * f + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * f ** 3)); }
/** views along the way, evenly spaced by how much the picture changes, not by distance alone */
function route(stops, n) {
  const at = (t) => { const v = spline(stops.map((s) => [...s.eye, ...s.to, s.fov]), t); return { eye: v.slice(0, 3), to: v.slice(3, 6), fov: v[6] }; }, dir = (v) => { const d = sub(v.to, v.eye), l = len(d); return d.map((k) => k / l); };
  const N = 600, sum = [0]; let a = at(0); for (let i = 1; i <= N; i++) { const b = at(i / N), far = Math.min(9, len(sub(b.to, b.eye))); sum.push(sum[i - 1] + len(sub(b.eye, a.eye)) / far + 1.5 * len(sub(dir(b), dir(a))) + Math.abs(b.fov - a.fov) / 60); a = b; }
  return Array.from({ length: n }, (_, k) => { const want = (k / (n - 1)) * sum[N]; let i = sum.findIndex((s) => s >= want); if (i < 1) return at(i < 0 ? 1 : 0); const f = (want - sum[i - 1]) / (sum[i] - sum[i - 1] || 1); return at((i - 1 + f) / N); });
}

// ---------- people on the way ----------
const walk = (cm, stride, end, { x = 9, lift = 7 } = {}) => { const a = (cm / (4 * stride)) * 2 * Math.PI, k = 1 - end, leg = (s, p) => ({ at: [s * x, 0, stride * Math.cos(p) * k], lift: Math.max(0, -Math.sin(p)) * lift * k, out: 10 }); return { legL: leg(1, a), legR: leg(-1, a + Math.PI), end }; };
/** A pose that was made for one place in the town, taken along: the arms keep their shape while the person walks. */
const frozen = new WeakMap();
function taken(view, q) { if (typeof q.pose !== "function") return q; let f = frozen.get(q); if (!f) { const c = place(near(view, q.at), q, (CAST[q.who] ?? RESIDENT).C), s = q.pose(c); frozen.set(q, (f = { ...q, pose: () => s, ...((q.prop ?? s.prop) && { prop: (p) => (q.prop ?? s.prop)(p, c) }) })); } return f; }
/** Somebody goes from where `a` stands, through some points, to where `b` stands, and takes b's pose on arriving. */
function go(view, a, b, t, { via = [], stride = 19, small, back, late = 0.45 } = {}) {
  if (t <= 0) return stand(view, a); if (t >= 1) return stand(view, b); const pts = [a.at, ...via, b.at], k = 0.15 * t + 0.85 * (t < 0.5 ? t * (1 - 0.0) : t), at = spline(pts, k), next = spline(pts, Math.min(1, k + 0.03)), d = sub(next, at), L = pts.slice(1).reduce((s, p, i) => s + len(sub(p, pts[i])), 0) * 100;
  const turned = soft(back ? part(t, 0, 0.4) : part(t, late, 1)), turn = part(t, 0.8, 1), ahead = len(d) > 1e-4 ? [at[0] + d[0] * 60, at[1] + d[1] * 60] : b.face, start = part(t, 0, 0.12), face = back ? a.face : t > 0.8 ? mix(ahead, b.face ?? ahead, soft(turn)) : mix(a.face ?? ahead, ahead, soft(start)), q = { ...taken(view, a), at, face, look: undefined }, r = { ...taken(view, b), at, face, look: t > 0.8 ? b.look : undefined };
  return between(near(view, at), q, r, { body: turned, prop: turned > 0.8 ? 1 : 0, feet: 0, turn: 0, legs: walk(k * L, small ? 13 : stride, Math.max(1 - part(t, 0, 0.08), part(t, 0.94, 1)), small ? { x: 7, lift: 5 } : {}) });
}
/** A standing person is drawn again only when the camera has really moved round them. */
const step = (d) => Math.max(1.5, Math.min(6, d * 0.7));
function near(view, at) { const d = sub([view.eye[0], view.eye[2]], at), l = len(d), s = step(l) * Math.PI / 180, a = Math.round(Math.atan2(d[1], d[0]) / s) * s, r = Math.round(l * 2) / 2; return { ...view, eye: [at[0] + Math.cos(a) * r, +view.eye[1].toFixed(1), at[1] + Math.sin(a) * r] }; }
const drawn = new Map(), ids = new WeakMap(); let count = 0;
export const stand = (view, q, exact) => { if (!ids.has(q)) ids.set(q, ++count); const v = exact ? view : near(view, q.at), k = ids.get(q) + v.eye.map((e) => e.toFixed(2)).join(); if (!drawn.has(k)) drawn.set(k, person(v, { ...q, res: 1 })); return { ...drawn.get(k), at: q.at, y: q.y }; };
/** Changes pose without going anywhere. */
const ease = (view, a, b, t) => (t <= 0 ? stand(view, a) : t >= 1 ? stand(view, b) : between(near(view, mix(a.at, b.at, t)), a, b, { body: soft(t) }));
const memo = {}; const keep = (k, f) => (memo[k] ??= f());

// ---------- the journeys ----------
// via: the points between, as [eye, to, fov]. people(view, u, tall): who is there. opts, over: the town and its light.
const EVE = MOODS.eve, LATE = MOODS.late, light = (t) => { const o = mix(EVE, LATE, soft(t)); return { ...o, moonDir: LATE.moonDir, power: { lamp: mix(1, 0.8, t), window: mix(1, 0.8, t), tree: mix(1, 1.15, t), bakery: mix(1, 0.45, t) } }; };
const gone = { bus: false }, v = (eye, to, fov = 46) => ({ eye, to, fov });
const FAR = JSON.parse(process.env.FAR ?? "null") ?? { via: [v([5, 13, 33], [3.8, 5, -2], 42)], end: v([6, 28, 55], [6, 6.5, -8], 41) };
export const TRAVELS = {
  // Over the roofs and down into the square.
  "1.1-1.2": { n: 34, via: [v([-19, 17, 13], [4, 1, -2], 45), v([-9.5, 10, 20], [2.6, 2.6, -1], 46)], opts: (u) => (u > 0.45 ? gone : { bulb: 1.7, busAt: -17 }) },
  // Down to the one branch.
  "1.2-1.3": { n: 22, via: [v([0.9, 1.8, 11.4], [3.8, 2.7, 0.2], 38)], opts: () => gone },
  // Round, up Bakery Lane, past the warm window. The last bus comes in at the far end.
  "1.3-1.4a": { n: 44, via: [v([5.6, 1.9, 5.2], [6.4, 1.9, 0.4], 38), v([9.2, 1.95, 1.4], [13.5, 1.9, -3.4], 46), v([13.2, 1.8, -2.7], [21, 1.8, -4.4], 47), v([19.4, 1.7, -4.6], [29, 1.65, -3.6], 47)], opts: (u, tall) => ({ busAt: +mix(-19, tall ? -0.9 : -2.6, 1 - (1 - part(u, 0.42, 1)) ** 1.8).toFixed(2) }) },
  // It stops, the door folds, and he steps down.
  "1.4a-1.4b": { n: 18, opts: (u, tall) => (u < 0.4 ? { busAt: +mix(tall ? -0.9 : -2.6, 0, 1 - (1 - part(u, 0, 0.36)) ** 2).toFixed(2) } : { busOpen: 1 }), people(view, u, tall) {
    if (u < 0.4) return []; const s = still("1.4b", tall), e = who(s, "elian"), m = who(s, "samuel"), t = part(u, 0.5, 0.92), from = keep("down" + tall, () => ({ ...e, at: [30.36, -1.72], look: [28, 0.6, -2] })), p = t <= 0 ? stand(view, from) : t >= 1 ? stand(view, e, 1) : between(view, from, e, { body: 1, feet: t, legs: walk(t * 124, 15, part(t, 0.85, 1), { lift: 6 }) });
    const back = keep("in" + tall, () => ({ ...m, at: [31.3, -1.95], look: undefined })), k = part(u, 0.7, 0.97); return [{ ...p, y: 0.42 * (1 - soft(part(t, 0.12, 0.6))) }, ...(k > 0 ? [{ ...(k >= 1 ? stand(view, m, 1) : go(view, back, m, k, { small: 1 })), y: 0.42 }] : [])]; } },
  // The camera goes ahead of him down the lane and finds the window he will stop at.
  "1.4c-2.1a": { n: 34, via: [v([21.6, 1.6, -4.2], [28, 1.65, -6.6], 47), v([18.2, 1.6, -2.6], [21.4, 1.7, -8.2], 47)], opts: () => ({ busOpen: 1 }), people(view, u, tall) {
    const a = still("1.4c", tall), b = still("2.1a", tall), e = who(a, "elian"), w = who(b, "elian"), out = [stand(view, who(a, "samuel")), stand(view, who(b, "clara"))];
    if (u < 0.34) out.push(go(view, e, keep("lane" + tall, () => ({ ...e, look: undefined, at: [24.6, -2.0] })), u * 2)); else if (u > 0.5) out.push(go(view, keep("come" + tall, () => ({ ...w, pose: 0, look: undefined, at: [19.7, -4.6], face: [16, -5.4] })), w, part(u, 0.55, 0.98))); return out; } },
  "2.1a-2.1b": { n: 12, opts: () => ({}), people: (view, u, tall) => [stand(view, who(still("2.1a", tall), "elian")), ease(view, who(still("2.1a", tall), "clara"), who(still("2.1s", tall), "clara"), u)] },
  // Along the shop front to the door. She has gone round to open it.
  "2.1b-2.2a": { n: 34, via: [v([14.6, 1.5, -2.5], [15.6, 1.5, -8.2], 41), v([11.3, 1.4, -2.5], [13.4, 1.3, -7.8], 37)], opts: (u) => ({ door: Math.round(80 * soft(part(u, 0.35, 0.65))) }), people(view, u, tall) {
    const a = still("2.1b", tall), b = still("2.2a", tall); return [go(view, keep("busy" + tall, () => ({ ...who(a, "clara"), y: 0.06 })), who(b, "clara"), part(u, 0.03, 0.92), { via: [[15.6, -9.2], [13.75, -8.8]] }), go(view, who(a, "elian"), who(b, "elian"), part(u, 0.2, 0.88), { via: [[14.6, -5.5]] }), stand(view, who(b, "mia"))]; } },
  // Round the two of them, until the tree stands behind them.
  "2.2c-2.3a": { n: 32, via: [v([10.6, 1.4, -2.2], [12.6, 1.25, -6.4], 36), v([13.6, 1.45, -2.0], [12.3, 1.35, -6.0], 38), v([16.6, 1.5, -2.9], [11, 1.6, -5.8], 38)], opts: () => ({ door: 80 }), people(view, u, tall) {
    const a = still("2.2c", tall), b = still("2.3a", tall), t = part(u, 0.35, 0.95); return ["clara", "elian", "mia"].map((n) => (t <= 0 ? stand(view, who(a, n)) : go(view, who(a, n), who(b, n), t, { small: 1 }))); } },
  // He goes on towards the square. We stay with the girl and her piece of paper.
  "2.3a-2.4a": { n: 24, via: [v([16.2, 1.35, -5.9], [9.2, 1.5, -4.8], 36)], opts: (u) => ({ door: Math.round(80 * (1 - soft(part(u, 0.2, 0.7)))) }), people(view, u, tall) {
    const a = still("2.3a", tall), b = still("2.4a", tall), e = who(a, "elian"), off = keep("off" + tall, () => ({ ...e, pose: 0, look: undefined, at: [6.6, -8.2], face: [2, -9] })), c = who(a, "clara"), home = keep("home" + tall, () => ({ ...c, at: [14.6, -9.6], face: [17, -9], pose: P.calm(), look: undefined }));
    return [...(u < 0.75 ? [go(view, c, home, part(u, 0, 0.75), { via: [[13.6, -8.4]] })] : []), go(view, e, off, part(u, 0, 1), { via: [[10.9, -6.4]] }), go(view, who(a, "mia"), who(b, "mia"), part(u, 0.1, 0.8), { small: 1 })]; } },
  // She goes to look at the tree, and we go with her, round to the side where the branch is.
  "2.4b-3.1a": { n: 42, via: [v([11.2, 1.6, -3.0], [6.4, 1.6, -1.6], 38), v([8.9, 2.2, 1.2], [4.6, 1.8, 1.2], 40), v([6.2, 2.1, 6.2], [3.6, 1.8, 1.4], 38)], opts: (u) => (u > 0.2 ? gone : {}), people(view, u, tall) {
    const b = still("3.1s", tall), m = who(still("2.4b", tall), "mia"); return [go(view, m, who(b, "mia"), part(u, 0, 0.9), { via: [[9.3, -5.3], [7.2, -3.6], [6.8, -1.2]], small: 1 }), stand(view, who(b, "arthur"))]; } },
  "3.1a-3.2a": { n: 16, opts: () => gone, people: (view, u, tall) => { const a = still("3.1a", tall), b = still("3.2s", tall); return [go(view, who(a, "mia"), who(b, "mia"), part(u, 0.05, 0.9), { small: 1 }), ease(view, who(a, "arthur"), who(b, "arthur"), part(u, 0.2, 0.9))]; } },
  "3.2a-3.3a": { n: 16, via: [v([3.5, 1.35, 5.5], [3.1, 1.55, 1.9], 33)], opts: () => gone, people: (view, u, tall) => { const a = still("3.2a", tall), b = still("3.3a", tall); return [stand(view, who(a, "mia")), ease(view, who(a, "arthur"), who(b, "arthur"), part(u, 0.1, 0.9))]; } },
  "3.3b-3.4a": { n: 24, via: [v([3.1, 1.6, 7.4], [2.9, 1.8, 1.4], 32)], opts: () => gone, people: (view, u, tall) => { const a = still("3.3b", tall), b = still("3.4a", tall); return [ease(view, who(a, "arthur"), who(b, "arthur"), part(u, 0.3, 0.9)), ease(view, who(still("3.2a", tall), "mia"), who(b, "mia"), part(u, 0, 0.5))]; } },
  // ---------- many years ago ----------
  "4.1a-4.1b": { n: 16, mood: "memory", opts: () => ({ then: 1 }), people: (view, u, tall) => { const a = still("4.1a", tall), b = still("4.1s", tall); return ["youngArthur", "june", "resident"].map((n) => go(view, who(a, n), who(b, n), part(u, 0.1, 0.9), { small: 1 })); } },
  // They cross the same square. The case has been taken in; their hands are free.
  "4.1b-4.2a": { n: 34, via: [v([0.4, 1.6, 8.4], [1.9, 1.7, 1.4], 32)], mood: "memory", opts: () => ({ then: 1 }), people(view, u, tall) {
    const a = still("4.1b", tall), b = still("4.2a", tall), r = who(a, "resident"), y = who(a, "youngArthur"), free = keep("free" + tall, () => ({ ...who(b, "youngArthur"), at: y.at, face: y.face, look: undefined })), away = keep("away" + tall, () => ({ ...r, at: [8.6, 0.6], face: [12, -1], look: undefined }));
    return [go(view, r, away, part(u, 0, 0.8), { via: [[5.2, 0.9]] }), go(view, u < 0.06 ? y : free, who(b, "youngArthur"), part(u, 0.06, 0.96), { via: [[2.6, 2.9]] }), go(view, who(a, "june"), who(b, "june"), part(u, 0, 0.9), { via: [[2.2, 3.1]], late: 0.75 })]; } },
  // Round the young tree to the bare branch. They fade from the drawing; the branch stays.
  "4.2b-4.3a": { n: 34, via: [v([-4.2, 1.5, 6.2], [-1.9, 1.6, 1.8], 30), v([-6.3, 1.5, 2.6], [-2.0, 1.55, 1.6], 33)], mood: "memory", opts: () => ({ then: 1 }), fade: (u) => 1 - soft(part(u, 0.06, 0.5)), people: (view, u, tall) => { const a = still("4.2b", tall); return ["june", "youngArthur"].map((n) => stand(view, who(a, n))); } },
  // ---------- and back ----------
  "5.1b-5.2a": { n: 18, opts: () => gone, people: (view, u, tall) => { const a = still("5.1b", tall), b = still("5.2s", tall); return [go(view, who(a, "mia"), who(b, "mia"), part(u, 0.1, 0.9), { small: 1 }), go(view, who(a, "elian"), keep("nobag" + tall, () => who(b, "elian")), part(u, 0, 0.9)), ...(u > 0.82 ? [stand(view, who(b, "bag"))] : [])]; } },
  // They step back, and there it is.
  "5.5c-5.6a": { n: 18, opts: () => gone, star: () => 1, people(view, u, tall) { const a = still("5.5c", tall), A = who(a, "arthur"), E = who(a, "elian"), t = part(u, 0, 0.75); return [stand(view, who(a, "bag")), go(view, A, keep("ab" + tall, () => ({ ...A, at: [0.9, 2.9] })), t, { small: 1, back: 1 }), go(view, E, keep("eb" + tall, () => ({ ...E, pose: P.calm(), opts: { bag: false }, at: [6.4, 2.4] })), t, { small: 1, back: 1 })]; } },
  // ---------- later ----------
  // Away from the branch and up the lane, backwards, into the bakery doorway. The clock has moved on.
  "5.6a-6.1a": { n: 44, via: [v([4.6, 1.7, 6.2], [3.5, 1.8, 1.5], 36), v([8.0, 1.8, 3.6], [3.2, 1.9, 1.4], 42), v([10.4, 1.75, -3.2], [2.8, 2.3, 1.4], 45), v([12.2, 1.68, -7.3], [2.4, 2.7, 1.4], 46)], light, star: () => 1, big: (u) => 1 + 0.4 * u, opts: (u) => ({ ...still("6.1a").opts, star: 0, clock: u < 0.12 ? undefined : [7, 25] }), people(view, u, tall) {
    const s = still("6.1a", tall); return u < 0.16 ? [] : [...s.people.filter((p) => p.who !== "clara").map((p) => stand(view, p)), ...(u > 0.72 ? [stand(view, who(s, "clara"))] : [])]; } },
  // Out again and along the lane to the parked bus.
  "6.1a-6.2a": { n: 38, via: [v([12.6, 1.62, -6.9], [7.4, 2.2, 4.4], 47), v([12.9, 1.6, -5.0], [14.6, 1.8, 3.2], 47), v([15.6, 1.6, -4.2], [22.8, 1.7, -1.8], 47), v([20.6, 1.55, -4.4], [29.4, 1.6, -3.2], 45)], mood: "late", star: (u) => +(u < 0.28), big: () => 1.4, opts: () => ({ door: 80 }), people(view, u, tall) { const s = still("6.1a", tall), k = u < 0.4 ? s.people.filter((p) => p.who !== "clara") : []; return [...k.map((p) => stand(view, p)), stand(view, who(still("6.2a", tall), "samuel"))]; } },
  // Two halves with a dissolve between them: away from him, and up to Arthur.
  "6.2a-x": { n: 8, end: v([24.3, 1.52, -5.2], [30.3, 1.6, -3.4], 43), mood: "late", opts: () => ({}), people: (view, u, tall) => [stand(view, who(still("6.2a", tall), "samuel"), u === 0)] },
  "x-6.3a": { n: 14, start: v([6.6, 1.7, 6.6], [3.2, 1.75, 1.8], 36), mood: "late", star: () => 1, opts: () => ({ ...gone, clock: [7, 25] }), people: (view, u, tall) => { const s = still("6.4a", tall); return [...s.people.filter((p) => p.who !== "arthur" && (u < 0.5 || p.who !== "mia")).map((p) => stand(view, p)), stand(view, who(still("6.3a", tall), "arthur"))]; } },
  "6.3a-6.4a": { n: 22, via: [v([4.6, 1.62, 6.4], [3.5, 1.64, 1.7], 33)], mood: "late", star: () => 1, opts: () => ({ ...gone, clock: [7, 25] }), people: (view, u, tall) => { const b = still("6.4a", tall); return [...b.people.filter((p) => p.who !== "arthur").map((p) => stand(view, p)), go(view, who(still("6.3a", tall), "arthur"), who(b, "arthur"), part(u, 0.1, 0.8), { small: 1 })]; } },
  // One breath out.
  "6.4a-6.4c": { n: 40, through: ["6.4b"], mood: "late", star: () => 1, big: (u) => (u < 0.4 ? mix(1, 1.3, u / 0.4) : mix(1.3, 2.2, (u - 0.4) / 0.6)), glow: (u) => (u < 0.4 ? mix(0, 2, u / 0.4) : mix(2, 2.6, (u - 0.4) / 0.6)), opts: (u) => ({ ...(u < 0.12 ? gone : { door: 0 }), clock: [7, 25], bulb: 1 + Math.round(4 * u) / 10 }), people: (view, u, tall) => { const c = still("6.4c", tall); return c.people.map((p) => stand(view, p)); } },
  // And out: back over the roofs, to the height from which the story began. The windows become points of light, and the star is one of them.
  "6.4c-6.5": { n: 36, via: FAR.via, end: FAR.end, mood: "late", star: () => 1, edge: 0.4, big: (u) => mix(2.2, 4.6, u), glow: (u) => mix(2.6, 3.6, u), light: (u) => ({ power: { ...LATE.power, window: mix(LATE.power?.window ?? 1, 1.35, soft(u)), bakery: mix(LATE.power?.bakery ?? 1, 1, soft(u)) } }), opts: () => ({ door: 0, clock: [7, 25], bulb: 1.4 }), people: (view, u, tall) => { const c = still("6.4c", tall); return [...c.people.map((p) => stand(view, p)), stand(view, who(still("6.2a", tall), "samuel"))]; } },
};
/** "1.1-1.2" stands for 1.1b to 1.2a: the first three places have one picture each by then. */
const ends = (id) => id.split("-").map((s) => (s.length === 3 ? s + (s === "1.1" ? "b" : "a") : s));
/** Every camera of one travel. */
export function cameras(id, tall) {
  const t = TRAVELS[id], [a, b] = ends(id), V = (s) => { const w = still(s, tall).view; return { eye: w.eye, to: w.to, fov: w.fov ?? 40 }; }, wide = (w) => (tall && w ? { ...w, fov: w.fov + 4 } : w);
  return route([wide(t.start) ?? V(a), ...(t.through ?? []).map(V), ...(t.via ?? []).map(wide), wide(t.end) ?? V(b)], t.n).map((w) => ({ ...w, ...(tall && { lens: TALL, ink: 1 / TALL.tall }) }));
}
/** One drawing, ready for the painter. */
export function shot(id, i, tall, views = cameras(id, tall)) {
  const t = TRAVELS[id], u = i / (t.n - 1), view = views[i];
  return { view, mood: t.mood ?? "eve", over: t.light ? t.light(u) : {}, opts: { ...t.opts(u, tall), star: 0 }, people: t.people ? t.people(view, u, tall) : [], star: t.star?.(u) && { big: t.big?.(u) ?? 1, glow: t.glow?.(u) ?? 0, edge: t.edge ?? (id[0] === "6" || id.startsWith("5.6") ? 0.4 * (t.big ? u : 0) : 0) }, fade: t.fade?.(u) };
}
