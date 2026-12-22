// docs.mjs: writes STORYBOARD.md and SHOT_LIST.md from notes.mjs, so words, panels and lists cannot disagree.
import fs from "node:fs"; import { RATE } from "./notes.mjs";
const root = new URL("../../../", import.meta.url), A = "assets/storyboard";
export function writeDocs({ scenes, shots }) {
  const sum = (l) => l.reduce((t, s) => t + s.dur, 0), total = sum(shots), spoken = shots.flatMap((s) => s.words).filter(([w]) => !w.startsWith("On ")).reduce((t, [, x]) => t + x.split(/\s+/).length, 0), NOTE = "_Written by `node assets/storyboard/rig/build.mjs` from [notes.mjs](assets/storyboard/rig/notes.mjs). Change it there, not here._";
  const beats = new Set(shots.map((s) => s.beat)).size, list = (a) => a.join(", ");
  let g = `# Storyboard

The six approved scenes as ${shots.length} shots. Story and words come from [STORY_BIBLE.md](STORY_BIBLE.md) and are unchanged.

**Status:** 19 December 2026. The ending, the star, the timing and the place of June's line are approved. The storyboard as a whole awaits the owner's approval. Pictures are storyboard panels, not production artwork.

${NOTE}

**Look at it:** open [viewer.html](${A}/viewer.html) in a browser, or see [every shot on one page](${A}/00-whole-storyboard.jpg).

**Read with:** [SHOT_LIST.md](SHOT_LIST.md), [CAMERA_AND_COMPOSITION_GUIDE.md](CAMERA_AND_COMPOSITION_GUIDE.md), [SCENE_CONTINUITY.md](SCENE_CONTINUITY.md), [STORYBOARD_ASSET_REQUIREMENTS.md](STORYBOARD_ASSET_REQUIREMENTS.md), [STORYBOARD_TECHNICAL_REVIEW.md](STORYBOARD_TECHNICAL_REVIEW.md).

## The idea

**Every camera in this story is looking for room.** It starts above the town and finds one bare branch. It meets someone with nowhere to stand yet. It learns why the branch is bare, then watches the empty space being filled. Then it steps back, and leaves room for the visitor.

- **The same picture twice.** The branch in shot 1.3 and shot 5.6 is framed identically. Only the star is new.
- **The same spot twice.** In the memory, newcomers are welcomed on the snow where Elian will be given the star.
- **The same hand three times.** Clara's open palm towards the tree, June's under the branch, Arthur's under the branch. Nobody mentions it.
- **The camera is still when people feel something.** It moves in six shots out of 26, and never during the star.

## Timing

Estimated **${total} seconds** when narrated without stopping. That is inside the two-minute ceiling and a little over the first target of 60 to 90.

| Scene | Shots | Estimate |
| --- | --- | --- |
${scenes.map((c) => { const l = shots.filter((s) => s.scene === c.n); return `| ${c.n}. ${c.name} | ${l.length} | ${sum(l)} s |`; }).join("\n")}
| **Total** | **${shots.length}** | **${total} s** |

- Speech is ${spoken} words, about ${Math.round(spoken / RATE)} seconds at ${RATE} words a second. Pictures without speech take the rest.
- **No approved words were cut to fit.** The owner approved about 100 seconds.
- These are review estimates. On the site the visitor presses Continue at the end of each of the ${beats} beats (1A, 1B and so on), and every beat can rest for as long as they like. Playing straight through is an option they choose, never the default. Shots inside one beat follow each other without a press.

## How to read a shot

Shot sizes: EWS extreme wide, WS wide, MWS from the knees or so, MS from the waist or so, MCU head and shoulders, CU one thing, ECU one detail. "Left" and "right" mean the viewer's. Dashed lines on a panel show where a push in ends.

**Labels on panels:** *Draft poses* are storyboard sketches made from the approved characters. *Sketch figure* is the unnamed resident, who has no design yet.

`;
  for (const c of scenes) {
    const l = shots.filter((s) => s.scene === c.n); g += `## Scene ${c.n}: ${c.name}

**${c.feel}.** ${c.idea}

- **Look:** ${c.look}
- **Sound:** ${c.bed}
- **Length:** ${l.length} shots, about ${sum(l)} s. [All its panels](${A}/scene-${c.n}/00-scene-${c.n}-overview.jpg).

`;
    for (const s of l) {
      const words = s.words.map(([w, t, at]) => `> **${w}** (from ${at} s): "${t}"`).join("\n>\n");
      g += `### ${s.id} ${s.t}

![Shot ${s.id}](${A}/scene-${s.scene}/${s.id}${s.still}.jpg)

${s.frames.length > 1 ? `Pictures: ${s.frames.map((f) => `[${f.id}](${A}/scene-${s.scene}/${f.id}.jpg)`).join(", ")}. ` : ""}Phone: ${s.frames.map((f) => `[${f.id}](${A}/scene-${s.scene}/${f.id}-phone.jpg)`).join(", ")}.

**Why it is here:** ${s.why}

| | |
| --- | --- |
| **Size, time, beat** | ${s.size}, about ${s.dur} s, beat ${s.beat} |
| **Camera** | ${s.cam[0]}. Height: ${s.cam[1]}. Angle: ${s.cam[2]} |
| **Movement** | ${s.move} |
| **Starts** | ${s.start} |
| **Ends** | ${s.end} |
| **Near, middle, far** | ${s.fg} / ${s.mid} / ${s.bg} |
| **Open space** | ${s.space} |
| **Eye goes to** | ${s.focus} |
| **Place** | ${s.env}. Must be seen: ${list(s.keep)} |
| **Light** | ${s.light} Change: ${s.change.replace(/\.$/, "")}. |
| **Sound** | ${s.sound} |
| **Captions** | ${s.cap} |
| **In** | ${s.in} |
| **Out** | ${s.out} |
| **On a phone** | ${s.phone} |
| **Reduced motion** | Still picture [${s.id}${s.still}](${A}/scene-${s.scene}/${s.id}${s.still}.jpg), reached by a soft fade |

${s.who.length ? `${s.who.map(([w, t]) => `- **${w}:** ${t}`).join("\n")}\n\n` : ""}${words ? words + "\n\n" : ""}`;
    }
  }
  g += `## What needs a decision

1. **The storyboard as a whole.** The story order, framing, acting, transitions and phone versions.
2. **The resident.** A sketch here. It needs a simple final drawing, seen mostly from behind.

**Decided by the owner, 19 December 2026**

- The last picture is the town from roof height, with the star still recognisable ([the endings compared](assets/star/endings/compare.jpg)).
- Mia's star is the tucked one ([MIA_STAR_DESIGN.md](MIA_STAR_DESIGN.md)).
- About 100 seconds is approved, and the visitor controls the pace.
- June's line falls between the second and third sentences of the narration.
`;
  fs.writeFileSync(new URL("STORYBOARD.md", root), g);

  let t = 0; const row = (s) => { const a = t; t += s.dur; return `| ${s.id} | ${s.t.replace(/\.$/, "")} | ${s.beat} | ${s.size} | ${s.dur} s | ${a} to ${t} s | ${s.move.split(/\.\s|\.$/)[0]} | ${s.words.length ? s.words.map(([w]) => w).filter((w, i, l) => l.indexOf(w) === i).join(", ") : "None"} | ${s.still} | ${s.need.join("; ")} |`; };
  fs.writeFileSync(new URL("SHOT_LIST.md", root), `# Shot list

Every shot, for production. Full direction is in [STORYBOARD.md](STORYBOARD.md), and assets are in [STORYBOARD_ASSET_REQUIREMENTS.md](STORYBOARD_ASSET_REQUIREMENTS.md).

**Status:** 19 December 2026, awaiting the owner's approval.

${NOTE}

**${shots.length} shots, ${beats} beats, about ${total} seconds.** "Time" is the place in a narrated run without pauses. "Still" is the picture used for reduced motion.

${scenes.map((c) => `## Scene ${c.n}: ${c.name}

| Shot | Title | Beat | Size | Length | Time | Camera moves | Words from | Still | Depends on |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
${shots.filter((s) => s.scene === c.n).map(row).join("\n")}
`).join("\n")}
## Layers and movement

| Shot | Layers, back to front | How it moves | Feasible |
| --- | --- | --- | --- |
${shots.map((s) => `| ${s.id} | ${s.tech[0]} | ${s.tech[1]} | ${s.tech[2]} |`).join("\n")}
`);
}
