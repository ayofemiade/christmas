// hands.mjs: one anatomical hand, used by everyone.
//
// A hand has its own axes, in centimetres for an adult of size 1:
//   f = towards the fingertips, t = towards the thumb, n = out of the palm.
// It is about as long as the face from chin to hairline. Fingers have three bones with true
// relative lengths, the knuckles sit on an arc, and the thumb grows from the base of the palm.
import { PI, add, sub, norm, dot, cross, clamp, lerp, smooth, keys, mix3, tone, tubeSurface, limbSurface, ballSurface } from "./engine.mjs";

const KNUCKLE = [[9, 2.95, 0], [9.45, 1, 0.15], [9, -0.95, 0.1], [8.1, -2.75, -0.1]]; // index to little
const LENGTH = [7.5, 8.3, 7.7, 6];
const BONE = [0.45, 0.3, 0.25];
const THICK = [1, 1.02, 0.97, 0.86];
const THUMB = [[2, 2.1, 0.7], [3.9, 3.3, 2.9]]; // where it starts, then its three bone lengths

/** Turn a curl into knuckle bends: a number (0 flat, 1.4 a fist) or the three angles themselves. */
const bends = (c) => (Array.isArray(c) ? c : [c * 0.75 + 0.06, c * 1.15 + 0.08, c * 0.7 + 0.04]);

/** Every joint of the hand in its own axes. Pure numbers, so a grip can be worked out before drawing. */
export function joints({ curl = 0.35, spread = 1, thumbIn = 0.3, pinch = 0, finger = 1 } = {}) {
  const C = Array.isArray(curl) ? curl : [curl * 0.82, curl, curl * 1.1, curl * 1.2];
  const fingers = KNUCKLE.map((k, i) => {
    const b = bends(C[i]), fan = (1.35 - i) * 0.085 * spread * clamp(1 - b[0] * 0.7, 0.1, 1), P = [k]; let a = 0;
    for (let j = 0; j < 3; j++) { a += b[j]; const l = LENGTH[i] * finger * BONE[j]; P.push([P[j][0] + Math.cos(a) * Math.cos(fan) * l, P[j][1] + Math.sin(fan) * l, P[j][2] + Math.sin(a) * l]); }
    P.bend = b[0]; P.sum = a; return P;
  });
  const q = thumbIn, way = (a, b) => norm(mix3(a, b, clamp(q, 0, 1))), [root, L] = THUMB;
  const m = add(root, way([0.72, 0.64, 0.28], [0.66, 0.36, 0.72]), L[0]);
  let ip = add(m, way([0.9, 0.3, 0.2], [0.66, -0.42, 0.62]), L[1]), tip = add(ip, way([0.97, 0.08, 0.1], [0.42, -0.9, 0.12]), L[2]);
  if (pinch) { // the thumb tip meets the index fingertip, with room for what it holds
    const s = fingers[0].sum, goal = add(mix3(fingers[0][2], fingers[0][3], 0.85), norm([-Math.sin(s), 0.25, Math.cos(s)]), 1.15 + pinch * 0.2), d = sub(goal, m), D = clamp(Math.hypot(...d), 1.2, (L[1] + L[2]) * 0.99), u = norm(d);
    const x = (L[1] ** 2 - L[2] ** 2 + D * D) / (2 * D), h = Math.sqrt(Math.max(0, L[1] ** 2 - x * x)), pole = [0.1, 0.8, 0.5];
    ip = add(add(m, u, x), norm(add(pole, u, -dot(pole, u))), h); tip = add(m, u, D);
  }
  return { fingers, thumb: [root, m, ip, tip] };
}

/** Hand axes in the world: side is +1 for the arm on the viewer's right. */
export function frame(side, dir, thumb) { const f = norm(dir), t = norm(add(thumb, f, -dot(thumb, f))); return { f, t, n: cross(f, t).map((v) => v * side) }; }
const place = (w, A, k, p) => add(add(add(w, A.f, p[0] * k), A.t, p[1] * k), A.n, p[2] * k);
const wristFor = (A, k, p, point) => place(point, A, -k, p);

// ---------- ways of holding. Each returns an arm target worked out from the thing being held ----------
/** Close the hand around a bar. `along` is the bar's direction on the thumb side. r = bar radius. */
export function grip(side, k, point, along, dir, r = 1.4, o = {}) { const A = frame(side, dir, along); return { dir: A.f, thumb: A.t, curl: [1.02, 1.08, 1.12, 1.16].map((c) => [c, 1.45, 0.75]), thumbIn: 0.85, spread: 0.3, ...o, to: wristFor(A, k, [8.2, 0, 1.4 + r / k], point) }; }
/** Hold something small between thumb and first finger, the other fingers softly curled. */
export function pinch(side, k, point, dir, thumb, o = {}) { const A = frame(side, dir, thumb), q = { curl: [[0.75, 0.85, 0.35], [0.8, 0.95, 0.45], [0.9, 1.05, 0.5], [1, 1.1, 0.5]], pinch: 1, spread: 0.8, ...o }, J = joints(q); return { dir: A.f, thumb: A.t, ...q, to: wristFor(A, k, mix3(J.fingers[0][3], J.thumb[3], 0.5), point) }; }
/** Let something rest on the open palm and fingers. */
export function cradle(side, k, point, dir, thumb, o = {}) { const A = frame(side, dir, thumb); return { dir: A.f, thumb: A.t, curl: 0.42, thumbIn: 0.12, spread: 0.7, ...o, to: wristFor(A, k, o.hold ?? [9, 0.4, 2.1], point) }; }

// ---------- drawing ----------
/**
 * w = wrist, A = axes, z = draw-order offset. `arm` = [elbow end, radius, radius] of a bare forearm
 * that should flow into the hand. `cuff` = {depth, ahead}: where the sleeve sits, and whether the hand
 * comes out of it towards us.
 */
export function drawHand(fig, C, side, w, A, q, z, cuff, arm) {
  const k = C.hand, J = joints({ ...q, finger: C.finger ?? 1 }), at = (p) => place(w, A, k, p), depth = (p) => fig.project(p)[2];
  // palms are a little lighter than the backs of the hands, more so on darker skin
  const pale = tone(C.skin, "#f2c6a0", C.palm ?? 0.16), skin = (n) => tone(C.skin, pale, smooth(-0.1, 0.45, fig.turn(n)[2]));
  const put = (S, name, o) => fig.solid(S, { name, w: 0.46, soft: 0.5, shade: 0.85, nT: 9, nA: 14, ...o });
  const open = 1 - smooth(0.5, 0.95, J.fingers.reduce((s, f) => s + f.bend, 0) / 4);

  // palm: wrist, heel, the pad of the thumb and the knuckle line, inked as one form
  const W = keys([[0, [2.65, 1.85, 0]], [0.16, [2.75, 1.8, 0]], [0.42, [3.6, 1.95, 0.15]], [0.78, [4, 1.6, 0.1]], [0.94, [3.85, 1.35, 0]], [1, [3.4, 1.05, 0]]]);
  const palm = tubeSurface((t) => { const [rx, rz, c] = W(t), f = lerp(-0.4, 9.5, t), slant = -0.11 * smooth(0.6, 1, t); return { c: at([f, 0.12, c]), u: norm(add(A.t, A.f, slant * -1.2)), v: A.n, rx: rx * k, rf: rz * k, mod: (a) => 1 + 0.07 * Math.sin(2 * a) ** 2 }; });
  palm.ink = [0.07, open > 0.5 ? 0.86 : 1];
  const pad = limbSurface([[0, at([1.1, 1.5, 0.5])], [0.55, at(mix3(J.thumb[0], J.thumb[1], 0.5))], [1, at(J.thumb[1])]], [[0, 1.2 * k], [0.45, 1.85 * k], [1, 1.3 * k]], A.n); pad.ink = [0.12, 0.86];
  const heel = ballSurface(at([3.4, -1.9, 0.7]), 1.75 * k), near = fig.turn(A.n)[2];
  const root = ballSurface(at([0, 0, 0]), 2.1 * k); root.ink = [2, 2]; // rounds off the wrist where it meets a sleeve
  const forms = [palm, pad, heel, root];
  if (arm) { const S = limbSurface([[0, arm[0]], [0.5, mix3(arm[0], w, 0.5)], [1, add(w, A.f, 0.3 * k)]], [[0, arm[1]], [0.45, arm[1] * 0.97], [1, 2.35 * k]]); S.ink = [0.05, 0.97]; forms.unshift(S); }
  let pz = depth(at([5, 0, 0])) + z; if (cuff) pz = cuff.ahead ? Math.max(pz, cuff.depth + 0.4) : Math.min(pz, cuff.depth - 0.4);
  // a hand hanging at rest stays with its sleeve, so it never slips halfway through a coat
  const rest = cuff && !q.to; if (rest) pz = cuff.depth + (cuff.ahead ? 0.5 : -0.5);
  const set = (name, S, p, o) => put(S, name, { ...o, at: p, z: z + (o.z ?? 0) });
  const creases = () => near > 0.15
    ? fig.line(palm, [[0.95, 0.83], [0.35, 0.7], [-0.15, 0.68]], 0.24, { o: 0.45 }) + fig.line(palm, [[0.75, 0.8], [0.55, 0.55], [0.2, 0.28]], 0.24, { o: 0.4 }) + fig.line(palm, [[-0.9, 0.68], [-0.3, 0.6], [0.5, 0.66]], 0.2, { o: 0.3 })
    : [0.62, 0.2, -0.22, -0.6].map((a) => fig.line(palm, [[PI + a - 0.1, 0.89], [PI + a, 0.865], [PI + a + 0.1, 0.89]], 0.26, { o: 0.4 })).join("");
  put(forms, "palm", { color: skin(A.n), nT: 12, nA: 18, at: w, z: pz - depth(w), hatch: 1.2, hatchO: 0.28, extra: creases });

  let last = -999;
  /** One stretch of a digit. Nail and skin folds lie on its back. */
  const digit = (name, P, R, inward, { base = 0.12, stop = 1, nail, fold, joint = 0, top = -999 } = {}) => {
    const n = P.length - 1, S = limbSurface(P.map((p, i) => [i / n, at(p)]), R.map(([t, r]) => [t, r * k]), inward), mid = at(mix3(P[0], P[n], 0.55)), back = inward.map((v) => -v);
    let zz = Math.max(depth(mid) + z + joint, top);
    // a digit lying in front of the palm must not slip behind it, nor the other way round
    const over = dot(sub(mid, at([6, 0, 0])), A.n) * near; if (Math.abs(over) > 0.5 * k) zz = over > 0 ? Math.max(zz, pz + 0.05) : Math.min(zz, pz - 0.05);
    if (rest) zz = pz + clamp((depth(mid) - depth(at([5, 0, 0]))) * 0.04 + joint, -0.35, 0.35) + (over > 0.5 * k ? 0.05 : 0);
    last = Math.max(last, zz); set(name, S, mid, { color: skin(inward), z: zz - z - depth(mid), inkT: [base, stop], extra: () => {
      let g = ""; if (fold) g += fig.line(S, [[PI - 0.5, fold], [PI, fold + 0.02], [PI + 0.5, fold]], 0.24, { o: 0.4 });
      if (nail && fig.turn(back)[2] > 0.1) { const [a0, t0, t1] = nail, ring = Array.from({ length: 14 }, (_, i) => { const e = (i / 14) * 2 * PI; return [PI + Math.cos(e) * a0, lerp(t0, t1, 0.5 + 0.5 * Math.sin(e))]; }); g += fig.area(S, ring, tone(C.skin, "#ffe6d6", 0.42), 0.9, 'stroke="#2b211d" stroke-opacity=".45" stroke-width=".18"'); }
      return g; } });
  };
  J.fingers.forEach((P, i) => {
    const r = THICK[i], d1 = norm(sub(P[1], P[0])), d2 = norm(sub(P[3], P[1])), inw = (d) => { const a = add(A.n.map((v) => v * d[0]), A.f, -d[2]); return norm(a); };
    const back = add(P[0], d1, -0.9);
    // outer fingers sit a hair behind the inner ones so they overlap in a fixed order
    digit("finger", [back, mix3(back, P[1], 0.55), P[1]], [[0, 0.98 * r], [0.5, 1 * r], [1, 0.96 * r]], inw(d1), { base: 0.3, stop: dot(d1, d2) > 0.8 ? 0.84 : 1, joint: -i * 0.004 });
    digit("finger", [add(P[1], d2, dot(d1, d2) > 0.8 ? -0.5 : 0), P[2], P[3]], [[0, 0.96 * r], [0.5, 0.88 * r], [0.85, 0.74 * r], [0.95, 0.5 * r], [1, 0.2 * r]], inw(d2), { base: dot(d1, d2) > 0.8 ? 0.16 : 0.03, joint: 0.02 - i * 0.004, nail: [0.62, 0.74, 0.97], fold: 0.5 });
  });
  const T = J.thumb, pad2 = norm(add(add(A.n.map((v) => v * 0.55), A.t, -0.75), A.f, 0.1));
  digit("thumb", [T[1], T[2], mix3(T[2], T[3], 0.6), T[3]], [[0, 1.28], [0.33, 1.08], [0.6, 1.12], [0.86, 0.86], [0.96, 0.55], [1, 0.2]], pad2, { base: 0.16, joint: 0.05, top: near > 0 && (q.thumbIn ?? 0.3) > 0.6 ? last + 0.02 : -999, nail: [0.7, 0.68, 0.95], fold: 0.36 });
}
