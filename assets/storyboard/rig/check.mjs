// check.mjs: does every word match the Story Bible, and does every line fit its shot?
import fs from "node:fs"; import { NOTES, RATE } from "./notes.mjs"; import { SHOTS } from "./shots.mjs";
const bible = fs.readFileSync(new URL("../../../STORY_BIBLE.md", import.meta.url), "utf8").replace(/[*>\n|]+/g, " ").replace(/\s+/g, " ");
let total = 0, words = 0, spoken = 0, bad = 0;
for (const s of SHOTS) if (!NOTES[s.id]) { bad++; console.log("no notes for", s.id); }
for (const [id, n] of Object.entries(NOTES)) {
  total += n.dur;
  for (const [who, text, at] of n.words) {
    if (!bible.includes(text)) { bad++; console.log("NOT IN THE STORY BIBLE", id, text); }
    if (who.startsWith("On ")) continue;
    const c = text.split(/\s+/).length, end = at + c / RATE; words += c; spoken += c / RATE;
    if (end > n.dur + 0.05) { bad++; console.log("too long for its shot", id, end.toFixed(1), "of", n.dur); }
  }
}
console.log(`${SHOTS.length} shots, ${total} s, ${words} spoken words (${spoken.toFixed(0)} s), ${bad} problems`);
process.exitCode = bad ? 1 : 0;
