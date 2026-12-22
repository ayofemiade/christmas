// build.mjs: paints everything that moves. Run from the project root:
//   node assets/motion/rig/build.mjs DIR [wide|phone] [half] [ids...]
// It writes large PNG masters and one JSON a job to DIR. export.py turns them into the website's files.
import fs from "node:fs"; import path from "node:path";
import { SHOTS } from "../../final/rig/shots.mjs"; import { openStage } from "../../environments/rig/stage.mjs"; import { person } from "./tween.mjs"; import { MARKS, hang } from "../../star/rig/hang.mjs";
import { MOVES, STARTS, BLINKS, still, drawing, blinking } from "./moves.mjs";
const [dir, ...args] = process.argv.slice(2), k = args.includes("half") ? 0.5 : 1, want = args.filter((a) => !["half", "wide", "phone"].includes(a)), shapes = args.includes("wide") ? [false] : args.includes("phone") ? [true] : [false, true];
fs.mkdirSync(dir, { recursive: true }); const S = await openStage(), page = await S.browser.newPage(), L = "abcdef";
const size = (tall, m = 1) => (tall ? (process.env.TALL ? [828, 1800] : [936, 1200]) : [1920, 1080]).map((v) => Math.round(v * k * m)), lower = (l) => (k < 1 ? l.map((q) => ({ ...q, res: 1 })) : l), b64 = (b) => `data:image/png;base64,${b.toString("base64")}`;
async function shoot(w, h, body, clear) { await page.setViewportSize({ width: w, height: h }); await page.setContent(`<style>body{margin:0;width:${w}px;height:${h}px;position:relative;overflow:hidden}img,svg{display:block}.a{position:absolute;left:0;top:0}</style>${body}`); await page.evaluate(() => Promise.all([...document.images].map((i) => i.decode()))); return page.screenshot({ type: "png", omitBackground: clear }); }
/** Stars that hang free are drawn apart, so they can swing. Far away ones stay in the picture. */
const LIVE = ["5.5c", "5.6a", "6.3a", "6.4a"], HUNG = (id) => ["5.5c", "5.6a", "6.1a", "6.3a", "6.4a", "6.4b", "6.4c"].includes(id);
async function paint(q, tall, { m = 1, study } = {}) { const [w, h] = size(tall, m), r = await S.paint({ view: q.view, mood: q.mood, over: q.over, opts: { ...q.opts, star: 0 }, people: lower(q.people), w, h, marks: MARKS, study }); return r; }
const smokeOf = (r) => r.smoke.filter((s) => { const [x, y, d] = s.a, up = s.a[1] - s.b[1]; return d > 2 && x > 0 && x < r.w && y > 0 && y < r.h && up >= 3 * k; }).map((s) => [s.a[0] / r.w, s.a[1] / r.h, ((s.a[1] - s.b[1]) * s.k) / r.h]).sort((a, b) => b[2] - a[2]).slice(0, 3).map((v) => v.map((n) => +n.toFixed(4)));
const save = (name, png) => fs.writeFileSync(path.join(dir, name + ".png"), png), note = (name, o) => fs.writeFileSync(path.join(dir, name + ".json"), JSON.stringify(o));
async function oneStill(id, tall, tag) {
  const q = still(id, tall), ready = { ...q, people: q.people.map((p) => person(q.view, p)) }, wide = id === "6.4a" ? 1.55 : id === "6.4b" ? 1.42 : 1;
  const r = await paint(ready, tall); let png = r.png; const info = { smoke: smokeOf(r) };
  if (HUNG(id)) { const g = hang(r.marks, r.w, r.h, q.f), [c, , , hook] = r.marks; info.star = { c: [c[0] / r.w, c[1] / r.h], hook: [hook[0] / r.w, hook[1] / r.h], R: g.R / r.h };
    if (LIVE.includes(id)) save(`star_${id}${tag}`, await shoot(r.w, r.h, g.svg, true)); else png = await shoot(r.w, r.h, `<img class="a" src="${b64(png)}" style="width:${r.w}px">${g.svg}`); }
  save(`still_${id}${tag}`, png);
  if (wide > 1) { // a wider painting of the same view, so the camera can draw back from it
    const v = { ...ready, view: { ...q.view, fov: (Math.atan(Math.tan((q.view.fov * Math.PI) / 360) * wide) * 360) / Math.PI, ink: 1 / wide } }, m = Math.min(wide, 1.3), z = await paint(v, tall, { m }), g = hang(z.marks, z.w, z.h, q.f); save(`still_${id}-wide${tag}`, await shoot(z.w, z.h, `<img class="a" src="${b64(z.png)}" style="width:${z.w}px">${g.svg}`)); info.wide = wide;
  }
  note(`still_${id}${tag}`, info);
}
/** The town with something changed: windows dark, or the tree taken away. The triangles are 14 numbers a corner. */
const TOWN = { dark: "for(let i=0;i<t.data.length;i+=14)if(t.data[i+10]===G.MAT.glass){t.data[i+6]=.9;t.data[i+9]=.12}", bare: "const d=t.data,o=[];for(let i=0;i<d.length;i+=42){let on=d[i+10]!==G.MAT.ground;for(let j=0;j<3;j++)if(Math.hypot(d[i+j*14],d[i+j*14+2])>4.6)on=false;if(!on)for(let j=0;j<42;j++)o.push(d[i+j])}t.data=o;t.n=o.length/14;",
  sway: "const d=t.data,o=[],A=24*Math.PI/180;for(let i=0;i<d.length;i+=42){let on=d[i+10]!==G.MAT.ground&&d[i+10]!==G.MAT.stone;for(let j=0;j<3;j++){const x=d[i+j*14],y=d[i+j*14+1],z=d[i+j*14+2],a=Math.atan2(z,x)-A;if(Math.abs(a)>.34||Math.hypot(x,z)<.9||Math.hypot(x,z)>5||y<1.2||y>2.35)on=false}if(!on)for(let j=0;j<42;j++)o.push(d[i+j])}t.data=o;t.n=o.length/14;" };
const study = (opts, how) => `const t=T.buildTown(${JSON.stringify(opts)});${TOWN[how]}Object.assign(m,t);`;
const jobs = {};
for (const s of SHOTS) s.frames.forEach((f, i) => { const id = s.id + L[i]; if (!f.blend && !f.copy && !s.insert) jobs[id] = (t, tag) => oneStill(id, t, tag); });
for (const id of Object.keys(STARTS)) jobs[id] = (t, tag) => oneStill(id, t, tag);
for (const id of Object.keys(MOVES)) jobs["move:" + id] = async (t, tag) => { for (const [n, p] of MOVES[id].parts.entries()) for (let i = 0; i < p.at.length; i++) save(`run_${id}_${n}_${String(i).padStart(2, "0")}${tag}`, (await paint(drawing(id, n, i, t), t)).png); };
for (const id of Object.keys(BLINKS)) jobs["blink:" + id] = async (t, tag) => { for (const [i, o] of [0.45, 0.04].entries()) save(`blink_${id}_0_0${i}${tag}`, (await paint(blinking(id, o, t), t)).png); };
jobs["layer:1.1"] = async (t, tag) => { const q = still("1.1a", t); save(`layer_1.1dark${tag}`, (await paint({ ...q, over: { power: { lamp: 0.75, window: 0, bakery: 0 } } }, t, { study: study({ ...q.opts, star: 0 }, "dark") })).png); };
jobs["layer:1.2"] = async (t, tag) => { const q = still("1.2a", t); save(`layer_1.2bare${tag}`, (await paint(q, t, { study: study({ ...q.opts, star: 0 }, "bare") })).png); };
jobs["layer:1.3"] = async (t, tag) => { const q = still("1.3a", t); save(`layer_1.3bare${tag}`, (await paint(q, t, { study: study({ ...q.opts, star: 0 }, "sway") })).png); };
/** The bus painted one flat colour, so its exact shape can be read off the picture. */
jobs["mask:1.4"] = async (t, tag) => { const q = { ...still("1.4a", t), opts: {} }; for (const [name, color] of [["green", "0,1,0"], ["pink", "1,0,1"]]) save(`mask_1.4${name}${tag}`, (await paint(q, t, { study: `const t=T.buildTown({star:0}),e=T.buildTown({star:0,bus:false}),key=(d,i)=>{let k="";for(let j=0;j<3;j++)k+=d.slice(i+j*14,i+j*14+3).map(v=>v.toFixed(3)).join()+";";return k},was=new Set(),C=[${color}];for(let i=0;i<e.data.length;i+=42)was.add(key(e.data,i));for(let i=0;i<t.data.length;i+=42)if(!was.has(key(t.data,i)))for(let j=0;j<3;j++){for(let c=0;c<3;c++)t.data[i+j*14+6+c]=C[c];t.data[i+j*14+9]=.6;t.data[i+j*14+10]=0}Object.assign(m,t);` })).png); };
jobs["layer:1.4"] = async (t, tag) => { const q = still("1.4a", t); save(`layer_1.4empty${tag}`, (await paint({ ...q, opts: { ...q.opts, bus: false } }, t)).png); save(`layer_1.4bus${tag}`, (await paint({ ...q, opts: {} }, t)).png); };
/** What Elian sees in his hands, for the taller phone picture. The approved one, with more sleeve and snow. */
if (process.env.TALL) jobs["insert:5.3"] = async (t) => { const { ownHands, star } = await import("../../storyboard/rig/staging.mjs"), { mood } = await import("../../characters/rig/poses.mjs"), [w, h] = size(t), p = 52 * (Math.PI / 180), face = [0, Math.sin(p), -Math.cos(p)], up = [0, Math.cos(p), Math.sin(p)], H = 39 / 0.46, full = `width:${w}px;height:${h}px`;
  const r = await S.paint({ view: { eye: [5.2, 1.7, 3.1], to: [5.15, 0, 2.9], fov: 52, up: [0, 0, -1] }, opts: { bus: false }, w, h }), art = ownHands("elian", mood("elian", "Reading the star").pose, { bag: false }, (q) => star(q, [0, 118, 33], 13, { face, up, z: 9 }), { box: [-19.5, -157 - 0.17 * H, 39, H] });
  save("insert_5.3a-phone", await shoot(w, h, `<img class="a" src="${b64(r.png)}" style="${full};filter:blur(16px);transform:scale(1.06)"><div class="a" style="${full};filter:drop-shadow(0 22px 26px #2a1b3366)">${art.replace("<svg ", `<svg width="${w}" height="${h}" `)}</div>`)); };
for (const tall of shapes) for (const [id, job] of Object.entries(jobs)) { if (want.length && !want.includes(id)) continue; const t0 = Date.now(); await job(tall, tall ? "-phone" : ""); console.log(id, tall ? "phone" : "wide", ((Date.now() - t0) / 1000).toFixed(0) + " s"); }
await S.close();
