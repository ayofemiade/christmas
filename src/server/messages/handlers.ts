// What the four message addresses do. Kept apart from the route files so tests can call them directly.
import { z } from "zod";
import { check, clean, CLOSES, ENDS, ID, KEY, STYLES, type Draft } from "@/messages/rules";
import { hash, idOf, lock, same, unlock } from "./crypto";
import { addressOf, answer, body } from "./http";
import { spend, within } from "./limits";
import { StoreError, storeFromEnv, type MessageStore } from "./store";

const token = z.string().regex(KEY);
const switchOff = () => process.env.REPORT_SWITCHES_OFF !== "false";
const gone = () => answer({ error: "gone" }, 404);
/**
 * Room for this many messages, kept or reported. At the largest a message can be, that is about 300 MB:
 * well inside the 500 MB of a Supabase Free database. Real messages are far smaller.
 */
const room = () => Number(process.env.MESSAGE_CAP) || 50_000;

/**
 * When the store fails, the visitor is told it is a hiccup, and the log gets one line with a status:
 * never a link, an id or any words.
 */
async function careful(kind: string, work: () => Promise<Response>) {
  try {
    return await work();
  } catch (e) {
    if (!(e instanceof StoreError)) throw e;
    console.error(`messages: ${kind}: store answered ${e.status}`);
    return answer({ error: "store" }, 502);
  }
}

export async function create(
  request: Request,
  store: MessageStore | null = storeFromEnv(),
  now = Date.now(),
) {
  const data = await body(
    request,
    z.object({
      token,
      back: z.string().regex(KEY),
      to: z.string().max(400),
      text: z.string().max(6000),
      from: z.string().max(400),
      style: z.enum(STYLES as [string, ...string[]]),
      website: z.string().optional(), // left empty by people; robots fill it in
    }),
  );
  if (data instanceof Response) return data;
  if (now > CLOSES) return answer({ error: "closed" }, 410);
  if (!store) return answer({ error: "unavailable" }, 503);
  if (data.website) return answer({ error: "shape" }, 400);
  const where = addressOf(request);
  if (!within("create", where, 60)) return answer({ error: "busy" }, 429);
  const draft = clean(data as Draft);
  const problems = check(draft);
  if (problems.length) return answer({ error: "words", problems }, 422);
  if (new TextEncoder().encode(JSON.stringify(draft)).length > 4096)
    return answer({ error: "words", problems: [] }, 422);
  return careful("create", async () => {
    if ((await store.size()) >= room()) return answer({ error: "full" }, 503);
    const id = idOf(data.token);
    const ends = new Date(ENDS).toISOString();
    const kept = await store.put({
      id,
      box: lock(data.token, draft),
      back: hash(data.back),
      made: new Date(now).toISOString(),
      ends,
      state: "live",
    });
    if (kept === "clash") return answer({ error: "clash" }, 409);
    if (kept === "made") spend("create", where);
    return answer({ id, ends }, kept === "made" ? 201 : 200);
  });
}

/** Opening never changes anything, because robots open links too. Only wrong guesses are counted. */
export async function open(request: Request, store: MessageStore | null = storeFromEnv()) {
  const data = await body(
    request,
    z.object({ token: z.string().max(64), part: z.enum(["cover", "letter"]) }),
  );
  if (data instanceof Response) return data;
  if (!store) return answer({ error: "unavailable" }, 503);
  const where = addressOf(request);
  if (!within("miss", where, 60)) return answer({ error: "busy" }, 429);
  return careful("open", async () => {
    const row = KEY.test(data.token) ? await store.get(idOf(data.token)) : null;
    const letter = row && unlock<Draft>(data.token, row.box);
    if (!row || !letter) {
      spend("miss", where);
      return gone();
    }
    return data.part === "cover"
      ? answer({ to: letter.to, style: letter.style })
      : answer({ ...letter, ends: row.ends });
  });
}

export async function takeBack(request: Request, store: MessageStore | null = storeFromEnv()) {
  const data = await body(
    request,
    z.object({ id: z.string().regex(ID), key: z.string().regex(KEY) }),
  );
  if (data instanceof Response) return data;
  if (!store) return answer({ error: "unavailable" }, 503);
  const where = addressOf(request);
  if (!within("back", where, 30)) return answer({ error: "busy" }, 429);
  spend("back", where);
  return careful("take back", async () =>
    (await store.remove(data.id, hash(data.key))) ? answer({ done: true }) : gone(),
  );
}

export async function report(
  request: Request,
  store: MessageStore | null = storeFromEnv(),
  now = Date.now(),
) {
  const data = await body(request, z.object({ token, reason: z.string().max(300) }));
  if (data instanceof Response) return data;
  if (!store) return answer({ error: "unavailable" }, 503);
  const where = addressOf(request);
  if (!within("report", where, 30)) return answer({ error: "busy" }, 429);
  spend("report", where);
  return careful("report", async () => {
    const id = idOf(data.token);
    const row = await store.get(id);
    const letter = row && unlock<Draft>(data.token, row.box);
    if (!row || !letter) return gone();
    await store.report(
      { id, reason: data.reason.trim(), letter, made: new Date(now).toISOString(), ends: row.ends },
      switchOff(),
    );
    return answer({ done: true, off: switchOff() });
  });
}

/**
 * Once a day (Vercel cron, see vercel.json): deletes every message and report that has ended, and keeps the
 * Supabase Free project from being paused for a week without use. Only Vercel's cron, which sends
 * `Authorization: Bearer <CRON_SECRET>`, or the owner with that secret, can call it.
 * Answers and logs counts only: how many are kept, how many ended, how many reports wait.
 */
export async function tend(
  request: Request,
  store: MessageStore | null = storeFromEnv(),
  now = Date.now(),
) {
  const secret = process.env.CRON_SECRET;
  const given = request.headers.get("authorization") ?? "";
  if (!secret || secret.length < 16 || !same(given, `Bearer ${secret}`))
    return answer({ error: "who" }, 401);
  if (!store) return answer({ error: "unavailable" }, 503);
  return careful("tend", async () => {
    const counts = await store.tend(now);
    console.log(
      `messages: tend: ${counts.kept} kept, ${counts.ended} ended and deleted, ${counts.reports} reports`,
    );
    return answer({ ...counts, room: room() });
  });
}
