// star.mjs: studies for Mia's paper star. Drawn in units where a point is about 100 from the middle, y down.
// The owner chose the tucked star on 19 December 2026. The other ways, papers, pens and threads are kept for the study boards.
import { rng } from "../../environments/rig/mesh.mjs";
const INK = "#2b211d", F = (n) => n.toFixed(2), PI = Math.PI, pt = (a, r) => [Math.sin(a) * r, -Math.cos(a) * r], mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const poly = (p) => "M" + p.map((q) => F(q[0]) + " " + F(q[1])).join("L") + "Z";

export const PAPERS = {
  school: { name: "Squared school paper", face: "#fdf6e6", dark: "#e0cda9", back: "#f5e9d0", grid: "#8fb0c9" },
  plain: { name: "Plain drawing paper", face: "#faf1dd", dark: "#dac8a6", back: "#efe2c6" },
  bakery: { name: "Baker's wrapping paper", face: "#e9d3ad", dark: "#c4a577", back: "#dcc194", fleck: "#a9824f" },
};
export const PENS = { pencil: { name: "Soft pencil", c: "#4b464c", w: 1.9, o: 0.85 }, felt: { name: "Blue felt pen", c: "#2f4272", w: 2.9, o: 0.95 }, crayon: { name: "Red crayon", c: "#b23a35", w: 4, o: 0.95, rough: 1 } };
export const THREADS = { wool: { name: "Red wool", c: "#a8322f", w: 3.6 }, string: { name: "Kitchen string", c: "#c9b48c", w: 2.8 }, cotton: { name: "Sewing thread", c: "#5d4a52", w: 1.2 } };

// ---------- the writing: drawn letter by letter, never a font ----------
const G = { T: [0.74, [[0, -0.95], [0.7, -1]], [[0.36, -0.97], [0.33, 0]]], h: [0.54, [[0.08, -1], [0.06, 0]], [[0.07, -0.35], [0.22, -0.58], [0.42, -0.5], [0.44, 0]]], e: [0.52, [[0.06, -0.3], [0.44, -0.33], [0.4, -0.55], [0.2, -0.6], [0.04, -0.35], [0.1, -0.05], [0.28, 0.02], [0.46, -0.1]]], r: [0.42, [[0.08, -0.58], [0.08, 0]], [[0.08, -0.35], [0.2, -0.55], [0.38, -0.55]]], "'": [0.17, [[0.08, -1.02], [0.03, -0.78]]], s: [0.44, [[0.38, -0.52], [0.2, -0.6], [0.06, -0.47], [0.2, -0.32], [0.36, -0.16], [0.2, 0.01], [0.02, -0.07]]], o: [0.56, [[0.28, -0.6], [0.04, -0.42], [0.08, -0.06], [0.3, 0.01], [0.49, -0.2], [0.42, -0.52], [0.22, -0.6]]], m: [0.72, [[0.06, -0.56], [0.07, 0]], [[0.07, -0.35], [0.2, -0.57], [0.32, -0.5], [0.33, 0]], [[0.33, -0.35], [0.46, -0.57], [0.6, -0.48], [0.61, 0]]], f: [0.42, [[0.42, -0.92], [0.26, -1], [0.16, -0.8], [0.15, 0]], [[0, -0.52], [0.36, -0.55]]], y: [0.5, [[0.04, -0.56], [0.22, -0.1]], [[0.44, -0.58], [0.2, 0.1], [0.02, 0.34]]], u: [0.56, [[0.05, -0.56], [0.07, -0.12], [0.24, 0.02], [0.42, -0.14]], [[0.44, -0.57], [0.46, 0]]], ".": [0.2, [[0.06, -0.04], [0.09, -0.01]]], " ": [0.3] };
const smooth = (p) => p.length < 3 ? "M" + p.map((q) => q.map(F).join(" ")).join("L") : `M${p[0].map(F).join(" ")}` + p.slice(1, -1).map((q, i) => { const e = i === p.length - 3 ? p.at(-1) : mix(q, p[i + 2], 0.5); return `Q${q.map(F).join(" ")} ${e.map(F).join(" ")}`; }).join("");
/** One line, centred on x. Letters wander a little in size, height and slant, as a child's do. */
function line(text, x, y, size, r, slope = 0) {
  const ls = [...text].map((c) => ({ g: G[c], k: size * (0.93 + r() * 0.16), dy: (r() - 0.5) * size * 0.13, sl: (r() - 0.5) * 0.2 })), w = ls.reduce((t, l) => t + l.g[0] * l.k + size * 0.06, 0); let cx = x - w / 2, d = "";
  for (const { g, k, dy, sl } of ls) { for (const st of g.slice(1)) d += smooth(st.map(([a, b]) => [cx + (a - b * sl) * k + (r() - 0.5) * k * 0.035, y + dy + (cx - x) * slope + b * k + (r() - 0.5) * k * 0.035])); cx += g[0] * k + size * 0.06; }
  return d;
}
/** "There's / room / for you." with "you" a little larger, because it is the word she means most. */
export function words(pen, { k = 1, y = 0, seed = 5 } = {}) {
  const r = rng(seed), p = PENS[pen], d = line("There's", 0, y - 13 * k, 16.5 * k, r, -0.03) + line("room", 1 * k, y + 7 * k, 17.5 * k, r, 0.02) + line("for", -25 * k, y + 27 * k, 13.5 * k, r) + line("you.", 14.5 * k, y + 27.5 * k, 18 * k, r, -0.04);
  return `<path d="${d}" fill="none" stroke="${p.c}" stroke-width="${F(p.w * Math.sqrt(k))}" stroke-linecap="round" stroke-linejoin="round" opacity="${p.o}"${p.rough ? ' filter="url(#wax)"' : ""}/>`;
}

export const STAR_DEFS = `<filter id="grain" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".035 .05" numOctaves="4" seed="4"/><feColorMatrix values="0 0 0 0 .32  0 0 0 0 .24  0 0 0 0 .2  0 0 0 1.5 -.72"/><feComposite in2="SourceGraphic" operator="in"/></filter><filter id="wax" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".5" numOctaves="2" seed="8" result="n"/><feColorMatrix in="n" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 -5 3.5" result="m"/><feComposite in="SourceGraphic" in2="m" operator="in"/></filter><filter id="soft" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="2.6"/></filter>`;

// ---------- the three ways of making it ----------
const torn = (p, r, amp) => { const o = []; p.forEach((a, i) => { const b = p[(i + 1) % p.length], n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 3.2), l = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l; let w = 0; for (let k = 0; k < n; k++) { w = w * 0.6 + (r() - 0.5) * amp; const e = k ? w : 0, q = mix(a, b, k / n); o.push([q[0] + nx * e, q[1] + ny * e]); } }); return o; };
const JIT = [[0, 100], [0.06, 94], [-0.05, 99], [0.04, 88], [0.03, 97]], IN = [50, 46, 52, 47, 49];
let uid = 0;
function dress(outline, P, inner, body, o) {
  const id = "st" + uid++, grid = P.grid && !o.own ? Array.from({ length: 41 }, (_, i) => `M${-120 + i * 6} -130V130M-120 ${-120 + i * 6}H120`).join("") : "", r = rng(9), fleck = P.fleck ? Array.from({ length: 70 }, () => `<path d="M${F(r() * 220 - 110)} ${F(r() * 220 - 110)}l${F(r() * 4 - 2)} ${F(r() * 3)}" stroke="${P.fleck}" stroke-width=".7" opacity=".5"/>`).join("") : "";
  return `<path d="${outline}" transform="translate(3 5)" fill="#2a1b33" opacity=".28" filter="url(#soft)"/>${o.rim ?? ""}<clipPath id="${id}"><path d="${outline}"/></clipPath><g clip-path="url(#${id})"><path d="${outline}" fill="${P.face}"/>${body}${grid ? `<path d="${grid}" transform="rotate(7)" stroke="${P.grid}" stroke-width=".55" opacity=".5" fill="none"/>` : ""}${fleck}<path d="${outline}" fill="#000" filter="url(#grain)" opacity=".14"/></g>${inner}<path d="${outline}" fill="none" stroke="${INK}" stroke-width="${o.ink ?? 1.5}" stroke-linejoin="round"/>`;
}
const crease = (a, b, w = 0.8) => `<path d="M${a.map(F)}L${b.map(F)}" stroke="#7d6650" stroke-width="${w}" opacity=".55"/><path d="M${F(a[0] + 0.9)} ${F(a[1] + 0.9)}L${F(b[0] + 0.9)} ${F(b[1] + 0.9)}" stroke="#fffdf5" stroke-width="${w}" opacity=".8"/>`;
const shade = (p, c, o) => `<path d="${poly(p)}" fill="${c}" opacity="${o}"/>`;

/** Squared paper on one folded face, turned as the fold turns it. */
const squares = (P, p, deg) => { if (!P.grid) return ""; const id = "sq" + uid++; return `<clipPath id="${id}"><path d="${poly(p)}"/></clipPath><g clip-path="url(#${id})"><path d="${Array.from({ length: 49 }, (_, i) => `M${-144 + i * 6} -150V150M-150 ${-144 + i * 6}H150`).join("")}" transform="rotate(${deg})" stroke="${P.grid}" stroke-width=".55" opacity=".5" fill="none"/></g>`; };
const TIPS = JIT.map(([a, k], i) => pt((i / 5) * 2 * PI + a * 0.8, k + 4)), INS = IN.map((k, i) => pt(((i + 0.5) / 5) * 2 * PI + [0.05, -0.04, 0.03, 0.05, -0.05][i], k + 6));

const MAKE = {
  /** Creased, opened, then torn along the creases by hand. No scissors. */
  torn(P, o) {
    const r = rng(11), tips = JIT.map(([a, k], i) => pt((i / 5) * 2 * PI + a, k)), ins = IN.map((k, i) => pt(((i + 0.5) / 5) * 2 * PI + (r() - 0.5) * 0.08, k)), p = tips.flatMap((t, i) => [t, ins[i]]), edge = torn(p, r, 2.6), out = poly(edge), c = [1, 1];
    let b = ""; tips.forEach((t, i) => { b += shade([c, t, ins[i]], P.dark, 0.55 + (i % 2) * 0.12); });
    b += `<circle r="50" fill="${P.face}" opacity=".62" filter="url(#soft)"/>`; tips.forEach((t) => (b += crease(mix(c, t, 0.12), t))); ins.forEach((t) => (b += crease(mix(c, t, 0.5), t, 0.5)));
    const t = tips[3], q = mix(t, c, 0.27), u = mix(t, ins[3], 0.3), v = mix(t, ins[2], 0.34); b += shade([u, v, [q[0] + 3, q[1] - 5]], "#8a6f58", 0.3) + `<path d="${poly([u, v, q])}" fill="${P.back}" stroke="${INK}" stroke-width=".8"/>`;
    return dress(out, P, "", b, { ...o, rim: `<path d="${out}" fill="none" stroke="#fffdf6" stroke-width="2.6" stroke-linejoin="round"/>`, ink: o.ink ?? 0.9 });
  },
  /** Every point folded in and tucked under its neighbour, leaving a flat five-sided middle. */
  tucked(P, o) {
    const tips = TIPS, ins = INS, bow = (a, b, k) => { const m = mix(a, b, 0.5), l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [m[0] - ((b[1] - a[1]) / l) * k, m[1] + ((b[0] - a[0]) / l) * k]; }, out = "M" + tips.map((t, i) => { const n = ins[i], z = tips[(i + 1) % 5], k = [1.6, -1.2, 2.1, 0.7, -1.8][i]; return `${i ? "L" : ""}${t.map(F).join(" ")}Q${bow(t, n, k).map(F).join(" ")} ${n.map(F).join(" ")}Q${bow(n, z, -k * 0.8).map(F).join(" ")} ${z.map(F).join(" ")}`; }).join("") + "Z"; let b = "";
    tips.forEach((t, i) => { const a = ins[(i + 4) % 5], n = ins[i], m = mix(a, n, 0.5), q = mix(m, t, 0.06); b += shade([a, t, n], P.back, 1) + shade([q, t, n], P.dark, 0.72) + squares(P, [a, t, n], 31 + i * 72); });
    tips.forEach((t, i) => { const a = ins[(i + 4) % 5], n = ins[i], w = mix(n, mix(a, n, 0.16), 1); const f = [t, n, mix(mix(a, n, 0.12), [0, 0], 0.1)]; b += `<path d="${poly(f)}" transform="translate(1.5 2.2)" fill="#2a1b33" opacity=".22" filter="url(#soft)"/><path d="${poly(f)}" fill="${P.face}"/><path d="${poly(f)}" fill="${P.dark}" opacity="${[0.15, 0.4, 0.95, 0.8, 0.3][i]}" stroke="${INK}" stroke-width=".9" stroke-linejoin="round"/>`; b += squares(P, f, -18 + i * 72) + crease(w, mix(t, n, 0.5), 0.4); });
    const mid = ins.map((q) => mix(q, [0, 0], 0.07)); b += `<path d="${poly(mid)}" fill="${P.face}" stroke="#7d6650" stroke-width=".7"/>` + squares(P, mid, 7);
    b += crease(mix(tips[1], ins[0], 0.35), mix(tips[1], ins[1], 0.5), 0.6) + crease(mix(tips[1], ins[0], 0.42), mix(tips[1], ins[1], 0.56), 0.5); // a fold she did twice
    b += `<ellipse cx="33" cy="27" rx="8" ry="6" transform="rotate(-30 33 27)" fill="#6b5a63" opacity=".13" filter="url(#soft)"/>`; // a thumb
    return dress(out, P, "", b, { ...o, own: 1 });
  },
  /** A square folded twice into a long kite shape: four points, the lowest one longest. */
  kite(P, o) {
    const t = [pt(0.03, 92), pt(PI / 2 + 0.06, 80), pt(PI - 0.03, 116), pt(-PI / 2 + 0.05, 76)], n = [pt(PI / 4, 46), pt((3 * PI) / 4 - 0.05, 49), pt((-3 * PI) / 4 + 0.03, 47), pt(-PI / 4, 45)], out = poly(t.flatMap((q, i) => [q, n[i]])); let b = "";
    t.forEach((q, i) => { b += shade([[0, 0], q, n[i]], P.dark, 0.6) + crease([0, 0], q); }); const d = [pt(0.02, 50), pt(PI / 2, 47), pt(PI, 52), pt(-PI / 2, 46)];
    b += `<path d="${poly(d)}" transform="translate(1.5 3)" fill="#2a1b33" opacity=".25" filter="url(#soft)"/><path d="${poly(d)}" fill="${P.face}" stroke="${INK}" stroke-width=".9" stroke-linejoin="round"/>` + crease(mix(d[0], d[1], 0.1), mix(d[0], d[1], 0.9), 0.4);
    return dress(out, P, "", b, o);
  },
};
/** Which drawing star() makes when nobody says. The final pictures set this to "final": see assets/final. */
export const CHOSEN = { way: "tucked" };
MAKE.final = finalStar;
export const WAYS = { final: { k: 0.94, y: -3 }, torn: { k: 1, y: -3 }, tucked: { k: 0.92, y: -4 }, kite: { k: 0.7, y: -2 } };

/** The whole star. `thread` hangs it from a point `up` units above. */
export function star({ way = CHOSEN.way, paper = "school", pen = "felt", thread = "wool", text = true, up = 70, ink, drape } = {}) {
  if (way === "final") return finalStar(PAPERS[paper], { ink, far: ink > 4 }) + (thread ? wool(THREADS[thread], up, drape) : "") + (text ? words(pen, WAYS.final) : "");
  const T = THREADS[thread], tip = way === "kite" ? 92 : 102, hole = -tip + 15, hang = thread ? `<path d="M0 ${hole}C5 ${hole - 9} 4 ${-tip - 6} 1 ${-tip - 10}" stroke="${T.c}" stroke-width="${T.w}" fill="none" stroke-linecap="round"/><path d="M1 ${-tip - 10}C-3 ${-tip - up * 0.5} 3 ${-tip - up * 0.7} 0 ${-tip - up}" stroke="${T.c}" stroke-width="${T.w}" fill="none"/><path d="M1 ${-tip - 10}q-6 1 -7 6M1 ${-tip - 10}q6 0 9 -3" stroke="${T.c}" stroke-width="${T.w * 0.85}" stroke-linecap="round"/><circle cx="1" cy="${-tip - 10}" r="${T.w * 1.05}" fill="${T.c}"/>` : "";
  return MAKE[way](PAPERS[paper], { ink }) + (thread ? `<circle cx="0" cy="${hole}" r="2.4" fill="${INK}" opacity=".8"/>` : "") + hang + (text ? words(pen, WAYS[way]) : "");
}

// ---------- the final drawing: the tucked star again, with every fault visible ----------
const END = [[0.01, 103], [0.09, 95], [-0.07, 104], [0.07, 89], [-0.05, 99]].map(([a, k], i) => pt((i / 5) * 2 * PI + a, k)), DIP = [[0.06, 57], [-0.05, 52], [0.05, 60], [0.04, 51], [-0.06, 56]].map(([a, k], i) => pt(((i + 0.5) / 5) * 2 * PI + a, k));
const bent = (a, b, k) => { const m = mix(a, b, 0.5), l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [m[0] - ((b[1] - a[1]) / l) * k, m[1] + ((b[0] - a[0]) / l) * k]; };
/** far = seen small: fewer and broader marks, so that it stays one clear shape. */
function finalStar(P, { ink = 1.5, far } = {}) {
  const bows = [2.4, -1.6, 2.8, 1.2, -2.4], out = "M" + END.map((t, i) => { const n = DIP[i], z = END[(i + 1) % 5]; return `${i ? "L" : ""}${t.map(F).join(" ")}Q${bent(t, n, bows[i]).map(F).join(" ")} ${n.map(F).join(" ")}Q${bent(n, z, -bows[(i + 2) % 5]).map(F).join(" ")} ${z.map(F).join(" ")}`; }).join("") + "Z", id = "fs" + uid++, line = ink * 0.55;
  const soft = (p, o, dx = 2, dy = 3) => `<path d="${poly(p)}" transform="translate(${dx} ${dy})" fill="#2a1b33" opacity="${o}" filter="url(#soft)"/>`; let b = "";
  END.forEach((t, i) => { const a = DIP[(i + 4) % 5], n = DIP[i], ridge = mix(mix(a, n, 0.5), t, 0.05); b += shade([a, t, n], P.back, 1) + shade([ridge, t, n], P.dark, [0.45, 0.8, 0.95, 0.7, 0.5][i]) + (far ? "" : squares(P, [a, t, n], 31 + i * 72)) + crease(mix(ridge, t, 0.1), mix(ridge, t, 0.96), 0.6); });
  // each point's flap goes round and is pushed under the next. The ends never quite meet.
  const reach = [0.17, 0.06, 0.24, 0.1, 0.2]; END.forEach((t, i) => { const a = DIP[(i + 4) % 5], n = DIP[i], f = [mix(t, n, 0.05), n, mix(mix(a, n, reach[i]), [0, 0], 0.13), mix(mix(a, n, reach[i] * 0.5), t, 0.16)]; b += soft(f, 0.3, 1.5, 2.2) + `<path d="${poly(f)}" fill="${P.face}"/><path d="${poly(f)}" fill="${P.dark}" opacity="${[0.12, 0.42, 0.9, 0.72, 0.26][i]}"/>` + (far ? "" : squares(P, f, -18 + i * 72)) + `<path d="${poly(f)}" fill="none" stroke="${INK}" stroke-width="${F(line)}" stroke-linejoin="round" opacity=".8"/>`; });
  const mid = DIP.map((q, i) => mix(q, [0, 0], [0.05, 0.1, 0.04, 0.12, 0.07][i])); b += soft(mid, 0.26, 1, 2) + `<path d="${poly(mid)}" fill="#fffaf0"/>` + (far ? "" : squares(P, mid, 7)) + `<path d="${poly(mid)}" fill="none" stroke="#6b5544" stroke-width="${F(line)}" stroke-linejoin="round"/>`;
  if (!far) {
    const p = END[1], c = DIP[0], d = DIP[1]; b += [[0.3, 0.44], [0.38, 0.5], [0.46, 0.6]].map(([u, v]) => crease(mix(p, c, u), mix(p, d, v), 0.7)).join(""); // she folded this one three times
    b += crease(mix(mid[2], mid[3], 0.3), mix(mid[0], mid[4], 0.45), 0.35); // the sheet's first fold still shows across the middle
    b += `<ellipse cx="34" cy="26" rx="9" ry="6.5" transform="rotate(-30 34 26)" fill="#6b5a63" opacity=".14" filter="url(#soft)"/>`; // a thumb
  }
  // one corner of paper that would not stay tucked, and one tip gone soft
  const s = mix(DIP[2], END[3], 0.12), e = mix(DIP[2], END[3], 0.4), o = bent(s, e, -11), corner = `<path d="${poly([s, o, e])}" fill="${P.back}" stroke="${INK}" stroke-width="${F(ink * 0.8)}" stroke-linejoin="round"/>`, q = END[2], tip = [mix(q, DIP[1], 0.2), q, mix(q, DIP[2], 0.17)], curl = far ? "" : `<path d="${poly([tip[0], mix(q, [0, 0], 0.2), tip[2]])}" fill="${P.face}" stroke="${INK}" stroke-width="${F(line)}" stroke-linejoin="round"/>`;
  return `<path d="${out}" transform="translate(3 6)" fill="#2a1b33" opacity=".3" filter="url(#soft)"/>${corner}<path d="${out}" transform="translate(1 1.7)" fill="#b9a684" stroke="${INK}" stroke-width="${ink}" stroke-linejoin="round"/><clipPath id="${id}"><path d="${out}"/></clipPath><g clip-path="url(#${id})">${b}${curl}<path d="${out}" fill="#000" filter="url(#grain)" opacity=".13"/></g><path d="${out}" fill="none" stroke="${INK}" stroke-width="${ink}" stroke-linejoin="round"/>`;
}
/** Her wool, through a hole she poked. Hanging it pulls straight; held, it lies over the hand. */
function wool(T, up, drape) {
  const t = -END[0][1], hole = -t + 17, top = -t - 9, strand = (d, w = T.w) => `<path d="${d}" fill="none" stroke="#7c2226" stroke-width="${F(w + 1.1)}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${T.c}" stroke-width="${F(w)}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#d4665d" stroke-width="${F(w * 0.34)}" stroke-dasharray="1.6 3.2" stroke-linecap="round"/>`;
  const line = drape ? `M2 ${top}C16 ${top - 30} 56 ${top - 22} 74 ${top + 22}C88 ${top + 56} 92 -22 101 12C107 34 121 44 117 70C114 88 124 98 117 112` : `M1 ${top}C-2 ${top - (up - 9) * 0.4} 2 ${top - (up - 9) * 0.7} 0 ${-t - up}`;
  return `<ellipse cx="1" cy="${hole}" rx="3" ry="2.6" fill="${INK}" opacity=".85"/>` + strand(`M1 ${hole}C-7 ${hole - 8} -6 ${top + 3} 1 ${top}`) + strand(`M1 ${hole}C8 ${hole - 9} 6 ${top + 4} 2 ${top}`) + strand(line) + strand(`M1 ${top}C-8 ${top - 9} -15 ${top - 3} -12 ${top + 6}`, T.w * 0.9) + strand(`M2 ${top}C9 ${top - 3} 12 ${top + 3} 10 ${top + 10}`, T.w * 0.9) + `<ellipse cx="1.4" cy="${top}" rx="${T.w * 1.25}" ry="${T.w}" transform="rotate(-18 1 ${top})" fill="${T.c}" stroke="#7c2226" stroke-width=".9"/><path d="M-2 ${top + 1.6}l6.4 -3.2" stroke="#7c2226" stroke-width=".9"/>`;
}

/** What Mia carries before it is a star. -1: a flat sheet. 0: its first fold. 1 to 4: that many points tucked, the rest still blunt paper. */
export function folding(stage, { paper = "school", ink } = {}) {
  const P = PAPERS[paper];
  if (stage < 0) { const q = [[-99, -86], [98, -88], [100, 84], [-98, 87]]; return dress(poly(q), P, "", shade([[40, -88], [98, -88], [100, 84], [70, 85]], P.dark, 0.25) + squares(P, q, 1), { ink, own: 1 }); }
  if (!stage) { const l = [[-100, -82], [0, -90], [2, 84], [-98, 88]], r = [[0, -90], [98, -84], [100, 82], [2, 84]]; return dress(poly([l[0], l[1], r[1], r[2], r[3], l[3]]), P, "", shade(r, P.dark, 0.6) + squares(P, l, -2) + squares(P, r, 3) + crease([0, -90], [2, 84]), { ink, own: 1 }); }
  const done = (i) => i < stage, wings = TIPS.map((t, i) => { const a = (i / 5) * 2 * PI; return done(i) ? [t] : [pt(a - 0.46, 80), pt(a + 0.05, 74), pt(a + 0.44, 84)]; }); let b = "";
  wings.forEach((w, i) => { const a = INS[(i + 4) % 5], n = INS[i], f = [a, ...w, n]; b += shade(f, P.back, 1) + (done(i) ? shade([w[0], n, mix(a, n, 0.2)], P.dark, [0.35, 0.5, 0.95, 0.8][i]) + crease(w[0], mix(a, n, 0.2)) : shade([w[1], w[2], n], P.dark, 0.6) + crease(mix(a, n, 0.5), w[1])) + squares(P, f, 31 + i * 72); });
  const mid = INS.map((q) => mix(q, [0, 0], 0.07)); b += `<path d="${poly(mid)}" fill="${P.face}" stroke="#7d6650" stroke-width="1"/>` + squares(P, mid, 7); return dress(poly(wings.flatMap((w, i) => [...w, INS[i]])), P, "", b, { ink, own: 1 });
}
