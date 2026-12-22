// body.mjs: the shared anatomy. Every character is built from the same head, hands, sleeves,
// legs and boots, with their own measurements, so all six belong to one world.
import { drawHand, frame } from "./hands.mjs";
import { INK, PI, add, sub, norm, cross, dot, clamp, lerp, smooth, keys, mix3, tubeSurface, limbSurface, ballSurface, reach, tone, rng, taper } from "./engine.mjs";

const rotY = (p, a) => [p[0] * Math.cos(a) + p[2] * Math.sin(a), p[1], p[2] * Math.cos(a) - p[0] * Math.sin(a)];
const rotX = (p, a) => [p[0], p[1] * Math.cos(a) - p[2] * Math.sin(a), p[2] * Math.cos(a) + p[1] * Math.sin(a)];
const rotZ = (p, a) => [p[0] * Math.cos(a) - p[1] * Math.sin(a), p[1] * Math.cos(a) + p[0] * Math.sin(a), p[2]];
const deg = PI / 180;

export const REST = { lean: [0, 0], twist: 0, head: { yaw: 0, pitch: 0, roll: 0 }, armL: {}, armR: {}, legL: {}, legR: {}, face: {} };
export const CALM = { browL: 0, browR: 0, knit: 0, open: 1, squint: 0, smile: 0.25, mouth: 0, wide: 1, gaze: [0, 0], cheek: 0.3 };

export class Person {
  constructor(fig, C, pose = {}) {
    this.fig = fig; this.C = C;
    const p = (this.pose = { ...REST, ...pose, head: { ...REST.head, ...(C.restHead ?? {}), ...pose.head }, face: { ...CALM, ...(C.restFace ?? {}), ...pose.face } });
    const L = C.restLean ?? [0, 0]; this.lean = [p.lean[0] + L[0], p.lean[1] + L[1]];
  }
  /** Where the spine is at height y, after leaning. */
  spine(y) { const { hip, neck } = this.C, s = clamp((y - hip) / (neck - hip), 0, 1.6); const k = s * (0.55 + 0.45 * s); return [this.lean[0] * k, y - (Math.hypot(...this.lean) * 0.06) * s, this.lean[1] * k]; }
  twist(y) { const { hip, neck } = this.C; return this.pose.twist * deg * clamp((y - hip) / (neck - hip), 0, 1); }
  /** A garment from [height, half-width, front depth, back depth] rows, bottom to top. */
  garment(rows, { folds = 0, n = 7, phase = 0, flare = 0.5 } = {}) {
    const K = keys(rows.map(([y, ...r]) => [y, r])), y0 = rows[0][0], y1 = rows[rows.length - 1][0];
    const S = tubeSurface((t) => {
      const y = lerp(y0, y1, t), [rx, rf, rb] = K(y), tw = this.twist(y), hem = folds * Math.pow(1 - t, 1 + flare);
      return { c: this.spine(y), u: [Math.cos(tw), 0, -Math.sin(tw)], v: [Math.sin(tw), 0, Math.cos(tw)], rx, rf, rb, mod: hem ? (a) => 1 + hem * (Math.cos(a * n + phase + Math.sin(a * 2) * 0.7) * 0.7 + Math.cos(a * (n - 3) - phase) * 0.3) : null };
    });
    S.y = (y) => (y - y0) / (y1 - y0); return S;
  }

  // ---------- head ----------
  head() {
    const { fig, C } = this, h = C.head, hh = h.h / 2, W = h.w / 2, D = h.d / 2, j = h.jaw ?? 1, chin = h.chin ?? 1, ch = h.cheek ?? 1;
    const rx = keys([[-1, 0.1], [-0.95, 0.3 * j], [-0.8, 0.56 * j], [-0.55, 0.8 * lerp(1, j, 0.7)], [-0.22, 0.95 * ch], [0.15, 1], [0.5, 0.93], [0.78, 0.7], [0.93, 0.42], [1, 0.08]]);
    const rf = keys([[-1, 0.3], [-0.95, 0.66 * chin], [-0.8, 0.83 * chin], [-0.55, 0.84], [-0.3, 0.88], [0, 0.84], [0.22, 0.9], [0.5, 0.86], [0.78, 0.64], [0.93, 0.36], [1, 0.06]]);
    const rb = keys([[-1, 0.0], [-0.8, 0.05], [-0.5, 0.4], [-0.2, 0.78], [0.15, 1], [0.5, 0.97], [0.78, 0.72], [0.93, 0.42], [1, 0.08]]);
    const q = this.pose.head, base = this.spine(C.neck + 3), yaw = q.yaw * deg + this.twist(C.neck) ;
    const pivot = [0, -hh * 0.95, -D * 0.27];
    const centre = add(base, [0, C.H - hh * (C.headK ?? 1.1) - (C.neck + 3), h.fwd ?? 1.5]);
    const K = (this.k = C.headK ?? 1.1), world = (p) => { let r = sub(p.map((v) => v * K), pivot); r = rotX(r, -(q.pitch) * deg * -1); r = rotZ(r, -q.roll * deg); r = rotY(r, yaw); return add(add(r, pivot), centre); };
    this.world = world; this.hc = centre;
    const local = (a, t, k = 1) => { const y = 2 * t - 1, s = Math.sin(a), c = Math.cos(a); return [rx(y) * W * s * k, y * hh * (k > 1 ? lerp(1, k, 0.8) : 1), (c > 0 ? rf(y) : rb(y)) * D * c * k]; };
    const S = (a, t) => world(local(a, t)); this.S = S; this.local = local;
    this.shell = (k) => (a, t) => world(local(a, t, k));
    /** Face position: x and y in cm from the head's centre -> surface coordinates. */
    const A = (x, y) => [Math.asin(clamp(x / (rx(y / hh) * W), -1, 1)), (y / hh + 1) / 2]; this.A = A;
    const at = (x, y, out = 0) => { const [a, t] = A(x, y), p = local(a, t); return world([p[0], p[1], p[2] + out]); }; this.at = at;
    this.hh = hh;
    // neck
    const n0 = this.spine(C.neck - 2), n1 = world([0, -hh * 0.45, -D * 0.22]);
    fig.solid(limbSurface([[0, n0], [1, n1]], [[0, C.neckR * 1.12], [0.5, C.neckR], [1, C.neckR]]), { name: "neck", color: C.skin, nT: 6, at: this.spine(C.neck), z: C.neckZ ?? -3.6, hatch: 1.5, shadows: [{ S, dx: 1, dy: 3.2, o: 0.5 }] });
    // ears sit behind the cheeks
    for (const s of [1, -1]) {
      const e = h.ear ?? 1, c = world([s * W * 0.985, -hh * 0.06, -D * 0.1]), up = norm(sub(world([0, 1, 0]), world([0, 0, 0]))), out = norm(sub(world([s, 0, -0.55]), world([0, 0, 0]))), fw = norm(cross(up, out));
      const E = (a, t) => { const f = (t - 0.5) * PI, k = Math.cos(f); return [0, 1, 2].map((i) => c[i] + K * (up[i] * 3.1 * e * Math.sin(f) + fw[i] * 1.75 * e * k * Math.sin(a) + out[i] * (1.1 * k * Math.cos(a) + 0.5))); };
      fig.solid(E, { name: "ear", color: C.skin, at: centre, z: fig.project(c)[2] > fig.project(centre)[2] - 3 && Math.abs(fig.turn(sub(c, centre))[2]) > 3 ? 11 : 8.5, w: 0.45, nT: 10, nA: 16, soft: 0.5, extra: (f) => f.line(E, [[-0.9, 0.35], [-0.7, 0.7], [0.4, 0.8], [0.9, 0.6], [0.2, 0.4]], 0.35, { o: 0.7, edge: -0.2 }) });
    }
    fig.solid(S, { name: "head", color: C.skin, nT: 34, nA: 44, hatch: C.faceHatch ?? 1.25, hatchAt: -0.05, hatchO: 0.3, soft: 1.5, shade: 0.8, at: centre, z: 10, shadows: this.headShadows ?? [], extra: () => this.features() });
    this.nose();
  }

  nose() {
    const { fig, C } = this, n = C.nose, at = this.at, y = n.y ?? -this.hh * 0.22, d = n.len, o = n.out, w = n.w * this.k * 0.92;
    const tip = at(0, y, o * 0.6), L = at(-w * 0.46, y - 0.12, 0.05), R = at(w * 0.46, y - 0.12, 0.05), top = at(0, y + d, -0.5), mid = at(n.bend ?? 0, y + d * 0.45, o * 0.42);
    const face = norm(sub(at(0, y, 1), at(0, y, 0)));
    const zc = fig.project(add(this.hc, face, 3))[2], vis = fig.turn(face)[2] > -0.35; if (!vis) return;
    const z = fig.project(this.hc)[2] - fig.project(tip)[2] + 12;
    const col = n.blush ? tone(C.skin, n.blush, 0.28) : C.skin;
    fig.solid([ballSurface(L, w * 0.26, w * 0.26, w * 0.3), ballSurface(R, w * 0.26, w * 0.26, w * 0.3), ballSurface(tip, w * 0.4, w * 0.36, w * 0.34)], { name: "nose", color: col, w: n.ink ?? 0.4, inkT: [0, n.arc ?? 0.42], nT: 8, nA: 16, soft: 0.5, shade: 0.75, z });
    fig.solid(limbSurface([[0, top], [0.5, mid], [1, tip]], [[0, w * 0.2], [0.5, w * 0.33], [1, w * 0.4]], [0, 0, 1], 0.8), { name: "bridge", color: fig.shadeTone(col, face), w: 0, nT: 8, nA: 14, soft: 1, shade: n.form ?? 0.3, z: z + 0.5, at: tip });
    // when the head turns, ink the far edge of the nose
    const side = fig.turn(face)[0]; if (Math.abs(side) < 0.2) return;
    const s = Math.sign(side), e = [0.15, 0.4, 0.7, 1].map((t, i) => { const q = fig.project(t < 0.5 ? mix3(top, mid, t * 2) : mix3(mid, tip, t * 2 - 1)); return [i, [q[0] + s * w * lerp(0.2, 0.4, t), q[1], 0]]; }), K = keys(e);
    fig.push("nose line", zc + 30, `<path d="${taper(Array.from({ length: 13 }, (_, i) => K(i / 4)), n.ink ? n.ink * 1.5 : 0.55, [0.05, 0.9])}" fill="${INK}" opacity="${smooth(0.2, 0.5, Math.abs(side)).toFixed(2)}"/>`);
    
  }

  features() {
    const { fig, C, S, A } = this, e = C.eye, x = this.pose.face; let g = "";
    const P = (px, py) => A(px, py), ln = (pts, w, o) => fig.line(S, pts.map(([a, b]) => P(a, b)), w, o);
    // cheeks
    for (const s of [1, -1]) { const R = []; for (let i = 0; i < 18; i++) { const a = (i / 18) * 2 * PI; R.push(P(s * e.gap * 1.22 + Math.cos(a) * 2.5, e.y - 4.3 + Math.sin(a) * 1.7)); } g += fig.area(S, R, C.blush, 0.2 + 0.35 * x.cheek, 'filter="url(#blurM)"'); }
    // lines of age and character, drawn lightly
    for (const l of C.lines ?? []) for (const s of l.one ? [1] : [1, -1]) g += ln(l.p.map(([a, b]) => [a * s, b]), l.w ?? 0.3, { o: l.o ?? 0.5, profile: [0.1, 0.1] });
    for (const [a, b] of C.freckles ?? []) g += fig.area(S, [0, 1, 2, 3, 4, 5].map((i) => P(a + Math.cos(i) * 0.17, b + Math.sin(i) * 0.17)), C.freckleColor, 0.55);
    // eyes
    for (const s of [1, -1]) {
      const cx = s * e.gap, cy = e.y, o = clamp(x.open, 0.02, 1.35), w = e.w / 2, up = (e.h * 0.56) * o, dn = e.h * 0.44 * Math.min(1, o + 0.25) * (1 - x.squint * 0.75), tilt = (e.tilt ?? 0.18);
      const U = [], D = []; const N = 14;
      for (let i = 0; i <= N; i++) { const u = (i / N) * 2 - 1, k = Math.pow(1 - Math.abs(u) ** 2.2, 0.62); U.push([cx + s * u * w, cy + up * k + u * tilt]); D.push([cx + s * u * w, cy - dn * k + u * tilt]); }
      if (o > 0.12) {
        const ring = U.concat(D.slice(1, -1).reverse()).map(([a, b]) => P(a, b)), id = `${fig.id}e${s + 1}`, ds = ring.map(([a, t]) => fig.project(S(a, t)));
        if (fig.normal(S, ...P(cx, cy))[2] > 0.08) {
          const d = "M" + ds.map((p) => p[0].toFixed(2) + " " + p[1].toFixed(2)).join("L") + "Z", gx = cx + x.gaze[0] * w * 0.42, gy = cy + x.gaze[1] * e.h * 0.2 + 0.06;
          const disc = (r, ox = 0, oy = 0) => Array.from({ length: 20 }, (_, i) => P(gx + ox + Math.cos((i / 20) * 2 * PI) * r, gy + oy + Math.sin((i / 20) * 2 * PI) * r));
          g += `<clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="#f6ead9"/><g clip-path="url(#${id})">` + fig.area(S, disc(e.iris), C.eyeColor) + fig.area(S, disc(e.iris * 0.62), "#1c1311") + fig.area(S, disc(e.iris * 0.27, -e.iris * 0.36, e.iris * 0.42), "#ffe9c4") + fig.area(S, disc(e.iris * 0.12, e.iris * 0.36, -e.iris * 0.34), "#ffe9c4", 0.7) + `<path d="${d}" fill="none" stroke="#2a1b33" stroke-width="1" opacity=".22" transform="translate(.2 .5)"/></g>`;
          g += ln(D.slice(3, -2), 0.26, { o: 0.6, profile: [0.1, 0.3], edge: 0 });
        }
      }
      const lid = U.map((p) => [p[0], p[1]]); const last = lid[lid.length - 1]; lid.push([last[0] + s * 0.28, last[1] - (o < 0.2 ? 0.1 : 0.16)]);
      g += ln(lid, e.lid ?? 0.62, { profile: [0.35, 0.3], edge: 0 });
      if (o > 0.3) g += ln(U.slice(2, -1).map(([a, b]) => [a, b + (e.crease ?? 0.75)]), 0.26, { o: 0.5, profile: [0.1, 0.1], edge: 0 });
      if (x.squint > 0.3) g += ln([[cx - s * w * 0.7, cy - e.h * 0.62], [cx, cy - e.h * 0.78], [cx + s * w * 0.8, cy - e.h * 0.5]], 0.26, { o: 0.45 });
      // brows do most of the acting
      const b = C.brow, r = s > 0 ? x.browL : x.browR, by = cy + b.y + r * 1.3, k = x.knit;
      g += ln([[cx - s * b.w * 0.55, by - k * 0.9 + (b.inn ?? 0)], [cx - s * b.w * 0.05, by + b.arch + r * 0.25], [cx + s * b.w * 0.6, by - 0.25 + (b.out ?? 0) + k * 0.1]], b.t, { color: C.browColor, profile: [0.75, 0.25], edge: -0.05 });
      if (k > 0.35) g += ln([[s * 0.55, by + 0.3], [s * 0.4, by - 1.2]], 0.28, { o: 0.45 });
    }
    // mouth
    const m = C.mouth, my = m.y, mw = (m.w / 2) * x.wide * (1 + 0.16 * x.smile), c = x.smile * 1.05;
    const top = [], bot = []; for (let i = 0; i <= 10; i++) { const u = (i / 10) * 2 - 1; top.push([u * mw, my + c * (u * u - 0.35) - 0.12 * (1 - Math.abs(u)) * (m.bow ?? 1)]); bot.push([u * mw, my + c * (u * u - 0.35) - x.mouth * 2.1 * Math.pow(1 - u * u, 0.6)]); }
    if (x.mouth > 0.08) {
      g += fig.area(S, top.concat(bot.slice(1, -1).reverse()).map(([a, b]) => P(a, b)), "#4a1f22");
      if (x.smile > 0.2 && x.mouth > 0.2) g += fig.area(S, top.slice(2, -2).concat(top.slice(2, -2).map(([a, b]) => [a * 0.96, b - 0.42 * Math.min(1, x.mouth * 2)]).reverse()).map(([a, b]) => P(a, b)), "#f6ead9");
      g += ln(bot, 0.3, { o: 0.8 });
    }
    g += ln(top, 0.5, { profile: [0.5, 0.5] });
    g += ln([[-mw * 0.38, my - 1.35 - x.mouth * 2 - c * 0.3], [0, my - 1.5 - x.mouth * 2 - c * 0.35], [mw * 0.38, my - 1.35 - x.mouth * 2 - c * 0.3]], 0.28, { o: 0.45, color: C.lip ?? INK });
    if (x.smile > 0.45) for (const s of [1, -1]) g += ln([[s * (mw + 0.5), my + c * 0.65 + 0.75], [s * (mw + 0.85), my + c * 0.65], [s * (mw + 0.5), my + c * 0.65 - 0.8]], 0.26, { o: 0.5 });
    return g;
  }

  // ---------- hair ----------
  /** Hair that lies on the scalp: hairline given as [angle, height -1..1] keys, 0 = front. */
  scalp(k, line, color, { nA = 64, strands = 0, sw = 0.28, z = 0.6, w, name = "hair", seed = 5, wave = 0, top: crown = 0.998 } = {}) {
    const { fig } = this, S = this.shell(k), K = keys(line), lo = (a) => (K(Math.abs(a)) + 1) / 2, r = rng(seed);
    const p = fig.patch(S, { a0: -PI, a1: PI, lo, hi: () => crown, nA, nT: 12 }); if (!p.d) return S;
    let x = ""; for (let i = 0; i < strands; i++) { const a = -PI + ((i + r() * 0.7) / strands) * 2 * PI, b = lo(a), q = []; const top = lerp(0.82, 0.97, r()); for (let j = 0; j <= 5; j++) q.push([a + Math.sin(j * 1.4 + i) * wave, Math.min(crown, lerp(b + r() * 0.04, top, j / 5))]); x += fig.line(S, q, sw, { o: 0.5, profile: [0.1, 0.1] }); }
    this.flatPart(p.d, color, { z: fig.project(this.hc)[2] + 12 + z, extra: x, name, w, shadeOf: S }); return S;
  }
  /** Ink and fill an already projected patch, shaded by the surface it lies on. */
  flatPart(d, color, { z, extra = "", name, w = this.fig.pen, shadeOf, hatch = 0, soft = 1.3, shadows = [], ink = true, o = 1 }) {
    const { fig } = this, id = `${fig.id}q${fig.parts.length}`; let g = "";
    if (ink) g += `<path d="${d}" transform="translate(${(w * 0.3).toFixed(2)} ${(w * 0.3).toFixed(2)})" fill="${INK}" stroke="${INK}" stroke-width="${(w * 1.5).toFixed(2)}" stroke-linejoin="round"/>`;
    g += `<clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="${color}" stroke="${color}" stroke-width=".12" opacity="${o}"/><g clip-path="url(#${id})">`;
    if (shadeOf) { const tmp = { ...fig, parts: [], id: id + "s" }; Object.setPrototypeOf(tmp, Object.getPrototypeOf(fig)); tmp.solid(shadeOf, { color, w: 0, nT: 22, nA: 32, soft, hatch }); g += tmp.parts[0].svg; }
    for (const s of shadows) g += fig.cast(s);
    fig.push(name, z, g + extra + "</g>");
  }
  /** Curls or cropped texture: balls scattered on the scalp, inked as one scalloped mass. */
  curls(list, color, { z = 0, name = "curls", curl = 0.36, seed = 9, light = 0.7 } = {}) {
    const { fig } = this, r = rng(seed), hz = fig.project(this.hc)[2];
    const groups = { back: [], front: [] };
    for (const c of list) { const p = this.world(c.p), q = fig.project(p); groups[q[2] > hz + (c.split ?? -2) && !c.back ? "front" : "back"].push({ ...c, r: c.r * this.k, w: p, q }); }
    for (const [k, G] of Object.entries(groups)) {
      if (!G.length) continue; G.sort((a, b) => a.q[2] - b.q[2]);
      let x = "";
      for (const c of G) { const R = c.r, a0 = r() * 6.28, t = []; for (let i = 0; i <= 12; i++) { const a = a0 + i * 0.36, d = R * (0.86 - i * 0.045); t.push([c.q[0] + Math.cos(a) * d, c.q[1] + Math.sin(a) * d]); } x += `<path d="M${t.map((p) => p[0].toFixed(2) + " " + p[1].toFixed(2)).join("L")}" fill="none" stroke="${r() < light * 0.5 ? tone(color, "#ffd9a8", 0.35) : INK}" stroke-width="${curl}" stroke-linecap="round" opacity=".6"/>`; }
      fig.balls(G, { name, color, extra: x, shade: 0.9, depth: hz + (k === "front" ? 17 + z : -1.8) });
    }
  }
  /** One lock of hair along head-local points. */
  lock(pts, rad, color, { z = 1, lines = 2, w = 0.5, flat = 0.7, at } = {}) {
    const { fig } = this, P = pts.map((p) => this.world(p)), n = P.length - 1, S = limbSurface(P.map((p, i) => [i / n, p]), rad.map((r, i) => [i / (rad.length - 1), r * this.k]), norm(sub(P[0], this.hc)), flat);
    fig.solid(S, { name: "lock", color, nT: 12, nA: 14, w, soft: 0.6, at: at ?? P[Math.floor(P.length / 2)], z, extra: () => Array.from({ length: lines }, (_, i) => fig.line(S, [[-0.5 + i * 0.6, 0.06], [-0.3 + i * 0.5, 0.5], [-0.1 + i * 0.2, 0.94]], 0.28, { o: 0.5, edge: -1 })).join("") });
  }

  /** A soft roll around the neck: a hood, collar or scarf. R(phi) = {r: [x, z], y, w, h}; phi 0 = front. */
  roll(R, { color, name = "roll", extra, hatch = 1.2, z = 6, shadows = [], soft = 1.2, w, zFar = -1.9 }) {
    const { fig } = this, cam = Math.atan2(-fig.sy, fig.cy);
    const S = (a, t) => { const f = t * 2 * PI - PI, q = R(f), c = this.spine(q.y), tw = this.twist(q.y), m = f + tw, cr = Math.cos(a) * q.w, up = Math.sin(a) * q.h; const d = [Math.sin(m) * q.r[0], 0, Math.cos(m) * q.r[1]], n = norm(d); return [c[0] + d[0] + n[0] * cr, c[1] + up, c[2] + d[2] + n[2] * cr]; };
    for (const near of [0, 1]) { const m = cam + (near ? 0 : PI), H = (a, t) => S(a, (m + (t - 0.5) * PI * 1.12 + PI) / (2 * PI)); fig.solid(H, { name, color, nT: 26, nA: 16, hatch, soft, w, at: this.spine(R(0).y), z: near ? z : zFar, shadows: near ? shadows : [], extra: near && extra ? () => extra(S, H) : undefined }); }
    return S;
  }

  // ---------- arms and hands ----------
  shoulder(s) { const { C } = this, y = C.shoulderY, c = this.spine(y), tw = this.twist(y), w = (C.shoulderW - C.armR * 0.36) * s, up = (s > 0 ? this.pose.armL.lift : this.pose.armR.lift) ?? 0; return [c[0] + Math.cos(tw) * w, c[1] - C.armR * 0.62 + up, c[2] - Math.sin(tw) * w]; }
  /**
   * An arm: upper sleeve, lower sleeve and hand. The two halves are separate forms, ordered by which is
   * nearer, so a forearm coming towards us is drawn in front of its own sleeve.
   */
  arm(s, { color, r, cuff = 0, cuffColor, bare = 0, lines, hatch = 1.7, sleeveEnd = 1, pattern, z = 4 }) {
    const { fig, C } = this, q = (s > 0 ? this.pose.armL : this.pose.armR) ?? {}, a = this.shoulder(s), [l1, l2] = C.arm;
    if (!q.to && fig.turn([0, 0, 1])[2] > 0) z += C.restZ ?? 0; // from the front, a hanging arm clears an apron as one piece
    const target = q.to ?? [a[0] + s * (C.hangOut ?? 5), a[1] - (l1 + l2) * 0.97, a[2] + 5];
    const { mid, end } = reach(a, target, l1, l2, q.pole ?? [s * 0.6, -0.15, -1]), low = norm(sub(end, mid));
    // a wrist bends about 60 degrees at most
    let dir = norm(q.dir ?? low); const bend = Math.acos(clamp(dot(dir, low), -1, 1)), most = 60 * deg; if (bend > most) dir = norm(mix3(low, dir, Math.sin(most) / (Math.sin(most) + Math.sin(Math.max(0.01, bend - most)))));
    const A = frame(s, dir, q.thumb ?? [-s * 0.25, 0, 1]);
    const ua = norm(sub(mid, a)), P = [[0, add(add(a, ua, -r[0] * 0.42), [-s * r[0] * 0.3, 0, 0])], [0.04, add(add(a, ua, -r[0] * 0.2), [-s * r[0] * 0.16, 0, 0])], [0.1, add(a, ua, r[0] * 0.25)], [0.24, mix3(a, mid, 0.38)], [0.42, mix3(a, mid, 0.86)], [0.5, add(mid, norm(sub(mid, mix3(a, end, 0.5))), -r[2] * 0.12)], [0.58, mix3(mid, end, 0.16 * sleeveEnd)], [0.78, mix3(mid, end, 0.56 * sleeveEnd)], [1, mix3(mid, end, sleeveEnd)]];
    const S = limbSurface(P, [[0, r[0] * 0.3], [0.04, r[0] * 0.74], [0.1, r[0] * 0.97], ...r.slice(1).map((v, i) => [0.24 + (0.76 * i) / (r.length - 2), v])]); this[s > 0 ? "sleeveL" : "sleeveR"] = S;
    const part = (t0, t1) => (an, t) => S(an, lerp(t0, t1, t)), depth = (p) => fig.project(p)[2], front = depth(mix3(mid, end, 0.6 * sleeveEnd)) > depth(mix3(a, mid, 0.4));
    const reachOut = mix3(mid, end, 0.35), zAt = !q.to && depth(end) > depth(a) ? end : depth(reachOut) > depth(a) ? reachOut : mix3(a, mid, 0.6), zs = depth(zAt) + z;
    const axis = fig.turn(low)[2], ahead = axis > 0.02;
    // cloth folds at the inside of a bent elbow; a straight arm only has loose wrinkles
    const crook = Math.acos(clamp(dot(ua, low), -1, 1)), core = mix3(S(0, 0.5), S(PI, 0.5), 0.5), hollow = norm(sub(mix3(a, end, 0.5), mid));
    let inner = 0, best = -9; for (let i = 0; i < 36; i++) { const v = (i / 36) * 2 * PI - PI, d = dot(sub(S(v, 0.5), core), hollow); if (d > best) { best = d; inner = v; } }
    const creases = [[[inner - 0.95, 0.5], [inner - 0.3, 0.49], [inner + 0.35, 0.5]], [[inner - 0.2, 0.455], [inner + 0.4, 0.45], [inner + 1, 0.47]], [[inner - 0.55, 0.555], [inner + 0.1, 0.55], [inner + 0.7, 0.565]]];
    const cut = 0.56, join = 0.44, marks = crook > 0.75 ? creases : lines ?? [[[0.3, 0.47], [0.8, 0.5], [1.3, 0.46]], [[-0.7, 0.53], [-0.1, 0.55], [0.6, 0.51]], [[-0.4, 0.43], [0.2, 0.46]]];
    const look = { name: "sleeve", color, at: zAt, hatch, nA: 30, shadows: this.armShadows?.(s) ?? [], extra: () => (pattern ? pattern(S, s) : "") + marks.map((l) => fig.line(S, l, 0.38, { o: 0.6, profile: [0.1, 0.2] })).join("") };
    // whichever half is in front leaves its elbow end uninked, so the two read as one sleeve
    fig.solid(part(0, cut), { ...look, z: front ? z - 0.05 : z, nT: 18, warp: 1.3, seed: 11 + s, inkT: front ? [0, 1] : [0, 0.82] });
    // seen from behind, the sleeve goes into its cuff, so it stops short and is drawn over it
    fig.solid(part(join, cuff && !ahead ? 1 - cuff * 0.85 : 1), { ...look, z: front ? z : z - 0.05, nT: 16, seed: 13 + s, inkT: front ? [0.2, 1] : [0, 1], shadows: [] });
    const mouth = (k) => Array.from({ length: 24 }, (_, n) => { const e = S((n / 24) * 2 * PI, 1), m = mix3(e, S((n / 24) * 2 * PI + PI, 1), 0.5); return add(m, sub(e, m), k); });
    if (cuff) { const B = (an, t) => { const u = lerp(1 - cuff, 1, t), p = S(an, u), m = mix3(p, S(an + PI, u), 0.5); return add(m, sub(p, m), 1.1); }; fig.solid(B, { name: "cuff", color: cuffColor ?? color, nT: 5, at: zAt, z: ahead ? z + 0.1 : z - 0.07, soft: 0.6 }); }
    if (ahead) { const O = mouth(cuff ? 1 : 0.92); this.flat(O, tone(cuffColor ?? color, "#2a1b33", 0.6), { w: 0.34, z: zs + 0.15 - O.reduce((t, e) => t + depth(e) / 24, 0), name: "cuff opening" }); }
    // the hand starts just inside the sleeve when it points away, and at its mouth when it comes towards us
    const wrist = bare ? end : add(end, low, ahead ? 0.2 : -0.6), inside = mix3(mid, end, sleeveEnd + (ahead ? 0.01 : -0.1));
    drawHand(fig, C, s, wrist, A, q, z, { depth: zs + (ahead ? 0.15 : -0.07), ahead }, bare ? [inside, C.wrist * 1.36] : null);
    return { end, dir, palm: A.n, thumb: A.t, z: zs };
  }

  // ---------- legs ----------
  leg(s, { color, r, boot, bootColor, sole = "#4a3328", shaft = 0, toe = 1, lines = [], z = -30, lace, hatch = 1.7, turnup }) {
    const { fig, C } = this, q = (s > 0 ? this.pose.legL : this.pose.legR) ?? {}, f = q.at ?? [s * C.stance, 0, 0], k = C.foot, out = (q.out ?? 12) * s * deg, lift = q.lift ?? 0;
    const hip = [s * C.hipW * 0.52 + this.spine(C.hip)[0], C.hip, 0], ank = [f[0], f[1] + 8 * k + lift, f[2] - 2 * k], dir = [Math.sin(out), 0, Math.cos(out)], { mid } = reach(hip, ank, (C.hip - 8 * k) * 0.503, (C.hip - 8 * k) * 0.503, add(dir, [s * 0.1, 0, 0]));
    const S = limbSurface([[0, hip], [0.5, mid], [0.97, ank], [1, add(ank, [0, -1.5, 0])]], r.map((v, i) => [i / (r.length - 1), v]));
    fig.solid(S, { name: "leg", color, at: mid, z, hatch, nT: 18, extra: () => lines.map((l) => fig.line(S, l, 0.36, { o: 0.55 })).join("") });
    // boot: a sole, a foot and a shaft, inked as one
    const heel = add(ank, dir, -4.6 * k), pitch = q.pitch ?? 0, ty = (x) => Math.max(0, x) * -pitch * 0.02;
    const foot = (dy, g) => tubeSurface((t) => { const x = lerp(0, 25 * k * toe, t), w = keys([[0, 2.6], [0.06, 3.8], [0.3, 3.9], [0.65, 5], [0.88, 4.6], [0.97, 3.2], [1, 1.2]])(t) * k * g, h = keys([[0, 3], [0.06, 4.6], [0.3, 5.4], [0.6, 3.9], [0.88, 3.1], [0.97, 2.1], [1, 0.8]])(t) * k; const c = add(heel, dir, x); return { c: [c[0], f[1] + lift + dy + h + ty(x), c[2]], u: [dir[2], 0, -dir[0]], v: [0, 1, 0], rx: w, rf: h, rb: h }; });
    const foots = foot(1.3 * k, 1), so = tubeSurface((t) => { const x = lerp(-0.4, 25.6 * k * toe, t), w = keys([[0, 2.4], [0.05, 4], [0.3, 4], [0.65, 5.3], [0.88, 4.9], [0.97, 3.4], [1, 1.2]])(t) * k, c = add(heel, dir, x); return { c: [c[0], f[1] + lift + 1.5 * k + ty(x), c[2]], u: [dir[2], 0, -dir[0]], v: [0, 1, 0], rx: w, rf: 1.5 * k }; });
    const fz = { at: mid, z: z + (shaft ? 0.4 : -0.3) };
    fig.solid(so, { name: "sole", color: sole, nT: 16, nA: 18, w: 0.5, soft: 0.6, ...fz, z: fz.z - 0.1 });
    const parts = [foots]; const shS = shaft ? limbSurface([[0, add(ank, [0, -2.5 * k, 0])], [1, mix3(ank, mid, shaft / (C.hip * 0.5))]], [[0, boot[0]], [0.5, boot[1]], [1, boot[2]]]) : null; if (shS) parts.push(shS);
    fig.solid(parts, { name: "boot", color: bootColor, nT: 16, nA: 20, soft: 0.9, hatch: 1.5, ...fz, extra: () => { let g = fig.line(foots, [[-1.1, 0.3], [-0.5, 0.42], [0.5, 0.42], [1.1, 0.3]], 0.34, { o: 0.6, edge: -0.2 }); g += fig.line(foots, [[-1.4, 0.7], [-0.6, 0.72], [0.6, 0.72], [1.4, 0.7]], 0.3, { o: 0.4, edge: -0.2 }); if (shS) for (const t of [0.35, 0.6, 0.82]) if (lace) g += fig.line(shS, [[-0.45, t], [0, t + 0.04], [0.45, t]], 0.5, { color: lace }); return g; } });
    if (turnup) { const T = (a, t) => { const u = lerp(0.9, 0.975, t), p = S(a, u), c = mix3(p, S(a + PI, u), 0.5); return add(c, sub(p, c), 1.12); }; fig.solid(T, { name: "turnup", color: turnup, nT: 5, ...fz, z: z + 0.3, soft: 0.6 }); }
  }

  /** A flat paper or cloth shape from 3D points. */
  flat(pts, color, { z = 0, w = 0.5, extra = "", name = "flat", shade = 0 } = {}) {
    const Q = pts.map((p) => this.fig.project(p)), d = "M" + Q.map((p) => p[0].toFixed(2) + " " + p[1].toFixed(2)).join("L") + "Z";
    this.fig.push(name, Q.reduce((s, p) => s + p[2], 0) / Q.length + z, `<path d="${d}" fill="${shade ? tone(color, "#2a1b33", shade) : color}" stroke="${INK}" stroke-width="${w}" stroke-linejoin="round"/>${extra}`);
  }
}
export { deg, rotX, rotY, rotZ };
