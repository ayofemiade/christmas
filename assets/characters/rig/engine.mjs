// engine.mjs: line art drawn around real volumes.
//
// Every part of a character is a surface S(a, t) measured in centimetres, where `a` is the
// angle around the part (0 = front) and `t` runs along it. Nothing is drawn by hand for one
// camera. For any view the engine finds the silhouette, inks it, shades the side away from the
// light, and wraps hatching around the form. Output is plain SVG text: no images, no WebGL.
//
// Axes: x = viewer's right, y = up, z = towards the viewer when yaw is 0.
// Pen rules (one warm ink, rounded ends, wobble filter) follow the line-art-animation skill, MIT.

export const INK = "#2b211d";
export const PI = Math.PI;
export const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
export const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
export const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
export const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const len = (a) => Math.hypot(...a);
export const norm = (a) => { const l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
export const mix3 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
export function rng(seed) { let s = seed; return () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

/** Smooth curve through [x, value] keys; values may be numbers or arrays. */
export function keys(K) {
  const num = typeof K[0][1] === "number";
  return (x) => {
    const n = K.length;
    if (x <= K[0][0]) return K[0][1];
    if (x >= K[n - 1][0]) return K[n - 1][1];
    let i = 0; while (K[i + 1][0] < x) i++;
    const at = (j) => K[clamp(j, 0, n - 1)];
    const [x1, p1] = K[i], [x2, p2] = K[i + 1], [x0, p0] = at(i - 1), [x3, p3] = at(i + 2);
    const h = x2 - x1, u = (x - x1) / h, u2 = u * u, u3 = u2 * u;
    const f = (a, b, c, d) => {
      let m1 = ((c - a) / (x2 - x0 || 1)) * h, m2 = ((d - b) / (x3 - x1 || 1)) * h;
      if ((c - b) * (b - a) <= 0) m1 *= 0.15; if ((d - c) * (c - b) <= 0) m2 *= 0.15;
      return (2 * u3 - 3 * u2 + 1) * b + (u3 - 2 * u2 + u) * m1 + (3 * u2 - 2 * u3) * c + (u3 - u2) * m2;
    };
    return num ? f(p0, p1, p2, p3) : p1.map((_, k) => f(p0[k], p1[k], p2[k], p3[k]));
  };
}

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
export const tone = (c, to, t) => { const a = hex(c), b = hex(to); return "#" + a.map((v, i) => Math.round(lerp(v, b[i], t)).toString(16).padStart(2, "0")).join(""); };
const F = (n) => (Math.round(n * 100) / 100).toString();
const P2 = (p) => F(p[0]) + " " + F(p[1]);
const area = (p) => { let s = 0; for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length]; s += a[0] * b[1] - b[0] * a[1]; } return s; };
const poly = (p) => { const q = area(p) < 0 ? p.slice().reverse() : p; return "M" + q.map(P2).join("L") + "Z"; };
function hull(pts) {
  const p = pts.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const c = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const half = (arr) => { const r = []; for (const q of arr) { while (r.length > 1 && c(r[r.length - 2], r[r.length - 1], q) <= 0) r.pop(); r.push(q); } r.pop(); return r; };
  return half(p).concat(half(p.reverse()));
}

/** A round part along a path of rings {c, u, v, rx, rf, rb}: u = its side axis, v = its front axis. */
export function tubeSurface(ring) {
  return (a, t) => {
    const r = ring(t), s = Math.sin(a), k = Math.cos(a), m = r.mod ? r.mod(a) : 1;
    const z = (k > 0 ? r.rf : (r.rb ?? r.rf)) * k * m, x = r.rx * s * m;
    return [r.c[0] + r.u[0] * x + r.v[0] * z, r.c[1] + r.u[1] * x + r.v[1] * z, r.c[2] + r.u[2] * x + r.v[2] * z];
  };
}
/** Limb surface: path keys [t, point], radius keys [t, r], optional flattening. */
export function limbSurface(path, radius, ref = [0, 0, 1], flat = 1) {
  const c = keys(path), r = keys(radius);
  return tubeSurface((t) => {
    const d = norm(sub(c(Math.min(1, t + 0.02)), c(Math.max(0, t - 0.02))));
    let u = cross(d, ref); u = len(u) < 0.05 ? [1, 0, 0] : norm(u);
    const v = norm(cross(u, d)), q = r(t);
    return { c: c(t), u, v, rx: q, rf: q * flat };
  });
}
export const ballSurface = (c, rx, ry = rx, rz = rx) => (a, t) => {
  const f = (t - 0.5) * PI, k = Math.cos(f);
  return [c[0] + rx * k * Math.sin(a), c[1] + ry * Math.sin(f), c[2] + rz * k * Math.cos(a)];
};
/** Two-bone reach in space. `pole` is the direction the elbow or knee points. */
export function reach(a, b, l1, l2, pole) {
  const d0 = sub(b, a), D = Math.min(len(d0), (l1 + l2) * 0.995), d = norm(d0);
  const x = (l1 * l1 - l2 * l2 + D * D) / (2 * D), h = Math.sqrt(Math.max(0, l1 * l1 - x * x));
  return { mid: add(add(a, d, x), norm(add(pole, d, -dot(pole, d))), h), end: add(a, d, D) };
}

let uid = 0;
export class Figure {
  constructor({ yaw = 0, pitch = 5, light = [-0.52, 0.62, 0.6], far = 900, pen = 0.62, faded = 0, id } = {}) {
    Object.assign(this, { light: norm(light), far, pen, faded, parts: [], id: id ?? "f" + uid++ });
    const y = (yaw * PI) / 180, p = (pitch * PI) / 180;
    this.cy = Math.cos(y); this.sy = Math.sin(y); this.cp = Math.cos(p); this.sp = Math.sin(p);
  }
  /** The colour a face-forward plane takes in this light, so added forms sit in the same tone. */
  shadeTone(c, dir) { const l = dot(this.turn(dir), this.light); return tone(c, "#2a1b33", 0.2 * smooth(0.62, 0.1, l)); }
  turn([x, y, z]) { const X = x * this.cy + z * this.sy, Z = z * this.cy - x * this.sy; return [X, y * this.cp - Z * this.sp, Z * this.cp + y * this.sp]; }
  project(p) { const q = this.turn([p[0], p[1] - 90, p[2]]), s = this.far / (this.far - q[2]); return [q[0] * s, -(q[1] * s + 90), q[2]]; }
  normal(S, a, t) {
    const e = 0.012, t0 = clamp(t, 0.004, 0.996), p = sub(S(a + e, t0), S(a - e, t0)), q = sub(S(a, Math.min(1, t0 + e)), S(a, Math.max(0, t0 - e)));
    return norm(this.turn(cross(p, q)));
  }
  push(part, z, svg) { this.parts.push({ z, svg, part }); }

  /**
   * A solid part. Options: color, z (draw-order nudge), w (pen weight), inkT [t0, t1] limits the
   * outline to part of the length, hatch (spacing in cm, 0 = none), soft (shading blur), shade (0-1),
   * extra(fig) returns SVG drawn on top of this part and clipped to it.
   */
  solid(S, o) {
    const surfaces = Array.isArray(S) ? S : [S];
    const nT = o.nT ?? 18, nA = o.nA ?? 28, w = o.w ?? this.pen, [i0, i1] = o.inkT ?? [0, 1];
    let fill = "", ink = "", zs = 0, zn = 0; const dark = ["", ""]; let lite = "", hatch = "";
    for (const s0 of surfaces) {
      const s = o.warp ? (a, t) => s0(a, Math.pow(t, o.warp)) : s0;
      const rows = [], cam = [];
      for (let j = 0; j <= nT; j++) { const row = [], c = []; for (let i = 0; i < nA; i++) { const v = s((i / nA) * 2 * PI - PI, j / nT); c.push(this.turn(v)); const p = this.project(v); row.push(p); zs += p[2]; zn++; } rows.push(row); cam.push(c); }
      for (let j = 0; j < nT; j++) {
        const h = hull(rows[j].concat(rows[j + 1])); if (h.length < 3) continue;
        const d = poly(h); fill += d; const t = (j + 0.5) / nT, [e0, e1] = s0.ink ?? [i0, i1]; if (t >= e0 && t <= e1) ink += d;
        if (o.flatShade) continue;
        // light each strip cell, then merge neighbouring cells of equal tone into one shape
        const lit = []; for (let i = 0; i < nA; i++) {
          const k = (i + 1) % nA, A = cam[j], B = cam[j + 1], n = norm(cross(sub(add(A[k], B[k]), add(A[i], B[i])), sub(add(B[i], B[k]), add(A[i], A[k]))));
          lit.push(n[2] < -0.12 ? null : dot(n, this.light));
        }
        const runs = (test) => { let out = "", i = 0; const start = lit.findIndex((l) => !test(l)); const at = start < 0 ? 0 : start; while (i < nA) { if (!test(lit[(at + i) % nA])) { i++; continue; } let e = i; while (e < nA && test(lit[(at + e) % nA])) e++; const lo = [], up = []; for (let q = i; q <= e; q++) { lo.push(rows[j][(at + q) % nA]); up.push(rows[j + 1][(at + q) % nA]); } out += poly(lo.concat(up.reverse())); i = e; } return out; };
        dark[0] += runs((l) => l !== null && l < 0.42); dark[1] += runs((l) => l !== null && l < 0.1); lite += runs((l) => l !== null && l > 0.86);
      }
      if (o.hatch) hatch += this.hatching(s, o.hatch, o.hatchAt ?? 0.18, o.seed ?? 3);
    }
    const id = `${this.id}p${this.parts.length}`, c = o.color, sh = tone(c, "#2a1b33", 0.62), hi = tone(c, "#fff1d6", 0.55), k = o.shade ?? 1, b = o.soft ?? 1.3;
    const shift = w * 0.3;
    let g = "";
    if (w) g += `<path d="${ink}" transform="translate(${F(shift)} ${F(shift)})" fill="${INK}" stroke="${INK}" stroke-width="${F(w * 1.5)}" stroke-linejoin="round"/>`;
    g += `<path d="${fill}" fill="${c}"/><clipPath id="${id}"><path d="${fill}"/></clipPath><g clip-path="url(#${id})">`;
    if (!o.flatShade) g += `<g filter="url(#blur${b < 0.7 ? "S" : b < 2 ? "M" : "L"})"><path d="${lite}" fill="${hi}" opacity="${F(0.42 * k)}"/><path d="${dark[0]}" fill="${sh}" opacity="${F(0.34 * k)}"/><path d="${dark[1]}" fill="${sh}" opacity="${F(0.42 * k)}"/></g>`;
    if (hatch) g += `<path d="${hatch}" fill="${INK}" opacity="${o.hatchO ?? 0.42}"/>`;
    for (const d of o.shadows ?? []) g += this.cast(d);
    if (o.extra) g += o.extra(this);
    g += "</g>";
    if (o.over) g += o.over(this);
    this.push(o.name, (o.at ? this.project(o.at)[2] : zs / zn) + (o.z ?? 0), g);
    return this;
  }

  /** Many balls drawn as one inked mass (curls). A ball looks like a circle from anywhere, so this is cheap. */
  balls(list, o) {
    const w = o.w ?? this.pen, C = list.map((c) => ({ ...c, q: this.project(c.w), k: c.r })).sort((a, b) => a.q[2] - b.q[2]);
    const ring = (c, g) => `M${F(c.q[0] - c.k - g)} ${F(c.q[1])}a${F(c.k + g)} ${F(c.k + g)} 0 1 0 ${F(2 * (c.k + g))} 0a${F(c.k + g)} ${F(c.k + g)} 0 1 0 ${F(-2 * (c.k + g))} 0Z`;
    const g = `<path d="${C.map((c) => ring(c, w)).join("")}" fill="${INK}" transform="translate(${F(w * 0.3)} ${F(w * 0.3)})"/><path d="${C.map((c) => ring(c, 0)).join("")}" fill="${o.color}"/>` + C.map((c) => `<circle cx="${F(c.q[0])}" cy="${F(c.q[1])}" r="${F(c.k)}" fill="url(#ball)" opacity="${o.shade ?? 1}"/>`).join("") + (o.extra ?? "");
    this.push(o.name, o.depth, g);
  }

  /** Soft shadow from another surface, offset away from the light. */
  cast({ S, dx = 2, dy = 3, o = 0.4, nT = 10, t0 = 0, t1 = 1 }) {
    let d = ""; let prev = null;
    for (let j = 0; j <= nT; j++) { const row = []; for (let i = 0; i < 16; i++) { const p = this.project(S((i / 16) * 2 * PI, lerp(t0, t1, j / nT))); row.push([p[0] + dx, p[1] + dy]); } if (prev) { const h = hull(prev.concat(row)); if (h.length > 2) d += poly(h); } prev = row; }
    return `<path d="${d}" fill="#2a1b33" opacity="${o}" filter="url(#blurM)"/>`;
  }

  /** Hatching that wraps around the form, only where the light does not reach. */
  hatching(S, step, at, seed) {
    const r = rng(seed); let L = 0, last = this.project(S(0, 0)); for (let j = 1; j <= 12; j++) { const p = this.project(S(0, j / 12)); L += Math.hypot(p[0] - last[0], p[1] - last[1]); last = p; }
    const n = Math.max(2, Math.round(L / step)); let out = "";
    for (let j = 0; j < n; j++) {
      const t = clamp((j + 0.5 + (r() - 0.5) * 0.5) / n, 0.02, 0.98), lim = at + (r() - 0.5) * 0.28; let run = [];
      const flush = () => { if (run.length > 3) out += taper(run, 0.2, [0.1, 1]); run = []; };
      // start the sweep at the hidden side so no stroke is cut in two
      const A0 = -PI - Math.atan2(this.sy, this.cy);
      for (let i = 0; i <= 44; i++) { const a = A0 + (i / 44) * 2 * PI, m = this.normal(S, a, t); if (m[2] > 0.02 && dot(m, this.light) < lim) run.push(this.project(S(a, t))); else flush(); }
      flush();
    }
    return out;
  }

  /** A patch lying on a surface: columns a0..a1, with lower and upper edges lo(a), hi(a) in t. */
  patch(S, { a0, a1, lo, hi, nA = 40, nT = 10, lift = 1 }) {
    const on = (a, t) => { const p = S(a, t); if (lift === 1 || lift === 0) return p; const q = S(a + PI, t), c = [(p[0] + q[0]) / 2, p[1], (p[2] + q[2]) / 2]; return [c[0] + (p[0] - c[0]) * lift, p[1], c[2] + (p[2] - c[2]) * lift]; };
    let d = "", zs = 0, n = 0;
    const G = []; for (let i = 0; i <= nA; i++) { const a = lerp(a0, a1, i / nA), l = lo(a), h = hi(a); G.push(Array.from({ length: nT + 1 }, (_, j) => { const t = lerp(l, h, j / nT), p = this.project(on(a, t)); p.n = this.normal(S, a, clamp(t, 0.02, 0.98))[2]; return p; })); }
    for (let i = 0; i < nA; i++) for (let j = 0; j < nT; j++) { const q = [G[i][j], G[i + 1][j], G[i + 1][j + 1], G[i][j + 1]]; if (q[0].n + q[1].n + q[2].n + q[3].n > -0.15) { d += poly(q); zs += q[0][2]; n++; } }
    return { d, z: n ? zs / n : -999 };
  }

  /** Ink a path made of 3D points. Hidden stretches (normal facing away) are skipped. */
  stroke(pts, w, { profile = [0.25, 0.35], color = INK, o = 1, vis } = {}) {
    let out = "", run = [];
    const flush = () => { if (run.length > 1) out += taper(run, w, profile); run = []; };
    pts.forEach((p, i) => { if (!vis || vis[i]) run.push(this.project(p)); else flush(); }); flush();
    return out ? `<path d="${out}" fill="${color}" opacity="${o}"/>` : "";
  }
  /** Ink a line drawn on a surface, given [a, t] points. */
  line(S, at, w, o = {}) {
    const k = keys(at.map((p, i) => [i, p])), N = Math.max(8, at.length * 7), pts = [], vis = [];
    for (let i = 0; i <= N; i++) { const [a, t] = k((i / N) * (at.length - 1)); pts.push(S(a, t)); vis.push(this.normal(S, a, clamp(t, 0.02, 0.98))[2] > (o.edge ?? 0.06)); }
    return this.stroke(pts, w, { ...o, vis });
  }
  /** Fill a closed outline drawn on a surface. Returns "" when it faces away. */
  area(S, at, color, o = 1, extra = "") {
    const [ca, ct] = at.reduce((s, p) => [s[0] + p[0] / at.length, s[1] + p[1] / at.length], [0, 0]);
    if (this.normal(S, ca, clamp(ct, 0.02, 0.98))[2] < 0.05) return "";
    return `<path d="${poly(at.map(([a, t]) => this.project(S(a, t))))}" fill="${color}" opacity="${o}" ${extra}/>`;
  }
  /** Draw order: far parts first. */
  svg() { return this.parts.slice().sort((a, b) => a.z - b.z).map((p) => `<g data-part="${p.part ?? ""}">${p.svg}</g>`).join(""); }
}

/** A pen stroke with pressure: thin at the ends, full in the middle. */
export function taper(pts, w, [s, e]) {
  const L = [], R = [], n = pts.length;
  for (let i = 0; i < n; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, u = i / (n - 1);
    const k = (w / 2) * Math.min(lerp(s, 1, smooth(0, 0.3, u)), lerp(e, 1, smooth(0, 0.35, 1 - u)));
    L.push([pts[i][0] - (dy / l) * k, pts[i][1] + (dx / l) * k]); R.push([pts[i][0] + (dy / l) * k, pts[i][1] - (dx / l) * k]);
  }
  return poly(L.concat(R.reverse()));
}

/** Shared filters: pen wobble (values from the line-art-animation skill, scaled), blurs, paper grain. */
export const DEFS = `<radialGradient id="floor"><stop offset="0" stop-color="#2a1b33" stop-opacity=".3"/><stop offset="1" stop-color="#2a1b33" stop-opacity="0"/></radialGradient><radialGradient id="ball" cx=".34" cy=".28" r=".78"><stop offset="0" stop-color="#ffe3bd" stop-opacity=".13"/><stop offset=".38" stop-color="#ffe3bd" stop-opacity="0"/><stop offset="1" stop-color="#150b14" stop-opacity=".6"/></radialGradient>
<filter id="ink" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".16" numOctaves="2" seed="7" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale=".9" xChannelSelector="R" yChannelSelector="G"/></filter>
<filter id="blurS" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation=".5"/></filter><filter id="blurM" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="1.5"/></filter><filter id="blurL" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="3"/></filter>
<filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".7" numOctaves="3" seed="4"/><feColorMatrix values="0 0 0 0 .25  0 0 0 0 .18  0 0 0 0 .14  0 0 0 -1.1 .62"/><feComposite in2="SourceGraphic" operator="in"/></filter>`;
