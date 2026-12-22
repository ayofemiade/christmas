// What a private message may hold. The same rules help in the browser and decide on the server.

/** The one place these numbers live (EXPERIENCE_AND_UX_BLUEPRINT.md, Limits). */
export const LIMITS = { text: 600, to: 40, from: 40, breaks: 12, bytes: 4096 } as const;
/** New messages close at the end of 14 January 2027; everything ends at the end of 31 January 2027 (D4). */
export const CLOSES = Date.UTC(2027, 0, 14, 23, 59, 59);
export const ENDS = Date.UTC(2027, 0, 31, 23, 59, 59);

export type Style = "calm" | "joyful" | "tender";
export const STYLES: Style[] = ["calm", "joyful", "tender"];
export type Draft = { to: string; text: string; from: string; style: Style };
export type Problem =
  | { field: keyof Omit<Draft, "style">; kind: "empty" }
  | { field: keyof Omit<Draft, "style">; kind: "long"; count: number; limit: number }
  | { field: keyof Omit<Draft, "style">; kind: "address" | "odd" | "breaks" };

const words = typeof Intl !== "undefined" && "Segmenter" in Intl ? new Intl.Segmenter() : undefined;
/** Characters as a person sees them: a family emoji or an accented letter counts once. */
export function count(text: string) {
  if (!words) return [...text].length;
  return Array.from(words.segment(text)).length;
}

/** Pasted text comes with Windows line ends and tabs. They become what they look like. */
export const tidy = (text: string) => text.replace(/\r\n?/g, "\n").replace(/\t/g, " ");

// Web addresses are not allowed (D19). Bare names only count with endings nobody types by accident.
const ADDRESS =
  /(?:https?:\/\/|\bwww\.|\b[a-z0-9-]{2,}\.(?:com|net|org|io|ly|xyz|app|link|site|online|shop|click|top|info|biz|ru|cn|gl|gg|tk|co\.uk|com\.ng)\b)/i;
// Invisible controls, and the marks that can turn text around to disguise it.
const ODD = /[\u0000-\u0009\u000B-\u001F\u007F-\u009F\u202A-\u202E\u2066-\u2069\uFFF9-\uFFFB]/;

export function check(draft: Draft): Problem[] {
  const found: Problem[] = [];
  const text = tidy(draft.text);
  if (!text.trim()) found.push({ field: "text", kind: "empty" });
  for (const field of ["to", "text", "from"] as const) {
    const value = field === "text" ? text : draft[field];
    const n = count(value.trim());
    if (n > LIMITS[field]) found.push({ field, kind: "long", count: n, limit: LIMITS[field] });
    if (ADDRESS.test(value)) found.push({ field, kind: "address" });
    if (ODD.test(value) || (field !== "text" && value.includes("\n")))
      found.push({ field, kind: "odd" });
  }
  if ((text.match(/\n/g)?.length ?? 0) > LIMITS.breaks)
    found.push({ field: "text", kind: "breaks" });
  return found;
}

/** The words a person reads about one problem. Draft wording, pending the owner. */
export function say(p: Problem) {
  const name = { to: "The name it's for", from: "Your name", text: "The message" }[p.field];
  switch (p.kind) {
    case "empty":
      return "Please write a few words first.";
    case "long": {
      const over = p.count - p.limit;
      return `${name} is ${p.count} characters. The limit is ${p.limit}, so take out about ${over}.`;
    }
    case "address":
      return "Web addresses can't go in a message, so nobody can use one to trick anyone.";
    case "breaks":
      return `Please use no more than ${LIMITS.breaks} line breaks.`;
    case "odd":
      return p.field === "text"
        ? "There's an invisible character in the message, probably from pasting. Please type that part again."
        : `${name} should be one short line.`;
  }
}

/** The message as it is kept: trimmed, with line ends made plain. */
export const clean = (draft: Draft): Draft => ({
  to: draft.to.trim(),
  text: tidy(draft.text).trim(),
  from: draft.from.trim(),
  style: STYLES.includes(draft.style) ? draft.style : "calm",
});

/** 22 letters of base64url: 128 random bits. */
export const KEY = /^[A-Za-z0-9_-]{22}$/;
export const ID = /^[0-9a-f]{64}$/;
