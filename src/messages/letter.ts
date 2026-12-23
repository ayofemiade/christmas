// How a letter is set. The page and the card follow the same rules, so what is kept matches what was read.
import type { Draft } from "./rules";

/** The season the letters belong to, written at the top like the date on a letter. */
export const DATELINE = "Christmas 2026";

/** Short notes are set large, long ones smaller, so every letter fills its page without crowding it. */
export type Measure = "short" | "middle" | "long";
export function measure(text: string): Measure {
  const n = [...text.trim()].length;
  const lines = text.trim().split("\n").length;
  if (n <= 150 && lines <= 4) return "short";
  if (n <= 360 && lines <= 8) return "middle";
  return "long";
}

/** "Dear Ada," when there is a name; nothing when there isn't, and the letter simply begins. */
export const greeting = (letter: Pick<Draft, "to">) => (letter.to ? `Dear ${letter.to},` : "");

/** Left in a suggestion for the writer to fill in, such as "[their name]". */
export const GAP = /\[[^\]\n]{1,60}\]/;
