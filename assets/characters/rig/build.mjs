// build.mjs: draws every character sheet. Run from the project root:
//   node assets/characters/rig/build.mjs            all sheets
//   node assets/characters/rig/build.mjs mia cast   only these
// Needs the project's own Playwright (Chromium) to turn the SVG into PNG. Nothing is added to package.json.
import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url"; import { createRequire } from "node:module";
import { Figure, DEFS, INK } from "./engine.mjs"; import { CAST, drawPose } from "./poses.mjs";
const here = path.dirname(fileURLToPath(import.meta.url)), out = path.join(here, ".."), want = process.argv.slice(2), only = (n) => !want.length || want.includes(n);
const { chromium } = createRequire(import.meta.url)("@playwright/test");
const PAPER = "#f7efe0", PANEL = "#efe3cd", esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const text = (x, y, s, size = 5, o = {}) => `<text x="${x}" y="${y}" font-family="Georgia, serif" font-size="${size}" fill="${o.fill ?? INK}" text-anchor="${o.a ?? "start"}" ${o.i ? 'font-style="italic"' : ""} opacity="${o.o ?? 1}">${esc(s)}</text>`;
// June and young Arthur live only in a memory: warmer, paler, softer at the edges
const MEMORY = `<filter id="memory" x="-5%" y="-5%" width="110%" height="110%"><feColorMatrix color-interpolation-filters="sRGB" values=".62 .20 .06 0 .20  .13 .62 .08 0 .155  .10 .20 .46 0 .11  0 0 0 .95 0"/><feGaussianBlur stdDeviation=".16"/></filter>`;
const shadow = (w) => `<ellipse cx="3" cy="1" rx="${w * 1.35}" ry="${w * 0.26}" fill="url(#floor)"/>`;
const wrap = (f, w = 24) => `${shadow(w)}<g filter="url(#ink)">${f.svg()}</g>`;
const mem = (e, g, on) => (e.memory && on ? `<g filter="url(#memory)">${g}</g>` : g);
const figure = (who, view, draw, on = true) => { const e = CAST[who], f = new Figure(view); (draw ?? ((g) => e.draw(g, {})))(f); return mem(e, wrap(f), on); };
const page = (w, h, top, body, px = 2400) => ({ w: px, h: Math.round((px * h) / w), svg: `<svg xmlns="http://www.w3.org/2000/svg" width="${px}" height="${Math.round((px * h) / w)}" viewBox="0 ${top} ${w} ${h}"><defs>${DEFS}${MEMORY}</defs><rect y="${top}" width="${w}" height="${h}" fill="${PAPER}"/>${body}</svg>` });
const title = (w, top, a, b) => text(10, top + 14, a, 9) + text(w - 10, top + 13, b, 4.6, { a: "end", o: 0.7 });
const jobs = [];
const put = (file, p) => jobs.push({ file: path.join(out, file), ...p });

for (const [who, e] of Object.entries(CAST)) {
  if (!only(who) || who === "youngArthur") continue;
  const N = e.C.name, H = e.C.H;
  { // turnaround with a height scale
    const W = 530, T = -226, V = [[0, "Front"], [40, "Three-quarter"], [90, "Side"], [180, "Back"], [-140, "Back three-quarter"]]; let g = title(W, T, `${N}: turnaround`, e.memory ? "True colours. On screen she is always seen through the memory treatment." : "Same figure, same light. Heights in centimetres.");
    for (let y = 0; y <= 180; y += 20) g += `<path d="M22 ${-y}H${W - 10}" stroke="${INK}" stroke-width=".3" opacity=".16"/>` + text(18, -y + 1.5, String(y), 4, { a: "end", o: 0.6 });
    V.forEach(([yaw, n], i) => { const x = 76 + i * 98; g += `<g transform="translate(${x} 0)">${figure(who, { yaw }, undefined, false)}</g>` + text(x, 16, n, 5, { a: "middle", i: 1 }); });
    put(`${who}/${who}-turnaround.png`, page(W, 250, T, g));
  }
  { // expressions
    const F = Object.entries(e.faces), cols = F.length === 4 ? 4 : 3, cw = 70, ch = 84, rows = Math.ceil(F.length / cols), W = cols * cw + 10; let g = title(W, 0, `${N}: expressions`, "");
    F.forEach(([n, face], i) => { const x = 5 + (i % cols) * cw, y = 22 + Math.floor(i / cols) * ch; g += `<rect x="${x + 2}" y="${y}" width="${cw - 4}" height="${ch - 13}" fill="${PANEL}"/><svg x="${x + 2}" y="${y}" width="${cw - 4}" height="${ch - 13}" viewBox="-21 ${-H - 8} 42 45.2">${figure(who, { yaw: [-12, 24, 8, -26, 14, 30][i] }, (f) => e.draw(f, { face }))}</svg>` + text(x + cw / 2, y + ch - 6.5, n, 3.5, { a: "middle", i: 1 }); });
    put(`${who}/${who}-expressions.png`, page(W, 22 + rows * ch, 0, g));
  }
  { // story poses
    const n = e.poses.length, cw = 138, W = n * cw + 20, T = -232; let g = title(W, T, `${N}: poses`, n > 1 ? "Actions from the Story Bible. Props are stand-ins." : "");
    e.poses.forEach((q, i) => { const x = 10 + cw * (i + 0.5), fig = figure(who, { yaw: q.yaw }, (f) => drawPose(who, f, i)); g += q.crop ? `<svg x="${x - cw / 2}" y="-206" width="${cw}" height="${206 - q.crop}" viewBox="${-cw / 2} -206 ${cw} ${206 - q.crop}">${fig}</svg>` : `<g transform="translate(${x} 0)">${fig}</g>`; g += text(x, 16, q.name, 5.2, { a: "middle", i: 1 }); });
    put(`${who}/${who}-poses.png`, page(W, 256, T, g, 2000));
  }
  { // close details and colours
    const K = [["skin", "Skin"], ["hair", "Hair"], ["coat", "Coat"], ["dress", "Dress"], ["apron", "Apron"], ["jacket", "Jacket"], ["knit", "Jumper"], ["scarfA", "Scarf"], ["scarfB", "Scarf stripe"], ["lining", "Lining"], ["toggle", "Toggles"], ["cap", "Cap"], ["band", "Cap band"], ["metal", "Pewter"], ["tie", "Tie"], ["tights", "Tights"], ["stockings", "Stockings"], ["trousers", "Trousers"], ["boots", "Boots"], ["shoes", "Shoes"], ["bag", "Bag"], ["strap", "Strap"]].filter(([k]) => e.C[k]);
    const W = 330; let g = title(W, 0, `${N}: details and colours`, "");
    const crop = (x, y, w, h, vx, vy, vw, view, label, d) => { g += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${PANEL}"/><svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${vx} ${vy} ${vw} ${(vw * h) / w}">${figure(who, view, d, false)}</svg>` + text(x + w / 2, y + h + 6, label, 4, { a: "middle", i: 1 }); };
    const L = { mia: [["Toggles", -17, -92, 34], ["Boots", -18, -32, 36]], arthur: [["Scarf, lapel and button", -20, -152, 40], ["Boots", -24, -34, 48]], clara: [["Bib and straps", -22, -128, 44], ["Shoes and hem", -30, -42, 60]], elian: [["Jumper and strap", -22, -145, 44], ["Bag", 2, -110, 60]], samuel: [["Lapels and buttons", -23, -138, 46], ["Shoes", -24, -30, 48]], june: [["Scarf and buttons", -20, -140, 40], ["Boots", -20, -36, 40]] }[who];
    crop(10, 22, 96, 96, -23, -H - 6, 46, { yaw: -28 }, "Head"); crop(117, 22, 96, 96, L[0][1], L[0][2], L[0][3], { yaw: 18 }, L[0][0]); crop(224, 22, 96, 96, L[1][1], L[1][2], L[1][3], { yaw: 30 }, L[1][0]);
    K.forEach(([k, n], i) => { const x = 10 + (i % 8) * 39.2, y = 134 + Math.floor(i / 8) * 25; g += `<rect x="${x}" y="${y}" width="34" height="12" fill="${e.C[k]}" stroke="${INK}" stroke-width=".4"/>` + text(x, y + 16.5, n, 3.6) + text(x, y + 20.6, e.C[k], 3, { o: 0.65 }); });
    put(`${who}/${who}-details.png`, page(W, 136 + Math.ceil(K.length / 8) * 25, 0, g));
  }
}
if (only("cast")) {
  const A = [["mia", 62], ["arthur", 130], ["clara", 200], ["elian", 272], ["samuel", 350], ["june", 424]], W = 486;
  let g = title(W, -226, "The cast, at true relative height", "June is shown in her memory treatment.");
  for (const [w, x] of A) g += `<g transform="translate(${x} 0)">${figure(w, { yaw: w === "samuel" || w === "june" ? -22 : 22 })}</g>` + text(x, 16, CAST[w].C.name, 6, { a: "middle" }) + text(x, 23, `${CAST[w].C.age}`, 4.4, { a: "middle", i: 1, o: 0.7 });
  put("cast/cast-lineup.png", page(W, 256, -226, g));
  g = title(W, -226, "Silhouette test", "Colour and line removed.") + `<filter id="sil"><feColorMatrix values="0 0 0 0 .17 0 0 0 0 .13 0 0 0 0 .11 0 0 0 1 0"/></filter>`;
  for (const [w, x] of A) { const f = new Figure({ yaw: w === "samuel" || w === "june" ? -22 : 22 }); CAST[w].draw(f, {}); g += `<g transform="translate(${x} 0)" filter="url(#sil)">${f.svg()}</g>` + text(x, 16, CAST[w].C.name, 6, { a: "middle" }); }
  put("cast/cast-silhouettes.png", page(W, 250, -226, g));
  // three lights, same figures
  const T = [["Evening, lamp on the left", [-0.52, 0.62, 0.6]], ["Light from the tree, low right", [0.75, -0.05, 0.6]], ["Behind, from the square", [0.55, 0.5, -0.55]]]; g = title(498, -226, "Lighting test", "Recognisable when the light moves.");
  T.forEach(([n, light], i) => { const x = 12 + i * 162; g += `<rect x="${x}" y="-200" width="152" height="206" fill="${PANEL}"/>`; [["mia", 46], ["arthur", 106]].forEach(([w, dx]) => { g += `<g transform="translate(${x + dx} 0)">${figure(w, { yaw: w === "mia" ? 26 : -24, light })}</g>`; }); g += text(x + 76, 16, n, 5, { a: "middle", i: 1 }); });
  put("cast/cast-lighting.png", page(498, 248, -226, g));
  // Arthur then and now, with June
  g = title(390, -226, "Arthur and June, then and now", "The same bones, decades apart.");
  for (const [w, x, yaw, n] of [["youngArthur", 66, 22, "Arthur, in the memory"], ["june", 142, -22, "June, in the memory"], ["arthur", 250, -20, "Arthur, 74"]]) g += `<g transform="translate(${x} 0)">${figure(w, { yaw })}</g>` + text(x, 16, n, 5, { a: "middle", i: 1 });
  for (const [w, y] of [["youngArthur", -200], ["arthur", -98]]) g += `<rect x="304" y="${y}" width="78" height="92" fill="${PANEL}"/><svg x="304" y="${y}" width="78" height="92" viewBox="-21 ${-CAST[w].C.H - 6} 46 54">${figure(w, { yaw: 62 })}</svg>`;
  put("cast/arthur-and-june.png", page(390, 248, -226, g));
  // June beside Mia, in the same light and colour, to judge how alike they are
  g = title(330, 0, "June and Mia", "True colours, same light. Warmth in common, not family.");
  for (const [i, yaw] of [-24, 24].entries()) for (const [j, w] of ["june", "mia"].entries()) { const x = 10 + i * 160 + j * 77; g += `<rect x="${x}" y="22" width="73" height="92" fill="${PANEL}"/><svg x="${x}" y="22" width="73" height="92" viewBox="-21 ${-CAST[w].C.H - 7} 42 52.9">${figure(w, { yaw }, undefined, false)}</svg>` + text(x + 36.5, 121, CAST[w].C.name, 4.4, { a: "middle", i: 1 }); }
  put("cast/june-and-mia.png", page(330, 128, 0, g));
}
if (only("viewer")) {
  // one self-contained page: the modules are joined in order, with their import and export words removed
  const src = ["engine", "hands", "body", "cloth", "arthur", "mia", "clara", "elian", "samuel", "june", "poses"].map((m) => fs.readFileSync(path.join(here, m + ".mjs"), "utf8").replace(/^import .*$/gm, "").replace(/^export \{.*\};?$/gm, "").replace(/^export /gm, "")).join("\n");
  fs.writeFileSync(path.join(out, "viewer.html"), fs.readFileSync(path.join(here, "viewer.template.html"), "utf8").replace("/*RIG*/", () => src).replace("/*MEMORY*/", () => MEMORY)); console.log("viewer.html");
}
const b = await chromium.launch();
for (const j of jobs) { fs.mkdirSync(path.dirname(j.file), { recursive: true }); const p = await b.newPage({ viewport: { width: j.w, height: j.h } }); await p.setContent(`<style>body{margin:0}svg{display:block}</style>${j.svg}`); await p.screenshot({ path: j.file }); await p.close(); console.log(path.relative(out, j.file), j.w, j.h); }
await b.close();
