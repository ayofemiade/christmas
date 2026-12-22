// build.mjs: draws the final stills. Run from the project root:
//   node assets/final/rig/build.mjs              every still, wide and phone
//   node assets/final/rig/build.mjs 5.5 6.4c     only these
//   add  draft=DIR  to write there instead
// Masters are large PNGs, so they go to the temp folder "final-masters". export.py then writes assets/final/stills.
import fs from "node:fs"; import os from "node:os"; import path from "node:path";
import { SHOTS } from "./shots.mjs"; import { openStage, weather } from "../../environments/rig/stage.mjs"; import { people, ownHands, star } from "../../storyboard/rig/staging.mjs"; import { mood } from "../../characters/rig/poses.mjs"; import { MARKS, hang } from "../../star/rig/hang.mjs";
const args = process.argv.slice(2), draft = args.find((a) => a.startsWith("draft="))?.slice(6), want = args.filter((a) => !a.includes("=") && a !== "wide" && a !== "phone"), only = args.includes("wide") ? [0] : args.includes("phone") ? [1] : [0, 1], L = "abcdef";
const out = draft ?? path.join(os.tmpdir(), "final-masters"), S = await openStage(), page = await S.browser.newPage(), cache = new Map(), k = 1, b64 = (b) => `data:image/png;base64,${b.toString("base64")}`;
fs.mkdirSync(out, { recursive: true });
const size = (tall) => (tall ? [936 * k, 1200 * k] : [1920 * k, 1080 * k]);
async function shoot(w, h, body) { await page.setViewportSize({ width: w, height: h }); await page.setContent(`<style>body{margin:0;width:${w}px;height:${h}px;position:relative;overflow:hidden}img,svg{display:block}.a{position:absolute;left:0;top:0}</style>${body}`); await page.evaluate(() => Promise.all([...document.images].map((i) => i.decode()))); return page.screenshot({ type: "png" }); }
async function draw(id, tall) {
  const key = id + tall; if (cache.has(key)) return cache.get(key); const s = SHOTS.find((v) => v.id === id.slice(0, 3)), f = s.frames[L.indexOf(id[3])], [w, h] = size(tall), full = `width:${w}px;height:${h}px`; let png;
  if (f.copy) png = await draw(f.copy, tall);
  else if (f.blend) { const [a, b] = f.blend, m = id[0] === "3" ? "radial-gradient(ellipse at 58% 66%, transparent 12%, #000 62%)" : "radial-gradient(ellipse at 45% 60%, #000 14%, transparent 62%)", A = b64(await draw(a, tall)), B = b64(await draw(b, tall)); png = await shoot(w, h, `<img class="a" src="${A}"><img class="a" src="${B}" style="-webkit-mask-image:${m};mask-image:${m}"><img class="a" src="${B}" style="opacity:.3">`); }
  else if (s.insert) { // what Elian sees in his hands
    const r = await S.paint({ view: { eye: [5.2, 1.7, 3.1], to: [5.15, 0, 2.9], fov: 34, up: [0, 0, -1] }, opts: { bus: false }, w, h }), m = mood("elian", "Reading the star"), p = 52 * (Math.PI / 180), face = [0, Math.sin(p), -Math.cos(p)], up = [0, Math.cos(p), Math.sin(p)];
    const art = ownHands("elian", m.pose, { bag: false }, (q) => star(q, [0, 118, 33], tall ? 13 : 12.5, { face, up, z: 9 }), { box: tall ? [-19.5, -157, 39, 50] : [-38, -153, 76, 42.75] });
    png = await shoot(w, h, `<img class="a" src="${b64(r.png)}" style="${full};filter:blur(16px);transform:scale(1.06)"><div class="a" style="${full};filter:drop-shadow(0 22px 26px #2a1b3366)">${art.replace("<svg ", `<svg width="${w}" height="${h}" `)}</div>`);
  } else {
    const view = tall ? (f.tall ?? s.tall) : (f.view ?? s.view), m = f.mood ?? s.mood ?? "eve", opts = { ...s.opts, ...f.opts, ...(tall && f.tallOpts) }, r = await S.paint({ view, mood: m, over: s.over, opts: { ...opts, star: 0 }, people: people(view, (tall && f.tallPeople) || f.people || s.people), w, h, marks: MARKS });
    png = await shoot(w, h, `<img class="a" src="${b64(r.png)}" style="${full}">${opts.star ? hang(r.marks, w, h, f).svg : ""}<div class="a">${weather(r, m === "memory" ? { old: 1, snow: 0.5 } : { snow: 0.8 })}</div>`);
  }
  cache.set(key, png); return png;
}
for (const s of SHOTS) for (const i of s.frames.keys()) { const id = s.id + L[i]; if (want.length && !want.some((q) => id.startsWith(q))) continue; for (const tall of only) { fs.writeFileSync(path.join(out, `${id}${tall ? "-phone" : ""}.png`), await draw(id, tall)); } console.log(id); }
await S.close();
