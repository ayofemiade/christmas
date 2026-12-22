// build.mjs: paints the camera's way through the town. Run from the project root:
//   node assets/journey/rig/build.mjs DIR wide|phone [quick|last] [travels...]     last: only the last drawing, as large as a station
// It writes PNG masters and the cameras to DIR. export.py turns them into the website's files.
import fs from "node:fs"; import path from "node:path"; import { openStage } from "../../environments/rig/stage.mjs"; import { MARKS, hang } from "../../star/rig/hang.mjs";
if (process.argv.includes("phone")) process.env.TALL = "1"; // before moves.mjs reads it
const { TRAVELS, cameras, shot } = await import("./path.mjs");
const [dir, shape, ...rest] = process.argv.slice(2), tall = shape === "phone", quick = rest.includes("quick"), last = rest.includes("last"), want = rest.filter((a) => a !== "quick" && a !== "last"), [w, h] = (tall ? [552, 1200] : [1280, 720]).map((v) => v * (quick ? 0.5 : last ? 1.5 : 1));
fs.mkdirSync(dir, { recursive: true }); const S = await openStage(), page = await S.browser.newPage(), b64 = (b) => `data:image/png;base64,${b.toString("base64")}`;
async function stack(body) { await page.setViewportSize({ width: w, height: h }); await page.setContent(`<style>body{margin:0;width:${w}px;height:${h}px;position:relative;overflow:hidden}img,svg{display:block}.a{position:absolute;left:0;top:0}</style>${body}`); await page.evaluate(() => Promise.all([...document.images].map((i) => i.decode()))); return page.screenshot({ type: "png" }); }
for (const id of Object.keys(TRAVELS)) {
  if (want.length && !want.includes(id)) continue; const smoke = [], t0 = Date.now(), views = cameras(id, tall), n = views.length;
  for (let i = last ? n - 1 : 0; i < n; i += quick ? Math.max(1, Math.floor(n / 11)) : 1) {
    const q = shot(id, i, tall, views), one = (people) => S.paint({ view: q.view, mood: q.mood, over: q.over, opts: q.opts, people, w, h, marks: MARKS }), r = await one(q.fade === 0 ? [] : q.people); let png = r.png;
    if (q.fade > 0 && q.fade < 1) png = await stack(`<img class="a" src="${b64((await one([])).png)}"><img class="a" src="${b64(png)}" style="opacity:${q.fade}">`);
    if (q.star && r.marks.every((m) => m[2] > 0.3) && r.shown[0]) png = await stack(`<img class="a" src="${b64(png)}">${hang(r.marks, w, h, q.star).svg}`);
    smoke[i] = r.smoke.map((s) => [s.i, s.a[0] / w, s.a[1] / h, ((s.a[1] - s.b[1]) * s.k) / h].map((v) => +v.toFixed(4))).filter((s) => s[1] > 0 && s[1] < 1 && s[2] > 0 && s[2] < 1 && s[3] > 0.008).sort((a, b) => b[3] - a[3]).slice(0, 3);
    fs.writeFileSync(path.join(dir, `${id}_${last ? "last" : String(i).padStart(2, "0")}.png`), png);
  }
  if (!last) fs.writeFileSync(path.join(dir, id + ".json"), JSON.stringify({ cameras: views.map((v) => [...v.eye, ...v.to, v.fov].map((k) => +k.toFixed(3))), smoke })); console.log(id, ((Date.now() - t0) / 1000).toFixed(0) + " s");
}
await S.close();
