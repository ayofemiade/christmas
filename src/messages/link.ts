// In the browser: the keys a link is made of, and what this device remembers.
import { KEY, STYLES, type Draft, type Style } from "./rules";

/** 128 random bits as 22 letters. The link, and the separate take-back key, are made here (TECHNICAL_ARCHITECTURE.md). */
export const newKey = () => {
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  return btoa(String.fromCharCode(...bytes))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
};
export const letterLink = (token: string) => `${location.origin}/m#${token}`;
export const backLink = (id: string, back: string) => `${location.origin}/take-back#${id}.${back}`;

/** The part after # in /m#…, if it looks like a token. */
export function tokenHere() {
  const t = decodeURIComponent(location.hash.slice(1)).trim();
  return KEY.test(t) ? t : undefined;
}

// ---------- the draft, in this tab only ----------
export type Kept = Draft & { step: "write" | "look"; token: string; back: string };
const DRAFT = "light-draft";
export const blank = (): Kept => ({
  to: "",
  text: "",
  from: "",
  style: "calm",
  step: "write",
  token: newKey(),
  back: newKey(),
});
export function readDraft(): Kept {
  try {
    const kept = JSON.parse(sessionStorage.getItem(DRAFT) ?? "null") as Kept | null;
    if (kept && KEY.test(kept.token) && KEY.test(kept.back) && STYLES.includes(kept.style as Style))
      return kept;
  } catch {}
  return blank();
}
export function keepDraft(kept: Kept) {
  try {
    sessionStorage.setItem(DRAFT, JSON.stringify(kept));
  } catch {}
}
export function dropDraft() {
  try {
    sessionStorage.removeItem(DRAFT);
  } catch {}
}
/** "Send one back": the name to answer, handed from the letter to the writing page. */
export function replyTo(name?: string) {
  try {
    if (name === undefined) {
      const was = sessionStorage.getItem("light-reply") ?? "";
      sessionStorage.removeItem("light-reply");
      return was;
    }
    sessionStorage.setItem("light-reply", name);
  } catch {}
  return "";
}

// ---------- links made on this device ("Yours") ----------
export type Mine = { token: string; id: string; back: string; to: string; made: string };
const YOURS = "light-yours";
export function readYours(): Mine[] {
  try {
    return (JSON.parse(localStorage.getItem(YOURS) ?? "[]") as Mine[]).filter((m) =>
      KEY.test(m.token),
    );
  } catch {
    return [];
  }
}
/** False when this browser will not remember (a private window, or storage turned off). */
export function keepMine(mine: Mine) {
  try {
    const list = readYours().filter((m) => m.id !== mine.id);
    localStorage.setItem(YOURS, JSON.stringify([mine, ...list]));
    return readYours().some((m) => m.id === mine.id);
  } catch {
    return false;
  }
}
export function forgetMine(id: string) {
  try {
    localStorage.setItem(YOURS, JSON.stringify(readYours().filter((m) => m.id !== id)));
  } catch {}
}

/** Talks to our own server. Gives the status, and the answer when there is one; status 0 when unreachable. */
export async function ask<T = Record<string, unknown>>(
  path: string,
  body: unknown,
): Promise<[number, T | undefined]> {
  try {
    const answer = await fetch(path, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
      cache: "no-store",
    });
    return [answer.status, (await answer.json().catch(() => undefined)) as T | undefined];
  } catch {
    return [0, undefined];
  }
}

const MONTHS =
  "January February March April May June July August September October November December".split(
    " ",
  );
/**
 * "31 January 2027". Written out by hand: the browser's own date formatting loads its language data
 * on first use, which cost about 40 ms in the middle of the envelope opening on a slow phone.
 */
export function longDate(when: Date | number | string, { utc = true, year = true } = {}) {
  const d = new Date(when);
  const [day, month, y] = utc
    ? [d.getUTCDate(), d.getUTCMonth(), d.getUTCFullYear()]
    : [d.getDate(), d.getMonth(), d.getFullYear()];
  return `${day} ${MONTHS[month]}${year ? ` ${y}` : ""}`;
}
export const until = (iso: string) => longDate(iso);
