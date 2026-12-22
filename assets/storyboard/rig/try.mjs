// try.mjs: quick test frames while composing.
import fs from "node:fs"; import { openStage } from "../../environments/rig/stage.mjs"; import { people } from "./staging.mjs"; import { SHOTS, OPTION_CLOSE } from "./shots.mjs";
const [dir, ...want] = process.argv.slice(2), S = await openStage();
for (const s of SHOTS) for (const [i, f] of s.frames.entries()) for (const tall of [0, 1]) { const id = s.id + "abcdef"[i] + (tall ? "-t" : ""); if (!want.some((w) => id.startsWith(w)) || (tall && !want.includes("tall")) || f.blend || f.copy || s.insert) continue; const view = tall ? (f.tall ?? s.tall) : (f.view ?? s.view); if (!view) continue;
  const r = await S.paint({ view, mood: f.mood ?? s.mood ?? "eve", opts: { ...s.opts, ...f.opts }, people: people(view, f.people ?? s.people), over: s.over, w: tall ? 780 : 1280, h: tall ? 1000 : 720 }); fs.writeFileSync(`${dir}/${id}.png`, r.png); }
if (want.includes("opt")) fs.writeFileSync(`${dir}/opt.png`, (await S.paint({ ...OPTION_CLOSE, w: 1280, h: 720 })).png);
await S.close();
