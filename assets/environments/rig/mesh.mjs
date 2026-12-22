// mesh.mjs: shapes for the town, in metres. x = east, y = up, z = south (towards the usual viewer).
// Every face knows its material, its real size (so a brick is always brick-sized) and the object it
// belongs to. The renderer inks a line wherever one object, or one plane, meets another.

export const MAT = { plain: 0, snow: 1, plaster: 2, brick: 3, stone: 4, shingle: 5, plank: 6, fir: 7, glass: 8, metal: 9, ground: 10, figure: 11, bark: 12, paper: 13 };
export const PI = Math.PI, rad = PI / 180;
export const lerp = (a, b, t) => a + (b - a) * t, clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
export const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], sub = (a, b) => add(a, b, -1);
export const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const norm = (a) => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
export const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
export const mixHex = (a, b, t) => "#" + rgb(a).map((v, i) => Math.round(lerp(v, rgb(b)[i], t) * 255).toString(16).padStart(2, "0")).join("");
export function rng(seed) { let s = seed * 7919 + 13; return () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

const I = { o: [0, 0, 0], x: [1, 0, 0], y: [0, 1, 0], z: [0, 0, 1] };
export class Mesh {
  constructor() { this.data = []; this.n = 0; this.id = 1; this.T = I; this.lights = []; this.spills = []; this.smoke = []; }
  // ---------- placing ----------
  point(p) { const { o, x, y, z } = this.T; return [o[0] + x[0] * p[0] + y[0] * p[1] + z[0] * p[2], o[1] + x[1] * p[0] + y[1] * p[1] + z[1] * p[2], o[2] + x[2] * p[0] + y[2] * p[1] + z[2] * p[2]]; }
  dir(p) { const { x, y, z } = this.T; return [x[0] * p[0] + y[0] * p[1] + z[0] * p[2], x[1] * p[0] + y[1] * p[1] + z[1] * p[2], x[2] * p[0] + y[2] * p[1] + z[2] * p[2]]; }
  /** Draw `fn` moved to `at` and turned by `turn` degrees (anticlockwise from above), tilted by `tilt` about x. */
  at(at, turn, fn, tilt = 0) {
    const keep = this.T, c = Math.cos(turn * rad), s = Math.sin(turn * rad), ct = Math.cos(tilt * rad), st = Math.sin(tilt * rad);
    this.T = { o: this.point(at), x: this.dir([c, 0, -s]), y: this.dir([s * st, ct, c * st]), z: this.dir([s * ct, -st, c * ct]) }; fn(); this.T = keep;
  }
  /** A new object: edges are inked between objects. */
  part() { return ++this.id; }
  tri(a, b, c, o, ua = [0, 0], ub = [0, 0], uc = [0, 0], na, nb, nc) {
    const A = this.point(a), B = this.point(b), C = this.point(c), N = na ? null : norm(cross(sub(B, A), sub(C, A))), col = typeof o.color === "string" ? rgb(o.color) : o.color, id = o.id ?? this.id;
    for (const [p, u, n] of [[A, ua, na], [B, ub, nb], [C, uc, nc]]) { const q = n ? norm(this.dir(n)) : N; this.data.push(p[0], p[1], p[2], q[0], q[1], q[2], col[0], col[1], col[2], o.glow ?? 0, o.mat ?? 0, id, u[0], u[1]); }
    this.n += 3;
  }
  /** Corners in order. Texture runs in real metres from the first corner. */
  quad(a, b, c, d, o) {
    const u = sub(b, a), U = norm(u), n = cross(u, sub(d, a)), V = norm(cross(n, U)), at = (p) => { const q = sub(p, a); return [dot(q, U) + (o.u0 ?? 0), dot(q, V) + (o.v0 ?? 0)]; };
    this.tri(a, b, c, o, at(a), at(b), at(c)); this.tri(a, c, d, o, at(a), at(c), at(d));
  }
  /** A box from its centre-bottom. Sizes: width x, height y, depth z. */
  box(x, y, z, w, h, d, o) {
    const X = [x - w / 2, x + w / 2], Y = [y, y + h], Z = [z - d / 2, z + d / 2], p = (i, j, k) => [X[i], Y[j], Z[k]]; if (!o.same) this.part();
    this.quad(p(0, 0, 1), p(1, 0, 1), p(1, 1, 1), p(0, 1, 1), o); this.quad(p(1, 0, 0), p(0, 0, 0), p(0, 1, 0), p(1, 1, 0), o);
    this.quad(p(1, 0, 1), p(1, 0, 0), p(1, 1, 0), p(1, 1, 1), o); this.quad(p(0, 0, 0), p(0, 0, 1), p(0, 1, 1), p(0, 1, 0), o);
    this.quad(p(0, 1, 1), p(1, 1, 1), p(1, 1, 0), p(0, 1, 0), o); this.quad(p(0, 0, 0), p(1, 0, 0), p(1, 0, 1), p(0, 0, 1), o);
  }
  /** A round bar or cone between two points. */
  rod(a, b, r0, r1, o, n = 10) {
    if (!o.same) this.part(); const d = norm(sub(b, a)), u = norm(cross(d, Math.abs(d[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0])), v = cross(d, u), L = Math.hypot(...sub(b, a));
    for (let i = 0; i < n; i++) {
      const [f, g] = [i, i + 1].map((k) => { const w = (k / n) * 2 * PI; return add([0, 0, 0], add([u[0] * Math.cos(w), u[1] * Math.cos(w), u[2] * Math.cos(w)], v, Math.sin(w))); });
      const p = [add(a, g, r0), add(a, f, r0), add(b, f, r1), add(b, g, r1)], U = [(i / n) * 2 * PI * r0, ((i + 1) / n) * 2 * PI * r0];
      this.tri(p[1], p[0], p[3], o, [U[0], 0], [U[1], 0], [U[1], L], f, g, g); this.tri(p[1], p[3], p[2], o, [U[0], 0], [U[1], L], [U[0], L], f, g, f);
      if (o.cap !== false) { this.tri(a, p[1], p[0], o); this.tri(b, p[3], p[2], o); }
    }
  }
  ball(c, rx, ry, rz, o, n = 12, top = -1) {
    if (!o.same) this.part(); const m = Math.max(4, n >> 1), P = (i, j) => { const f = lerp(Math.asin(top), PI / 2, j / m), w = (i / n) * 2 * PI, k = Math.cos(f); return [k * Math.cos(w), Math.sin(f), k * Math.sin(w)]; }, at = (q) => [c[0] + q[0] * rx, c[1] + q[1] * ry, c[2] + q[2] * rz], N = (q) => [q[0] / rx, q[1] / ry, q[2] / rz];
    for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const q = [P(i, j), P(i + 1, j), P(i + 1, j + 1), P(i, j + 1)], uv = q.map((s) => [s[0] * rx, s[2] * rz]); this.tri(at(q[0]), at(q[2]), at(q[1]), o, uv[0], uv[2], uv[1], N(q[0]), N(q[2]), N(q[1])); this.tri(at(q[0]), at(q[3]), at(q[2]), o, uv[0], uv[3], uv[2], N(q[0]), N(q[3]), N(q[2])); }
  }
  /** A smooth sheet from a grid of points f(u, v), u and v from 0 to 1. */
  sheet(f, nu, nv, o) {
    if (!o.same) this.part(); const P = [], N = []; for (let i = 0; i <= nu; i++) { P.push([]); N.push([]); for (let j = 0; j <= nv; j++) { const u = i / nu, v = j / nv, e = 0.002; P[i].push(f(u, v)); N[i].push(norm(cross(sub(f(Math.min(1, u + e), v), f(Math.max(0, u - e), v)), sub(f(u, Math.min(1, v + e)), f(u, Math.max(0, v - e)))))); } }
    const uv = (p) => (o.uv ? o.uv(p) : [p[0], p[2]]);
    for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = P[i][j], b = P[i + 1][j], c = P[i + 1][j + 1], d = P[i][j + 1]; this.tri(a, b, c, o, uv(a), uv(b), uv(c), N[i][j], N[i + 1][j], N[i + 1][j + 1]); this.tri(a, c, d, o, uv(a), uv(c), uv(d), N[i][j], N[i + 1][j + 1], N[i][j + 1]); }
  }
  // ---------- light ----------
  /** A lamp that casts shadows. r = how far its pool reaches. */
  light(p, color, power, r, o = {}) { this.lights.push({ p: this.point(p), color: rgb(color), power, r, ...o }); }
  /** Light leaving a window: it only falls in front of the glass. */
  spill(p, n, color, power, r) { this.spills.push({ p: this.point(p), n: norm(this.dir(n)), color: rgb(color), power, r }); }
}
