// cloth.mjs: clothing details shared by the cast. Everything is drawn on the garment's surface.
import { PI, lerp, rng, add, sub, norm, smooth, limbSurface, INK } from "./engine.mjs";
/** Wool: short marks that follow the cloth. */
export const wool = (fig, S, n, seed, pale = "#fff0dc") => { const r = rng(seed); let g = ""; for (let i = 0; i < n; i++) { const a = (r() * 2 - 1) * PI, t = r() * 0.95; g += fig.line(S, [[a, t], [a + 0.03, t + 0.008]], 0.28, { o: 0.26, color: r() < 0.5 ? pale : undefined }); } return g; };
/** Deep folds rising from a hem. */
export const folds = (fig, S, list, w = 0.5) => list.map(([a, t, b = a * 0.95]) => fig.line(S, [[a, 0.005], [lerp(a, b, 0.5), t * 0.5], [b, t]], w, { o: 0.6, profile: [0.9, 0.05] })).join("");
export const hem = (fig, S, t, w = 0.3, o = 0.5) => fig.line(S, [-PI, -2.2, -1.2, 0, 1.2, 2.2, PI].map((a) => [a, t]), w, { o });
/** Round buttons with a lit edge. sx converts cm to surface units. */
export const button = (fig, S, a, t, r, color, sx) => { const O = (k, da = 0, dt = 0) => Array.from({ length: 12 }, (_, i) => [a + (da + Math.cos((i / 12) * 2 * PI) * r * k) / sx[0], t + (dt + Math.sin((i / 12) * 2 * PI) * r * k) / sx[1]]); return fig.area(S, O(1.35, 0.1, -0.15), INK) + fig.area(S, O(1), color) + fig.area(S, O(0.35, -0.3 * r, 0.3 * r), "#fff1d6", 0.55); };
/** Coloured bands around a tube: [[t0, t1], ...]. */
export const bands = (fig, S, list, color) => list.map(([a, b]) => `<path d="${fig.patch(S, { a0: -PI, a1: PI, lo: () => a, hi: () => b, nA: 20, nT: 2 }).d}" fill="${color}"/>`).join("");
export const stripes = (n, duty = 0.5, from = 0, to = 1) => Array.from({ length: n }, (_, i) => [lerp(from, to, i / n), lerp(from, to, (i + duty) / n)]);
/** A scarf wound twice: two soft uneven loops with slanting stripes. */
export function scarf(p, { y, r, w, color, stripe, head }) {
  const { fig } = p, loop = (dy, k, tilt, seed, z) => p.roll((f) => { const b = (1 - Math.cos(f)) / 2, u = 1 + 0.13 * Math.sin(f * 3 + seed) + 0.07 * Math.sin(f * 5 + seed * 2); return { r: [r[0] * k, r[1] * k + b], y: y + dy + b * 3 + Math.sin(f) * tilt, w: w * 0.92 * u, h: w * 1.02 * u }; }, {
    color, name: "scarf", z, hatch: 1.1, shadows: head ? [{ S: head, dx: 1, dy: 2, o: 0.4 }] : [],
    extra: (_, H) => stripes(13, 0.46, -0.04, 1.06).map(([a, b]) => { const sl = (q) => 0.045 * Math.sin(q); return `<path d="${fig.patch(H, { a0: -PI, a1: PI, lo: (q) => Math.max(0, a + sl(q)), hi: (q) => Math.min(1, b + sl(q)), nA: 24, nT: 2 }).d}" fill="${stripe}"/>`; }).join("") + [-0.3, 0.5, 1.1].map((a) => fig.line(H, [[a, 0.02], [a + 0.15, 0.35], [a - 0.1, 0.7], [a, 0.98]], 0.3, { o: 0.45 })).join(""),
  });
  loop(-1.4, 1.1, -0.9, 1, 5.6); loop(1.7, 0.95, 0.8, 4, 6);
}
/** A folded collar, open at the throat: a C shape, split where it passes behind the neck. */
export function collar(p, { y, r, color, h = 2.4, w = 1.3, rise = 3, open = 0.7, shadows = [] }) {
  const { fig } = p, at = (a, f) => { const b = (1 - Math.cos(f)) / 2, g = 0.18 + 0.82 * smooth(open, open + 0.6, f) * smooth(open, open + 0.6, 2 * PI - f), c = p.spine(y + b * rise - (1 - g) * 2.4), tw = p.twist(y), m = f + tw, d = [Math.sin(m) * r[0], 0, Math.cos(m) * (r[1] + b)], n = norm(d); return [c[0] + d[0] + n[0] * Math.cos(a) * w * g, c[1] + Math.sin(a) * h * g, c[2] + d[2] + n[2] * Math.cos(a) * w * g]; };
  const N = 60, near = (i) => fig.turn([Math.sin(lerp(open, 2 * PI - open, i / N)), 0, Math.cos(lerp(open, 2 * PI - open, i / N))])[2] > 0;
  for (let i = 0; i < N; ) { const n = near(i); let e = i; while (e < N && near(e) === n) e++; const f0 = lerp(open, 2 * PI - open, Math.max(0, i - 1) / N), f1 = lerp(open, 2 * PI - open, Math.min(N, e + 1) / N); if (e - i > 1) fig.solid((a, t) => at(a, lerp(f0, f1, t)), { name: "collar", color, nT: 18, nA: 16, hatch: 1.3, soft: 1, at: p.spine(y), z: n ? 5.4 : -1.9, shadows: n ? shadows : [] }); i = e; }
}
/** What forty winters do: bobbles of wool, and a mend in thread that nearly matches. */
const wear = (fig, S) => { const r = rng(12); let g = ""; for (let i = 0; i < 46; i++) { const a = (r() * 2 - 1) * 1.2, t = 0.04 + r() * 0.92; g += fig.line(S, [[a, t], [a + 0.07, t + 0.004]], 0.5, { o: 0.5, color: r() < 0.6 ? "#cdb9a6" : "#4b2c3c" }); } for (let i = 0; i < 5; i++) { g += fig.line(S, [[-0.12 + i * 0.13, 0.64], [-0.1 + i * 0.13, 0.74]], 0.42, { o: 0.95, color: "#9a7182" }) + fig.line(S, [[-0.2, 0.65 + i * 0.02], [0.5, 0.655 + i * 0.02]], 0.36, { o: 0.95, color: "#9a7182" }); } return g; };
/** A hanging scarf end with a fringe. */
/** `worn`: the same scarf after forty years. Thinner fringe, bobbled wool, one careful darn. */
export function scarfEnd(p, pts, w, { color, stripe, n = 6, z = 5, worn = false }) {
  const { fig } = p, k = pts.length - 1, S = limbSurface(pts.map((q, i) => [i / k, q]), [[0, w * 0.8], [0.3, w], [1, w]], [0, 0, 1], 0.3);
  const e = pts[k], d = norm(sub(pts[k], pts[k - 1])); let fr = "";
  for (let i = -3; i <= 3; i++) { if (worn && (i === -2 || i === 1)) continue; const L = worn ? [3.4, 0, 1.7, 2.8, 0, 4.4, 2.2][i + 3] : 3.2, a = add(e, [i * w * 0.29, 0, 0]); fr += fig.stroke([a, add(add(a, d, L / 2), [i * 0.08, 0, 0.2]), add(add(a, d, L), [i * 0.2 + (L > 4 ? 0.8 : 0), 0, 0])], 0.75, { color, profile: [1, 0.5] }) + fig.stroke([add(a, [0.4, 0, 0]), add(add(a, d, L - 0.2), [0.4 + i * 0.2, 0, 0])], 0.25, { o: 0.7 }); }
  fig.solid(S, { name: "scarf end", color, nT: 14, nA: 18, at: pts[1], z, hatch: 1.3, soft: 0.8, extra: () => bands(fig, S, stripes(n, 0.45, 0.03, 1), stripe) + [-0.5, 0, 0.5].map((a) => fig.line(S, [[a, 0.05], [a, 0.5], [a, 0.97]], 0.22, { o: 0.35 })).join("") + (worn ? wear(fig, S) : ""), over: () => fr });
}
