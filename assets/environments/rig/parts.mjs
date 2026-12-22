// parts.mjs: the things the town is made of. Each is drawn once, in metres, and reused.
import { MAT, PI, rng, lerp, clamp, add, norm, cross, mixHex } from "./mesh.mjs";

export const C = {
  snow: "#eceaf0", stone: "#8c8490", stoneDark: "#6d6672", brick: "#8a4f42", brickOld: "#77504a", timber: "#5d4436", timberDark: "#3f2f2b", iron: "#36323c", pewter: "#b9bcc0",
  cream: "#d9c6a4", rose: "#b98d80", sage: "#8b9480", blue: "#7f8c9c", clay: "#b07a5a", oat: "#c4ad8b", plum: "#7c6674",
  roofA: "#5b4a52", roofB: "#6a4a42", roofC: "#4a4c5b", shop: "#2f4a48", awning: "#b06a4a", awningB: "#e2d2b2", bus: "#4f6f6a", busTop: "#e0d3b6",
  fir: "#3f5a43", firDark: "#2c4238", firPale: "#53704f", bark: "#5a4334", light: "#ffbe6b", lamp: "#ffb05a", paper: "#fbf1dc", paperShade: "#e3d2b4", bread: "#c88a4e", breadDark: "#9a5f34", inside: "#d3a26c",
};
export const lit = (s) => ({ mat: MAT.plain, color: s, glow: 1 });
const SNOW = { mat: MAT.snow, color: C.snow }, IRON = { mat: MAT.metal, color: C.iron }, PEWTER = { mat: MAT.metal, color: C.pewter };

// ---------- windows and doors ----------
/** A window in a wall that faces +z. Every lit window is a room with someone's evening in it.
 *  kind: 0 curtains, 1 plant, 2 cat, 3 lampshade, 4 someone sitting, 9 nobody in. */
export function win(m, x, y, w, h, o = {}) {
  const { kind = 1, seed = x * 7.3 + y * 3.1 + w, frame = C.cream, panes = [2, 3], shut, box, light = 1, head } = o, dark = kind === 9;
  const g = { mat: MAT.glass, color: [kind / 10, (((seed * 0.137) % 1) + 1) % 1, 0], glow: dark ? 0.12 : 1 };
  m.part(); const a = [x - w / 2, y, 0.015], b = [x + w / 2, y, 0.015], c = [x + w / 2, y + h, 0.015], d = [x - w / 2, y + h, 0.015];
  m.tri(a, b, c, g, [0, 0], [1, 0], [1, 1]); m.tri(a, c, d, g, [0, 0], [1, 1], [0, 1]);
  const t = 0.085, F = { color: frame, same: true, id: m.part() };
  m.box(x - w / 2 - t / 2, y - t, 0.05, t, h + 2 * t, 0.12, F); m.box(x + w / 2 + t / 2, y - t, 0.05, t, h + 2 * t, 0.12, F); m.box(x, y + h, 0.05, w, t, 0.12, F);
  for (let i = 1; i < panes[0]; i++) m.box(x - w / 2 + (w * i) / panes[0], y, 0.035, 0.04, h, 0.05, F);
  for (let i = 1; i < panes[1]; i++) m.box(x, y + (h * i) / panes[1], 0.035, w, 0.04, 0.05, F);
  m.box(x, y - t - 0.07, 0.1, w + 0.34, 0.09, 0.24, { mat: MAT.stone, color: C.stone }); m.ball([x, y - t + 0.015, 0.11], w / 2 + 0.13, 0.075, 0.11, SNOW, 14, 0);
  if (head) m.box(x, y + h + t, 0.06, w + 0.3, 0.16, 0.14, { mat: MAT.stone, color: C.stone });
  if (shut) for (const s of [-1, 1]) m.box(x + s * (w / 2 + t + w * 0.23), y - 0.04, 0.04, w * 0.44, h + 0.1, 0.06, { mat: MAT.plank, color: shut });
  if (box) { m.box(x, y - 0.36, 0.2, w + 0.1, 0.2, 0.22, { mat: MAT.plank, color: C.timber }); const r = rng((seed * 10) | 0); for (let i = 0; i < 9; i++) m.ball([x - w / 2 + (w * (i + 0.5)) / 9, y - 0.13, 0.2], 0.09 + r() * 0.04, 0.08 + r() * 0.05, 0.1, { mat: MAT.fir, color: i % 2 ? C.fir : C.firDark }, 7); }
  if (!dark && light) m.spill([x, y + h * 0.5, 0.1], [0, -0.45, 1], C.light, 0.55 * light * Math.min(1.6, w * h), 2.6);
}
export function wreath(m, c, r) { const R = rng(5), id = m.part(); for (let i = 0; i < 18; i++) { const a = (i / 18) * 2 * PI; m.ball([c[0] + Math.cos(a) * r, c[1] + Math.sin(a) * r, c[2]], 0.07 + R() * 0.03, 0.07 + R() * 0.03, 0.06, { mat: MAT.fir, color: i % 2 ? C.fir : C.firPale, same: 1, id }, 6); } }
export function door(m, x, w, h, color, o = {}) {
  m.box(x, 0, 0.02, w + 0.26, h + 0.14, 0.14, { color: o.frame ?? C.cream }); m.box(x, 0.02, 0.08, w, h, 0.1, { mat: MAT.plank, color });
  if (o.glass) { m.part(); const y0 = h * 0.5, y1 = h * 0.9, a = w * 0.34, g = { mat: MAT.glass, color: [0, 0.31, 0], glow: 1 }; m.tri([x - a, y0, 0.145], [x + a, y0, 0.145], [x + a, y1, 0.145], g, [0.3, 0.3], [0.7, 0.3], [0.7, 0.9]); m.tri([x - a, y0, 0.145], [x + a, y1, 0.145], [x - a, y1, 0.145], g, [0.3, 0.3], [0.7, 0.9], [0.3, 0.9]); m.box(x, y0, 0.15, 0.035, y1 - y0, 0.03, { color }); }
  else for (const [y, k] of [[h * 0.12, 0.34], [h * 0.54, 0.36]]) for (const s of [-1, 1]) m.box(x + s * w * 0.22, y, 0.13, w * 0.3, h * k, 0.03, { color: mixHex(color, "#000000", 0.12) });
  m.ball([x + w * 0.38, h * 0.47, 0.17], 0.045, 0.045, 0.045, PEWTER, 8); m.box(x, -0.02, 0.35, w + 0.7, 0.16, 0.7, { mat: MAT.stone, color: C.stone });
  if (o.hood) m.at([x, h + 0.35, 0], 0, () => { const W = w / 2 + 0.4; for (const s of [-1, 1]) { m.part(); m.quad([0, 0.5, 0], [0, 0.5, 0.8], [s * W, 0, 0.8], [s * W, 0, 0], { mat: MAT.shingle, color: C.roofA }); m.sheet((u, v) => [s * W * u * 0.96, 0.5 * (1 - u) + 0.04 + 0.1 * Math.sqrt(Math.max(0, 1 - (2 * v - 1) ** 6)), v * 0.84], 6, 6, SNOW); m.rod([s * (W - 0.15), -0.45, 0.05], [s * (W - 0.15), 0.02, 0.6], 0.035, 0.035, { color: C.timber }, 6); } });
  if (o.wreath) wreath(m, [x, h * 0.72, 0.2], 0.24);
}

// ---------- roofs and houses ----------
const lump = (x, z, s) => 0.5 + 0.3 * Math.sin(x * 1.7 + s) + 0.2 * Math.sin(x * 3.9 + z * 2.1 + s * 2.3);
/** A pitched roof with its ridge along x. Snow sits on it and has slipped a little, so the tiles show. */
export function roof(m, L, D, y, rise, o) {
  const ov = o.over ?? 0.38, half = D / 2, len = Math.hypot(half, rise), k = (half + ov) / half, T = o.snow ?? 0.24, e = L / 2 + (o.end ?? 0.3), seed = o.seed ?? 1;
  for (const s of [-1, 1]) {
    const P = (x, v, n = 0) => { const z = half * k * v, yy = y + rise - rise * k * v; return [x, yy + (n * half) / len, s * (z + (n * rise) / len)]; };
    m.part(); m.quad(P(-e, 1, 0.1), P(e, 1, 0.1), P(e, 0, 0.1), P(-e, 0, 0.1), { mat: MAT.shingle, color: o.roof });
    const w = { color: o.trim ?? C.timber, id: m.part() }; m.quad(P(-e, 1, -0.06), P(e, 1, -0.06), P(e, 1, 0.1), P(-e, 1, 0.1), w); for (const q of [-e, e]) m.quad(P(q, 1, -0.1), P(q, 0, -0.1), P(q, 0, 0.1), P(q, 1, 0.1), w); m.quad(P(-e, 1, -0.06), P(e, 1, -0.06), P(e, 0, -0.06), P(-e, 0, -0.06), w);
    const E = (u) => 0.5 - 0.5 * Math.cos(PI * clamp(u)), end = (x) => (o.melt ?? 0.84) + 0.07 * Math.sin(x * 0.9 + seed * 3 + s) + 0.025 * Math.sin(x * 2.3 + seed);
    m.sheet((u, v) => { const x = lerp(-e - 0.04, e + 0.04, E(u)), q = E(v), vv = q * Math.min(1.02, end(x)), edge = Math.min(1, Math.sin(PI * clamp(E(u), 0.0001, 0.9999)) * 6) ** 0.5 * Math.min(1, (1 - q) * 9) ** 0.5; return P(x, vv, 0.07 + (T * (0.75 + 0.5 * lump(x, vv * 4, seed)) + 0.02) * edge); }, Math.max(8, Math.round(L * 5)), 14, SNOW);
  }
}
export function chimney(m, x, y, z, h, o = {}) {
  const w = o.w ?? 0.75; m.box(x, y, z, w, h, w * 0.85, { mat: MAT.brick, color: C.brickOld }); m.box(x, y + h, z, w + 0.16, 0.14, w * 0.85 + 0.16, { mat: MAT.stone, color: C.stoneDark });
  for (const s of o.pots ?? [0]) m.rod([x + s, y + h + 0.1, z], [x + s, y + h + 0.5, z], 0.13, 0.11, { color: C.clay }, 8); m.ball([x, y + h + 0.13, z], w * 0.55, 0.12, w * 0.48, SNOW, 12, 0);
  if (o.smoke !== 0) m.smoke.push({ p: m.point([x, y + h + 0.55, z]), k: o.smoke ?? 1 });
}
/** A house. Origin: middle of its front, at the ground. It faces +z. */
export function house(m, o) {
  const { w, d, h, rise, wall, gable = false, plinth = 0.45 } = o, L = gable ? d : w, D = gable ? w : d;
  m.at([0, 0, -d / 2], gable ? 90 : 0, () => {
    const a = L / 2, b = D / 2, q = { mat: wall[0], color: wall[1], id: m.part() };
    for (const s of [-1, 1]) { m.quad([-a * s, 0, b * s], [a * s, 0, b * s], [a * s, h, b * s], [-a * s, h, b * s], q); m.quad([a * s, 0, b], [a * s, 0, -b], [a * s, h, -b], [a * s, h, b], q); m.tri([a * s, h, b], [a * s, h, -b], [a * s, h + rise, 0], q, [0, h], [D, h], [D / 2, h + rise]); }
    roof(m, L, D, h, rise, o);
  });
  if (plinth) m.box(0, 0, -d / 2, w + 0.12, plinth, d + 0.12, { mat: MAT.stone, color: C.stoneDark });
  if (o.band) m.box(0, o.band, -d / 2, w + 0.1, 0.16, d + 0.1, { color: o.trim ?? C.timber });
  if (o.beams) { const t = { color: C.timberDark }, y0 = o.band ?? 0.45; for (const x of [-w / 2 + 0.1, w / 2 - 0.1, ...(o.posts ?? [])]) m.box(x, y0, 0.03, 0.17, h - y0, 0.08, t); m.box(0, h - 0.12, 0.03, w, 0.18, 0.09, t); if (gable) { m.box(0, h, 0.03, 0.17, rise - 0.15, 0.08, t); m.box(0, h + rise * 0.45, 0.03, w * 0.52, 0.15, 0.08, t); } }
  for (const c of o.chimneys ?? []) chimney(m, c[0], h + rise * 0.35, c[1], rise * 0.65 + 0.9, { smoke: c[2], pots: c[3] });
  for (const [x, k] of o.dormers ?? []) m.at([x, h + rise * 0.28, -d * 0.2], 0, () => { house(m, { w: 1.35, d: 1.7, h: 1.05, rise: 0.62, wall, gable: true, plinth: 0, roof: o.roof, trim: o.trim, snow: 0.16, over: 0.16, end: 0.12, seed: x, melt: 0.97 }); win(m, 0, 0.12, 0.72, 0.82, { kind: k ?? 0, panes: [2, 2], light: 0.4 }); });
  o.front?.(); const side = (f, x, t) => f && m.at([x, 0, -d / 2], t, f); side(o.east, w / 2, 90); side(o.west, -w / 2, -90);
}

// ---------- street things ----------
/** Every lantern in town is this one: four panes, a small peaked hat, a little snow. */
export function lantern(m, c, k = 1) {
  m.at(c, 0, () => {
    const P = (a, y, r) => [Math.cos(a) * r * k, y * k, Math.sin(a) * r * k]; m.rod([0, 0, 0], [0, 0.06 * k, 0], 0.1 * k, 0.13 * k, IRON, 4); m.rod([0, 0.06 * k, 0], [0, 0.44 * k, 0], 0.115 * k, 0.18 * k, lit("#ffcb80"), 4);
    for (let j = 0; j < 4; j++) { const a = (j / 4) * 2 * PI; m.rod(P(a, 0.06, 0.125), P(a, 0.45, 0.19), 0.015 * k, 0.015 * k, IRON, 5); }
    m.rod([0, 0.44 * k, 0], [0, 0.66 * k, 0], 0.25 * k, 0.05 * k, IRON, 4); m.ball([0, 0.52 * k, 0], 0.19 * k, 0.14 * k, 0.19 * k, SNOW, 10, 0); m.rod([0, 0.62 * k, 0], [0, 0.76 * k, 0], 0.025 * k, 0.01, IRON, 5);
  });
}
export function lampPost(m, x, z, o = {}) {
  const H = o.h ?? 3.5, off = o.off ?? [0.4, 0.3];
  m.at([x, 0, z], 0, () => { m.rod([0, 0, 0], [0, 0.55, 0], 0.17, 0.11, IRON, 10); m.rod([0, 0.55, 0], [0, 0.64, 0], 0.14, 0.14, IRON, 10); m.rod([0, 0.6, 0], [0, H, 0], 0.062, 0.045, IRON, 8); m.rod([0, H - 0.34, 0], [0, H - 0.28, 0], 0.085, 0.085, IRON, 10); m.ball([0, 0.02, 0], 0.5, 0.16, 0.45, SNOW, 14, 0); lantern(m, [0, H, 0], 1); });
  m.light([x + off[0], H + 0.1, z + off[1]], C.lamp, o.power ?? 2.1, o.r ?? 5.2, { kind: "lamp" });
}
export function bench(m, x, z, turn, o = {}) {
  m.at([x, 0, z], turn, () => {
    const t = { mat: MAT.plank, color: C.timber }, W = 1.7; for (const s of [-1, 1]) { m.rod([s * 0.68, 0, 0.2], [s * 0.68, 0.44, 0.2], 0.03, 0.03, IRON, 6); m.rod([s * 0.68, 0, -0.2], [s * 0.68, 0.92, -0.3], 0.03, 0.03, IRON, 6); m.rod([s * 0.68, 0.62, -0.25], [s * 0.68, 0.62, 0.22], 0.025, 0.025, IRON, 6); }
    for (const q of [0.17, 0.02, -0.13]) m.box(0, 0.44, q, W, 0.04, 0.12, t); for (const y of [0.6, 0.78]) m.box(0, y, -0.27, W, 0.12, 0.035, t); if (!o.clear) m.ball([0.3, 0.48, 0.02], 0.55, 0.1, 0.2, SNOW, 14, 0); m.ball([0, 0.9, -0.28], 0.83, 0.05, 0.045, SNOW, 14, 0);
  });
}
export function fence(m, a, b, o = {}) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.round(L / 0.34), t = { mat: MAT.plank, color: o.color ?? C.oat, same: 1, id: m.part() };
  m.at([a[0], 0, a[1]], (-Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / PI, () => { for (let i = 0; i <= n; i++) { const x = (i / n) * L; m.box(x, 0, 0, 0.11, 0.82 + 0.06 * Math.sin(i * 2.1), 0.03, t); if (i % 2) m.ball([x, 0.86, 0], 0.07, 0.05, 0.05, SNOW, 6, 0); } for (const y of [0.22, 0.6]) m.box(L / 2, y, -0.03, L, 0.07, 0.04, t); });
}
/** A background fir: a few skirts of branches and the snow they caught. */
export function fir(m, x, y, z, H, seed = 1) {
  const r = rng(seed * 31 + 7); m.at([x, y, z], r() * 360, () => {
    m.rod([0, 0, 0], [0, H * 0.2, 0], H * 0.03, H * 0.025, { mat: MAT.bark, color: C.bark }, 6);
    for (let i = 0; i < 5; i++) {
      const y0 = H * (0.1 + i * 0.165), R = H * 0.23 * (1 - i * 0.17), h = H * 0.3, s = r() * 9;
      m.sheet((u, v) => { const a = u * 2 * PI, q = 1 - Math.abs(((u * 9) % 1) * 2 - 1), k = v * R * (0.86 + 0.2 * q + 0.06 * Math.sin(a * 3 + s)); return [Math.cos(a) * k, y0 + h * (1 - v ** 0.8) - 0.05 * H * q * v * v, Math.sin(a) * k]; }, 36, 3, { mat: MAT.fir, color: i % 2 ? C.firDark : C.fir, uv: (p) => [Math.atan2(p[2], p[0]), p[1]] });
      m.sheet((u, v) => { const a = u * 2 * PI, k = v * R * (0.5 + 0.16 * Math.sin(a * 4 + s) + 0.1 * Math.sin(a * 9)); return [Math.cos(a) * k, y0 + h * (1 - (k / R) ** 0.8) + 0.02 * H * (1 - v) + 0.012 * H, Math.sin(a) * k]; }, 26, 3, SNOW);
    }
  });
}

// ---------- the tree ----------
/** One bough: a drooping stem with needled sprays. Returns points along it for things to hang from. */
function bough(m, y0, a, L, o) {
  const r = rng((a * 97 + y0 * 331) | 0), d = [Math.cos(a), 0, Math.sin(a)], s = [-d[2], 0, d[0]], droop = o.droop ?? 0.32, P = (t) => add([0, y0 + L * (0.1 * t - droop * t * t + 0.16 * t ** 5), 0], d, L * t + 0.1), id = m.part(), col = o.color, at = [];
  for (let i = 0; i < 5; i++) m.rod(P(i * 0.18), P((i + 1) * 0.18), 0.055 * (1 - i * 0.16) * (o.k ?? 1), 0.055 * (1 - (i + 1) * 0.16) * (o.k ?? 1), { mat: MAT.bark, color: C.bark, same: 1, id, cap: false }, 5);
  const spray = (p, dir, l, w, color, up = 0, mat = MAT.fir) => { // a pointed, toothed leaf of needles
    const f = norm(dir), q = norm(cross(f, [0, 1, 0])), n = o.fine ? 8 : 4, ridge = (t) => add(add(p, f, l * t), [0, 1, 0], up + 0.05 * Math.sin(PI * t) - 0.1 * l * t * t), id2 = id;
    for (const g of [-1, 1]) for (let i = 0; i < n; i++) { const t0 = i / n, t1 = (i + 1) / n, e = w * (1 - t0 * 0.72) * (0.8 + r() * 0.4), tip = add(add(ridge(Math.min(1.04, t1 + (o.fine ? 0.16 : 0.1))), q, g * e), [0, 1, 0], -0.09 * e - 0.04); m.tri(ridge(t0), ridge(t1), tip, { mat, color, id: id2 }, [0, l * t0], [0, l * t1], [e * 0.3, l * t1]); if (i < n - 1) m.tri(ridge(t1), add(ridge(t1), q, g * e * 0.35), tip, { mat, color, id: id2 }, [0, l * t1], [0.1, l * t1], [e * 0.3, l * t1]); }
  };
  const n = Math.max(4, Math.round(L * 4.6));
  for (let i = 0; i < n; i++) {
    const t = lerp(0.07, 0.95, i / (n - 1)), p = P(t), l = (0.36 + 0.34 * Math.sin(PI * Math.min(1, t * 0.9 + 0.12))) * Math.min(1.1, 0.45 + L * 0.22) * (0.85 + r() * 0.3) * (o.big ?? 1);
    for (const g of [-1, 1]) { const dir = add(add([0, -0.12 - r() * 0.12, 0], d, 0.72), s, g * (0.9 - t * 0.3)); spray(p, dir, l, 0.2 * (o.big ?? 1), mixHex(col, r() < 0.5 ? C.firPale : C.firDark, r() * 0.5)); if (!o.clear && r() < (o.snow ?? 0.5) && t > 0.3) spray(p, dir, l * 0.8, 0.13, C.snow, 0.045, MAT.snow); if (t > 0.45) at.push(add(add(p, norm(dir), l * 0.8), [0, -0.09, 0])); }
  }
  spray(P(0.93), add([0, 0.05, 0], d), 0.42, 0.15, mixHex(col, C.firPale, 0.5)); if (!o.clear) spray(P(0.9), add([0, 0.05, 0], d), 0.28, 0.1, C.snow, 0.04, MAT.snow);
  return { at, tip: add(P(1), d, 0.2), P };
}
export const HUNG = [["ball", "#a5483f"], ["disc", "#b78d5d"], ["ball", "#c9b48d"], ["bird", "#efe3cd"], ["mitten", "#7f8c9c"], ["bell", "#b9bcc0"], ["ball", "#6d5a78"], ["disc", "#a98158"], ["mitten", "#9a5a48"], ["bird", "#d8c8b0"]];
/** Things people made or had already: turned wood, knitted mittens, folded birds, old glass. */
export function ornament(m, p, k, s = 1) {
  const [t, color] = HUNG[k % HUNG.length], c = add(p, [0, -0.14 * s, 0]), at = (x, y, z) => add(c, [x * s, y * s, z * s]); m.rod(p, c, 0.006, 0.006, { color: C.timberDark }, 4);
  if (t === "ball") m.ball(at(0, -0.06, 0), 0.085 * s, 0.085 * s, 0.085 * s, { color }, s > 2 ? 28 : 10);
  if (t === "disc") m.rod(at(0, -0.08, -0.015), at(0, -0.08, 0.015), 0.09 * s, 0.09 * s, { mat: MAT.bark, color }, s > 2 ? 28 : 12);
  if (t === "bell") m.rod(at(0, -0.15, 0), c, 0.085 * s, 0.03 * s, { mat: MAT.metal, color }, s > 2 ? 24 : 10);
  if (t === "mitten") { m.ball(at(0, -0.1, 0), 0.065 * s, 0.1 * s, 0.04 * s, { color }, 10); m.ball(at(0.065, -0.08, 0), 0.03 * s, 0.05 * s, 0.03 * s, { color }, 8); m.rod(at(0, -0.035, 0), at(0, 0.02, 0), 0.055 * s, 0.055 * s, { color: C.cream }, 10); }
  if (t === "bird") { const q = { mat: MAT.paper, color, id: m.part() }; m.tri(at(-0.13, -0.05, 0), at(0.06, -0.12, 0.02), at(0.02, -0.02, 0), q); m.tri(at(0.06, -0.12, 0.02), at(0.15, -0.03, 0), at(0.02, -0.02, 0), q); m.tri(at(-0.02, -0.05, 0), at(0.04, -0.06, 0), at(-0.03, 0.06, 0.07), q); }
}
/** PLACEHOLDER. Mia's star is not designed yet. This one only proves its size, its place and that it can be read. */
export function paperStar(m, c, r = 0.13, turn = 0, tail = 0.16) {
  m.at(c, turn, () => { const id = m.part(); m.rod([0, r, 0], [0, r + tail, -0.01], 0.005, 0.005, { color: C.timber }, 4); for (let i = 0; i < 5; i++) { const a = (i / 5) * 2 * PI, at = (w, k, z = 0) => [Math.sin(w) * k, Math.cos(w) * k, z], mid = at(a, 0, r * 0.25), back = at(a, 0, -r * 0.25); for (const c of [mid, back]) { m.tri(c, at(a, r), at(a - PI / 5, r * 0.46), { mat: MAT.paper, color: C.paper, id, glow: 0.3 }); m.tri(c, at(a + PI / 5, r * 0.46), at(a, r), { mat: MAT.paper, color: C.paperShade, id, glow: 0.22 }); } } });
}
/** H = height. `open` = where this year's empty branch points, in degrees (90 = south). */
export function townTree(m, { H = 11, open = 24, lights = 1, full = 1, star = false, bulb = 1 } = {}) {
  const r = rng(4), R = H * 0.315, A = (open * PI) / 180, y0 = 1.75, hang = [], near = (a) => Math.abs(Math.atan2(Math.sin(a - A), Math.cos(a - A))), bark = { mat: MAT.bark, color: C.bark }; let n = 0;
  m.rod([0, 0, 0], [0, 1.1, 0], H * 0.036, H * 0.028, { ...bark, cap: false }, 14); m.rod([0, 1.1, 0], [0, H * 0.93, 0], H * 0.028, 0.03, { ...bark, cap: false }, 10);
  for (let i = 0; i < 6; i++) { const a = i * 1.05 + 0.3; m.rod([Math.cos(a) * 0.25, 0.3, Math.sin(a) * 0.25], [Math.cos(a) * 0.78, -0.03, Math.sin(a) * 0.78], 0.13, 0.05, bark, 7); }
  for (let i = 0; i < 14; i++) { const a = (i / 14) * 2 * PI; m.at([Math.cos(a) * 1.5, 0, Math.sin(a) * 1.5], 90 - (a * 180) / PI, () => { m.box(0, 0, 0, 0.66, 0.36, 0.3, { mat: MAT.stone, color: C.stone }); m.ball([0, 0.35, 0], 0.33, 0.08, 0.15, SNOW, 10, 0); }); }
  const tiers = Math.round(H * 1.45);
  for (let i = 0; i < tiers; i++) {
    const t = i / (tiers - 1), y = lerp(y0, H * 0.955, t ** 0.94), L = R * (1 - t) ** 0.92 * (0.93 + 0.14 * ((i * 0.618) % 1)) + 0.1, k = Math.max(6, Math.round(15 - t * 8));
    for (let j = 0; j < k; j++) { const a = ((j + (i % 2) * 0.5 + (r() - 0.5) * 0.35) / k) * 2 * PI + i * 0.4; if (i < 3 && near(a) < [0.36, 0.34, 0.2][i]) continue; hang.push(Object.assign(bough(m, y + (r() - 0.5) * 0.12, a, L * (0.9 + r() * 0.2), { color: mixHex(C.fir, C.firDark, r() * 0.6), droop: lerp(0.3, 0.12, t), snow: 0.24 + 0.2 * t, fine: i < 6 }), { a, i, t })); }
  }
  for (let j = 0; j < 7; j++) bough(m, H * (0.93 + 0.008 * j), j * 2.4, 0.5 - j * 0.045, { color: C.fir, droop: -0.9 - j * 0.25, snow: 0.5 });
  // the empty branch: longer, whole and healthy, brushed clear of snow, with nothing on it and a little quiet round it
  const e = bough(m, y0 + 0.12, A, R * 1.24, { color: mixHex(C.firPale, "#7c9468", 0.35), droop: 0.2, clear: true, k: 1.5, big: 1.3, fine: 1 });
  for (const b of hang) { const quiet = b.i < 5 && near(b.a) < 0.5 - b.i * 0.04; b.at.forEach((p) => { if (quiet) return; const x = r(); if (lights && x < 0.42 * lights) m.ball(add(p, [0, 0.03, 0]), 0.048 * bulb, 0.058 * bulb, 0.048 * bulb, lit("#ffc777"), 6); else if (x > 1 - 0.17 * full && Math.hypot(p[0], p[2]) > R * (1 - b.t) * 0.55) ornament(m, p, n++, b.t > 0.5 ? 1.25 : 1); }); }
  if (lights) for (let i = 0; i < 8; i++) { const a = (i / 8) * 2 * PI; m.spills.push({ p: [Math.cos(a) * R * 0.75, 2.4, Math.sin(a) * R * 0.75], n: norm([Math.cos(a), -0.35, Math.sin(a)]), color: [1, 0.72, 0.4], power: 0.85 * lights, r: 3.8, kind: "tree" }); }
  // the lights on the tree light the tree
  if (lights) for (const [y, k] of [[1.9, 1], [4.4, 0.75], [6.9, 0.45], [9, 0.2]]) if (y < H) for (let i = 0; i < 5; i++) { const a = ((i + y) / 5) * 2 * PI, q = R * k + 1.5; m.spills.push({ p: [Math.cos(a) * q, y + 0.7, Math.sin(a) * q], n: norm([-Math.cos(a), -0.15, -Math.sin(a)]), color: [1, 0.74, 0.44], power: 1.35 * lights, r: 2.6, kind: "tree" }); }
  if (lights) for (const s of [-1, 1]) m.spills.push({ p: add(e.P(0.7), [-Math.sin(A) * 1.3 * s, 0.9, Math.cos(A) * 1.3 * s]), n: norm([Math.sin(A) * s, -0.6, -Math.cos(A) * s]), color: [1, 0.8, 0.55], power: 0.8, r: 1.7, kind: "tree" });
  const hook = add(e.P(0.93), [0, -0.05, 0]); if (star) paperStar(m, add(hook, [0, -0.44, 0]), 0.13, 8, 0.36); return { hook, tip: e.tip, A };
}

// ---------- the bus and its stop ----------
/** A box with soft corners: the corners of a ball, pulled apart. c = centre, s = size, r = corner size. */
function roundBox(m, c, s, r, o) {
  const q = [1, 25, 45, 65, 89].map((v) => (v * PI) / 180), lon = [0, 1, 2, 3].flatMap((k) => q.map((v) => v + (k * PI) / 2)), lat = [...q.map((v) => v - PI / 2), ...q]; m.part();
  const N = (i, j) => [Math.cos(lat[j]) * Math.cos(lon[i % 20]), Math.sin(lat[j]), Math.cos(lat[j]) * Math.sin(lon[i % 20])], P = (n) => n.map((v, k) => c[k] + Math.sign(v) * (s[k] / 2 - r[k]) + v * r[k]), O = [0, 0];
  for (let i = 0; i < 20; i++) for (let j = 0; j < 9; j++) { const n = [N(i, j), N(i + 1, j), N(i + 1, j + 1), N(i, j + 1)], p = n.map(P); m.tri(p[0], p[1], p[2], o, O, O, O, n[0], n[1], n[2]); m.tri(p[0], p[2], p[3], o, O, O, O, n[0], n[2], n[3]); }
}
/** A small country bus, about forty years old. Its nose points along +x and its door is on the +z side: its right, next to the pavement. No words on it. */
export function bus(m, o = {}) {
  const L = 7.4, W = 2.25, body = { mat: MAT.metal, color: C.bus }, dark = { color: C.timberDark };
  const g = (p, q, r, s) => { m.part(); const G = { mat: MAT.glass, color: [0, 0.4, 0], glow: 0.95 }; m.tri(p, q, r, G, [0.32, 0.3], [0.68, 0.3], [0.68, 1]); m.tri(p, r, s, G, [0.32, 0.3], [0.68, 1], [0.32, 1]); }, pane = (x0, x1, y0, y1, z) => g([x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]), paneX = (x, z0, z1, y0, y1) => g([x, y0, z0], [x, y0, z1], [x, y1, z1], [x, y1, z0]);
  roundBox(m, [0, 0.98, 0], [L, 1.15, W], [0.34, 0.2, 0.28], body); roundBox(m, [-0.06, 2.0, 0], [L - 0.3, 1.45, W - 0.1], [0.45, 0.42, 0.32], { mat: MAT.metal, color: C.busTop }); m.box(0, 1.5, 0, L - 0.28, 0.07, W + 0.02, PEWTER);
  const z = W / 2 - 0.05, f = L / 2 - 0.2;
  for (const s of [-1, 1]) {
    for (let i = 0; i < 6; i++) { const x = -2.95 + i * 0.98; m.box(x, 1.61, s * z, 0.92, 0.78, 0.05, dark); pane(x - 0.41, x + 0.41, 1.66, 2.34, s * (z + 0.035)); m.rod([x - 0.41, 2.14, s * (z + 0.045)], [x + 0.41, 2.14, s * (z + 0.045)], 0.012, 0.012, dark, 4); }
    m.box(f - 0.01, 1.6, s * 0.46, 0.05, 0.8, 0.86, dark); paneX(f + 0.03, s * 0.46 - 0.38, s * 0.46 + 0.38, 1.65, 2.33); m.box(-f - 0.06, 1.66, s * 0.44, 0.05, 0.66, 0.7, dark); paneX(-f - 0.1, s * 0.44 - 0.3, s * 0.44 + 0.3, 1.71, 2.27);
    m.rod([L / 2 - 0.02, 0.95, s * 0.75], [L / 2 + 0.07, 0.95, s * 0.75], 0.17, 0.17, PEWTER, 14); m.rod([L / 2 + 0.06, 0.95, s * 0.75], [L / 2 + 0.085, 0.95, s * 0.75], 0.13, 0.13, lit("#ffe2ad"), 14); m.rod([-L / 2 - 0.03, 0.95, s * 0.85], [-L / 2 + 0.02, 0.95, s * 0.85], 0.07, 0.07, { color: "#a5483f", glow: 0.6 }, 10);
    m.box(s * (L / 2 + 0.02), 0.5, 0, 0.12, 0.13, W - 0.1, PEWTER); m.spill([L / 2 + 0.1, 0.95, s * 0.7], [1, -0.16, 0], "#ffd9a0", 1.1, 3.6); m.spill([0, 1.9, (s * W) / 2], [0, -0.7, s], C.light, 0.9, 2.6);
    for (const x of [-2.2, 2.15]) { m.rod([x, 0.42, s * (W / 2 - 0.24)], [x, 0.42, s * (W / 2 + 0.02)], 0.42, 0.42, { color: "#322c33" }, 20); m.rod([x, 0.42, (s * W) / 2], [x, 0.42, s * (W / 2 + 0.05)], 0.2, 0.16, PEWTER, 14); m.sheet((u, v) => [x + Math.cos(u * PI) * 0.54, 0.42 + Math.sin(u * PI) * 0.54, s * (W / 2 - 0.1 + 0.16 * v)], 12, 1, body); }
  }
  m.box(L / 2 + 0.01, 0.82, 0, 0.05, 0.4, 0.8, PEWTER); for (let i = 0; i < 4; i++) m.box(L / 2 + 0.04, 0.86 + i * 0.09, 0, 0.03, 0.03, 0.72, dark); m.box(f + 0.02, 2.42, 0, 0.1, 0.24, 1.2, dark); m.box(f + 0.075, 2.46, 0, 0.01, 0.16, 1.1, lit("#e9c88c"));
  const x = 2.9, q = z + 0.04; m.box(x, 0.42, z - 0.02, 0.82, 2.02, 0.1, dark); // the door
  if (o.open) { pane(x - 0.34, x + 0.34, 0.5, 2.36, q); m.box(x, 0.28, z + 0.14, 0.74, 0.07, 0.34, PEWTER); m.rod([x - 0.34, 0.9, q + 0.07], [x - 0.34, 1.9, q + 0.07], 0.018, 0.018, PEWTER, 6); m.box(x - 0.43, 0.46, z + 0.18, 0.05, 1.95, 0.38, body); m.spill([x, 1.5, W / 2 + 0.1], [0, -0.3, 1], "#ffcf8a", 1.6, 2.6); }
  else for (const s of [-1, 1]) { m.box(x + s * 0.2, 0.46, z + 0.03, 0.37, 1.94, 0.05, body); pane(x + s * 0.2 - 0.12, x + s * 0.2 + 0.12, 1.2, 2.28, q + 0.03); }
  m.sheet((u, v) => { const a = 2 * u - 1, c = 2 * v - 1; return [a * (L / 2 - 0.42), 2.69 + 0.15 * Math.sqrt(Math.max(0, (1 - a ** 8) * (1 - c ** 4))) * (0.8 + 0.3 * Math.sin(a * 5)), c * (W / 2 - 0.3)]; }, 22, 8, SNOW);
}
export function shelter(m) {
  const t = { mat: MAT.plank, color: C.timber }; for (const x of [-1.4, 1.4]) { m.box(x, 0, -0.6, 0.12, 2.35, 0.12, t); m.box(x, 0, 0.5, 0.12, 2.2, 0.12, t); m.box(x, 0.1, -0.05, 0.05, 1.1, 1, t); } m.box(0, 0.1, -0.62, 2.9, 2.1, 0.06, t);
  m.at([0, 2.25, -0.05], 0, () => { m.part(); m.quad([-1.75, 0.22, -0.85], [1.75, 0.22, -0.85], [1.75, 0, 0.85], [-1.75, 0, 0.85], { mat: MAT.shingle, color: C.roofC }); m.box(0, -0.06, 0.82, 3.5, 0.12, 0.06, t); m.sheet((u, v) => { const a = 2 * u - 1, c = 2 * v - 1; return [a * 1.74, 0.14 - c * 0.11 + 0.2 * ((1 - a ** 10) * (1 - c ** 10)) ** 0.4, c * 0.83]; }, 22, 12, SNOW); });
  m.box(0, 0.45, -0.38, 2.5, 0.06, 0.4, t); for (const x of [-1, 1]) m.box(x, 0, -0.38, 0.08, 0.45, 0.34, t); m.light([0, 1.85, 0.2], C.lamp, 1.1, 3, { kind: "lamp" }); lantern(m, [0, 1.9, -0.2], 0.5);
}
/** A round sign with a small picture of a bus, and one sheet of paper for the times. */
export function stopSign(m, x, z, turn = 90) { m.at([x, 0, z], turn, () => { m.rod([0, 0, 0], [0, 2.5, 0], 0.035, 0.035, IRON, 8); m.rod([0, 2.45, -0.02], [0, 2.45, 0.03], 0.27, 0.27, { mat: MAT.metal, color: C.bus }, 24); m.rod([0, 2.45, 0.03], [0, 2.45, 0.04], 0.21, 0.21, { color: C.busTop }, 24); m.box(0, 2.39, 0.05, 0.24, 0.13, 0.02, { color: C.bus }); for (const s of [-1, 1]) m.rod([s * 0.07, 2.38, 0.05], [s * 0.07, 2.38, 0.07], 0.03, 0.03, { color: C.timberDark }, 8); m.box(0, 1.35, 0.04, 0.3, 0.42, 0.02, { mat: MAT.paper, color: C.paper }); }); }
