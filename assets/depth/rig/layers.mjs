// layers.mjs: paints what a resting picture needs to move a little with the pointer. Run from the project root:
//   node assets/depth/rig/layers.mjs DIR [wide|phone] ids...   (set TALL=1 for phone pictures, as for the stills; SMALL=1 for snow depth only)
// For each id it writes: depth_ID.png (how far each pixel is), full_ID.png (the still, painted again, to check it matches)
// and plate_ID_N.png (everything further than N metres, with the sky, for what the near things hide).
import fs from "node:fs"; import path from "node:path";
import { openStage } from "../../environments/rig/stage.mjs"; import { person } from "../../motion/rig/tween.mjs"; import { MARKS } from "../../star/rig/hang.mjs"; import { still } from "../../motion/rig/moves.mjs";
const [dir, ...args] = process.argv.slice(2), tall = args.includes("phone"), ids = args.filter((a) => !["wide", "phone"].includes(a));
const CUT = { "1.1b": 25, "2.2a": 3 }, DROP = { "2.2a": ["mia"] }; // metres: where the front layer ends; who is in front
fs.mkdirSync(dir, { recursive: true }); const S = await openStage(), tag = tall ? "-phone" : "";
const [w, h] = tall ? [828, 1800] : [1920, 1080];
for (const id of ids) {
  if (process.env.GLOW) { // the tree's lights turned down, to breathe against the still
    const q = still(id, tall), people = q.people.map((p) => person(q.view, p)), k = +process.env.GLOW;
    const r = await S.paint({ mood: q.mood, over: { ...q.over, power: { ...q.over?.power, tree: (q.over?.power?.tree ?? 1) * k } }, opts: { ...q.opts, star: 0 }, people, w, h, view: q.view, marks: MARKS });
    fs.writeFileSync(path.join(dir, `glow_${id}${tag}.png`), r.png); console.log(id, tag, "glow", k); continue;
  }
  if (process.env.SMALL) { // only the depth, small, for the snow: painted at twice the size, kept as the nearest of each 2 by 2
    const q = still(id, tall), people = q.people.map((p) => person(q.view, p)), [sw, sh] = tall ? [276, 600] : [640, 360];
    const r = await S.paint({ mood: q.mood, over: q.over, opts: { ...q.opts, star: 0 }, people, w: sw, h: sh, view: q.view, depth: true });
    fs.writeFileSync(path.join(dir, `small_${id}${tag}.png`), r.depthPng); console.log(id, tag, "depth"); continue;
  }
  const q = still(id, tall), people = q.people.map((p) => person(q.view, p)), base = { mood: q.mood, over: q.over, opts: { ...q.opts, star: 0 }, people, w, h, marks: MARKS };
  const full = await S.paint({ ...base, view: q.view, depth: true });
  fs.writeFileSync(path.join(dir, `full_${id}${tag}.png`), full.png); fs.writeFileSync(path.join(dir, `depth_${id}${tag}.png`), full.depthPng);
  const cut = +(process.env.CUT ?? CUT[id] ?? 12), drop = DROP[id], plate = await S.paint(drop ? { ...base, people: people.filter((_, i) => !drop.includes(q.people[i].who)), view: q.view } : { ...base, view: { ...q.view, slice: [cut, 1e4], sky: true } });
  fs.writeFileSync(path.join(dir, `plate_${id}${tag}_${cut}.png`), plate.png); console.log(id, tag, "painted", Math.round(full.ms), "ms", "eye", q.view.eye.join(","));
}
await S.close();
