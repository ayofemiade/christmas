// stage.mjs: opens a browser, builds the town once and paints any view of it. Used by build.mjs.
import fs from "node:fs"; import path from "node:path"; import { fileURLToPath } from "node:url"; import { createRequire } from "node:module";
import { Figure, DEFS } from "../../characters/rig/engine.mjs"; import { CAST, drawPose } from "../../characters/rig/poses.mjs"; import { rng } from "./mesh.mjs";
const here = path.dirname(fileURLToPath(import.meta.url)), { chromium } = createRequire(import.meta.url)("@playwright/test"), HOST = "http://town.local/";
export const CARD = { x0: -85, y0: -235, w: 170, h: 245 };
/** One approved character as a standing cut-out, for scale. `plain` leaves out the pose sheet's stand-in prop. */
export function cutout(who, { yaw = 20, pose, plain, light } = {}) {
  const e = CAST[who], f = new Figure({ yaw, ...(light && { light }) }); if (pose === undefined) e.draw(f, {}); else if (plain) e.draw(f, e.poses[pose].pose, e.poses[pose].opts ?? {}); else drawPose(who, f, pose);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1020" height="1470" viewBox="${CARD.x0} ${CARD.y0} ${CARD.w} ${CARD.h}"><defs>${DEFS}</defs><g filter="url(#ink)">${f.svg()}</g></svg>`;
}
/** Falling snow and chimney smoke, laid over a plate. On the site these are the parts that move. */
export function weather(r, { snow = 1, smoke = 1, old = 0, seed = 3 } = {}) {
  const R = rng(seed), { w, h } = r, u = h / 1350; let g = "";
  if (smoke) for (const s of r.smoke) { const [x, y, d] = s.a, up = s.a[1] - s.b[1]; if (d < 2 || x < -80 || x > w + 80 || y < 0 || y > h || up < 3) continue; const k = up * s.k, p = (t, o) => [x + k * (0.25 * t + 1.5 * t * t) + o * k * (0.11 + 0.5 * t) + Math.sin(t * 7 + x) * k * 0.16 * t, y - k * 3.4 * t], N = 14, L = [], Q = []; for (let i = 0; i <= N; i++) { const t = i / N; L.push(p(t, -1 + 0.3 * Math.sin(t * 15 + y))); Q.unshift(p(t, 1 + 0.3 * Math.sin(t * 13 + x))); } const id = "s" + Math.round(x) + "_" + Math.round(y); g += `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="${y}" x2="0" y2="${y - k * 3.4}"><stop offset="0" stop-color="${old ? "#fff6e4" : "#c9c6dc"}" stop-opacity=".5"/><stop offset="1" stop-color="${old ? "#fff6e4" : "#c9c6dc"}" stop-opacity="0"/></linearGradient><path d="M${L.concat(Q).map((q) => q.map((v) => v.toFixed(1)).join(" ")).join("L")}Z" fill="url(#${id})" filter="url(#puff)"/>`; }
  for (let i = 0; i < 300 * snow; i++) { const z = R(), q = (0.9 + 3.1 * z ** 4) * u, o = (0.28 + 0.5 * R()) * (z > 0.9 ? 0.55 : 1); g += `<circle cx="${(R() * w).toFixed(1)}" cy="${(R() * h).toFixed(1)}" r="${q.toFixed(2)}" fill="${old ? "#fffaf0" : "#fbf6ff"}" opacity="${o.toFixed(2)}"/>`; }
  return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><defs><filter id="puff" x="-50%" y="-20%" width="200%" height="140%"><feGaussianBlur stdDeviation="${4 * u}"/></filter></defs>${g}</svg>`;
}
export async function openStage() {
  const b = await chromium.launch({ channel: "chromium", args: ["--use-angle=d3d11", "--enable-gpu", "--ignore-gpu-blocklist"] }), p = await b.newPage();
  p.on("console", (m) => m.type() !== "log" && console.log(m.text().slice(0, 600))); p.on("pageerror", (e) => console.log("PAGE", e.message.slice(0, 900)));
  await p.route(HOST + "**", (r) => { const f = new URL(r.request().url()).pathname.slice(1); return f.endsWith(".mjs") ? r.fulfill({ contentType: "text/javascript", body: fs.readFileSync(path.join(here, f), "utf8") }) : r.fulfill({ contentType: "text/html", body: "<canvas id=c></canvas>" }); }); await p.goto(HOST);
  await p.evaluate(async () => { const [T, R, M, G] = await Promise.all(["town", "render", "moods", "mesh"].map((n) => import(`./${n}.mjs`))); Object.assign(window, { T, R, M, G, P: new R.Painter(document.getElementById("c")) }); });
  const cuts = new Map(); // character cut-outs are slow to draw, so each is made once
  return {
    browser: b, close: () => b.close(),
    /** view {eye,to,fov|span}, mood, opts: town options, people [{who,at:[x,z],y,yaw,pose,plain,flip}] or [{svg,at,res}] for a drawing made elsewhere,
     *  study: code that draws one thing instead of the town, over: changes to the mood, marks: points to find on the picture */
    async paint({ view, mood = "eve", w = 2400, h = 1350, opts = {}, people = [], study, over = {}, marks = [], depth = false }) {
      const imgs = [];
      for (const q of people) {
        const k = q.svg ? q.svg + q.res : JSON.stringify([q.who, q.yaw, q.pose, q.plain, q.light]);
        if (!cuts.has(k)) { const c = await b.newPage({ viewport: { width: 1020, height: 1470 }, deviceScaleFactor: q.res ?? 1 }); await c.setContent(`<style>body{margin:0;background:transparent}svg{display:block}</style>${q.svg ?? cutout(q.who, q)}`); cuts.set(k, (await c.screenshot({ omitBackground: true })).toString("base64")); await c.close(); }
        imgs.push(cuts.get(k));
      }
      const r = await p.evaluate(async ({ view, mood, w, h, opts, people, study, over, imgs, CARD, marks, depth }) => {
        const { P, T, M, G } = window, key = study ?? JSON.stringify(opts);
        if (window.now !== key) { P.draws.slice().forEach((d) => P.remove(d)); const t0 = performance.now(); if (study) { const m = new G.Mesh(); m.paths = [{ seg: [0, 900, 1, 900], w: 0, kind: "walk" }]; new Function("m", "T", "G", study)(m, T, G); window.town = m; } else window.town = T.buildTown(opts); P.add(window.town); window.now = key; window.built = performance.now() - t0; }
        const town = window.town, cards = [];
        for (let i = 0; i < people.length; i++) { // a cut-out standing up, turned to the camera
          const q = people[i], m = new G.Mesh(); m.id = 5000 + i; const im = new Image(); im.src = "data:image/png;base64," + imgs[i]; await im.decode();
          const [x, z] = q.at, dx = view.eye[0] - x, dz = view.eye[2] - z, l = Math.hypot(dx, dz), f = q.flip ? -1 : 1, X = (u) => ((CARD.x0 + CARD.w * u) / 100) * f, at = (u, v) => [x + (dz / l) * X(u), (q.y ?? 0) + (-CARD.y0 - CARD.h * (1 - v)) / 100, z - (dx / l) * X(u)], o = { mat: G.MAT.figure, color: "#ffffff" };
          m.tri(at(0, 0), at(1, 0), at(1, 1), o, [0, 0], [1, 0], [1, 1]); m.tri(at(0, 0), at(1, 1), at(0, 1), o, [0, 0], [1, 1], [0, 1]); cards.push(P.add(m, im));
        }
        const t1 = performance.now(), cam = P.draw(view, { ...M.MOODS[mood], ...over }, town, w, h); P.gl.finish(); const ms = performance.now() - t1, url = document.getElementById("c").toDataURL("image/png");
        // `depth`: how far each pixel is from the eye, as grey. 0.3 m is black, 120 m is 254, nothing (the sky) is white.
        let depthUrl; if (depth) { const g = P.gl, a = new Float32Array(w * h * 4); g.bindFramebuffer(g.FRAMEBUFFER, P.G.fb); g.readBuffer(g.COLOR_ATTACHMENT2); g.readPixels(0, 0, w, h, g.RGBA, g.FLOAT, a); const c = document.createElement("canvas"); c.width = w; c.height = h; const x = c.getContext("2d"), im = x.createImageData(w, h);
          for (let y = 0; y < h; y++) for (let i = 0; i < w; i++) { const k = ((h - 1 - y) * w + i) * 4, d = Math.hypot(a[k] - view.eye[0], a[k + 1] - view.eye[1], a[k + 2] - view.eye[2]), v = a[k + 3] > 0 ? Math.max(0, Math.min(254, Math.round((255 * Math.log(d / 0.3)) / Math.log(400)))) : 255, o = (y * w + i) * 4; im.data[o] = im.data[o + 1] = im.data[o + 2] = v; im.data[o + 3] = 255; }
          x.putImageData(im, 0, 0); depthUrl = c.toDataURL("image/png"); } cards.forEach((d) => P.remove(d));
        const seen = (q) => { const [a, c, d] = cam.project(q); return [a * w, c * h, d]; };
        const gl = P.gl, buf = new Float32Array(4), near = (q) => { const [a, c, d] = seen(q); if (d < 0.2 || a < 0 || c < 0 || a >= w || c >= h) return false; gl.bindFramebuffer(gl.FRAMEBUFFER, P.G.fb); gl.readBuffer(gl.COLOR_ATTACHMENT2); gl.readPixels(a | 0, (h - 1 - c) | 0, 1, 1, gl.RGBA, gl.FLOAT, buf); if (buf[3] < 0.5) return true; const L = (v) => Math.hypot(v[0] - view.eye[0], v[1] - view.eye[1], v[2] - view.eye[2]); return L(buf) > L(q) - 0.6; };
        const open = (s) => [0.15, 0.5, 1, 1.5, 2.1, 2.8, 3.5].every((y) => [0, 0.35 + y * 0.35].every((x) => near([s.p[0] + x, s.p[1] + y, s.p[2]]))); // smoke only where nothing stands in front of it
        return { url, ms, built: window.built, tris: town.n / 3, lights: town.lights.length, err: P.gl.getError(), smoke: town.smoke.map((s, i) => ({ ...s, i })).filter(open).map((s) => ({ i: s.i, k: s.k, a: seen(s.p), b: seen([s.p[0], s.p[1] + 1, s.p[2]]) })), marks: marks.map(seen), shown: marks.map(near), tree: town.tree, depthUrl };
      }, { view, mood, w, h, opts, people: people.map(({ at, y, flip }) => ({ at, y, flip })), study, over, imgs, CARD, marks, depth });
      const png = Buffer.from(r.url.split(",")[1], "base64"); delete r.url; const depthPng = r.depthUrl && Buffer.from(r.depthUrl.split(",")[1], "base64"); delete r.depthUrl; return { ...r, png, w, h, depthPng };
    },
  };
}
