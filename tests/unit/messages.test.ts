import { mkdtempSync, readFileSync, readdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterAll, beforeEach, describe, expect, it } from "vitest";
import { check, clean, count, CLOSES, LIMITS, type Draft } from "@/messages/rules";
import { hash, idOf, lock, unlock } from "@/server/messages/crypto";
import { create, open, report, takeBack, tend } from "@/server/messages/handlers";
import { forget } from "@/server/messages/limits";
import { FileStore, SupabaseStore, type Row } from "@/server/messages/store";

const dir = mkdtempSync(path.join(tmpdir(), "lights-"));
afterAll(() => rmSync(dir, { recursive: true, force: true }));
beforeEach(() => forget());
const store = new FileStore(dir);
const random = () => Buffer.from(crypto.getRandomValues(new Uint8Array(16))).toString("base64url");
const draft = (more: Partial<Draft> = {}): Draft => ({
  to: "Ada",
  text: "Thank you for the soup in March.",
  from: "Sam",
  style: "calm",
  ...more,
});
const post = (body: unknown, headers: Record<string, string> = {}) =>
  new Request("http://localhost:3000/api/x", {
    method: "POST",
    headers: {
      origin: "http://localhost:3000",
      host: "localhost:3000",
      "content-type": "application/json",
      "x-forwarded-for": "10.0.0.1",
      ...headers,
    },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });

describe("what a message may hold", () => {
  it("counts what a person sees as one character", () => {
    expect(count("👨‍👩‍👧")).toBe(1);
    expect(count("é")).toBe(1);
    expect(count("مرحبا")).toBe(5);
  });
  it("accepts ordinary messages, in any script", () => {
    expect(check(draft())).toEqual([]);
    expect(check(draft({ text: "Ẹ ku ọdun. 新年快乐. مع السلامة ❤️", to: "", from: "" }))).toEqual(
      [],
    );
    expect(
      check(draft({ text: "I was so tired.In the end it was fine. e.g. me, Mr.Smith" })),
    ).toEqual([]);
  });
  it("keeps what is too long and says how much", () => {
    const problems = check(draft({ text: "a".repeat(LIMITS.text + 40) }));
    expect(problems).toEqual([{ field: "text", kind: "long", count: 640, limit: 600 }]);
  });
  it("refuses web addresses, empty messages, too many lines and hidden characters", () => {
    for (const text of [
      "see https://x.y",
      "go to www.example.org",
      "bit.ly/abc",
      "visit lights.com now",
    ])
      expect(check(draft({ text })).map((p) => p.kind)).toContain("address");
    expect(check(draft({ text: "   " }))[0].kind).toBe("empty");
    expect(check(draft({ text: "a\n".repeat(14) + "b" }))[0].kind).toBe("breaks");
    expect(check(draft({ text: "hi \u202Eevil" }))[0].kind).toBe("odd");
    expect(check(draft({ to: "Ada\nLovelace" }))[0].kind).toBe("odd");
  });
  it("makes pasted line ends plain and trims", () => {
    expect(clean(draft({ text: "  one\r\ntwo\t ", style: "odd" as Draft["style"] }))).toMatchObject(
      { text: "one\ntwo", style: "calm" },
    );
  });
});

describe("the lock", () => {
  it("opens only with its own token, and the id gives nothing away", () => {
    const t = random();
    const box = lock(t, draft());
    expect(unlock(t, box)).toEqual(draft());
    expect(unlock(random(), box)).toBeUndefined();
    expect(box).not.toContain("soup");
    expect(idOf(t)).toMatch(/^[0-9a-f]{64}$/);
    expect(idOf(t)).not.toContain(Buffer.from(t).toString("hex"));
  });
});

describe("the addresses", () => {
  it("creates once, opens the cover then the letter, and the stored file holds no words", async () => {
    const token = random();
    const back = random();
    const made = await create(post({ token, back, ...draft() }), store);
    expect(made.status).toBe(201);
    const again = await create(post({ token, back, ...draft() }), store);
    expect(again.status).toBe(200); // pressed twice: still one message
    expect(readdirSync(path.join(dir, "messages"))).toHaveLength(1);
    const kept = readFileSync(path.join(dir, "messages", `${idOf(token)}.json`), "utf8");
    expect(kept).not.toMatch(/Ada|soup|Sam/);
    expect(kept).not.toContain(token);
    expect(await (await open(post({ token, part: "cover" }), store)).json()).toEqual({
      to: "Ada",
      style: "calm",
    });
    const letter = await (await open(post({ token, part: "letter" }), store)).json();
    expect(letter).toMatchObject({
      to: "Ada",
      text: "Thank you for the soup in March.",
      from: "Sam",
    });
    expect(made.headers.get("x-robots-tag")).toContain("noindex");
    expect(made.headers.get("cache-control")).toBe("no-store");
  });
  it("answers the same for invented, malformed and taken-back links", async () => {
    const token = random();
    const back = random();
    await create(post({ token, back, ...draft() }), store);
    const wrongKey = await takeBack(post({ id: idOf(token), key: random() }), store);
    expect(wrongKey.status).toBe(404);
    expect((await takeBack(post({ id: idOf(token), key: back }), store)).status).toBe(200);
    for (const t of [token, random(), "short", token.slice(0, 21) + "A"]) {
      const r = await open(post({ token: t, part: "cover" }), store);
      expect([r.status, await r.json()]).toEqual([404, { error: "gone" }]);
    }
  });
  it("refuses other sites, other shapes, big bodies, robots and bad words", async () => {
    const ok = { token: random(), back: random(), ...draft() };
    expect((await create(post(ok, { origin: "https://elsewhere.example" }), store)).status).toBe(
      403,
    );
    expect((await create(post(ok, { "content-type": "text/plain" }), store)).status).toBe(415);
    expect((await create(post("x".repeat(9000)), store)).status).toBe(413);
    expect((await create(post({ ...ok, token: "nope" }), store)).status).toBe(400);
    expect((await create(post({ ...ok, website: "spam" }), store)).status).toBe(400);
    const words = await create(post({ ...ok, text: "www.trick.com" }), store);
    expect(words.status).toBe(422);
    expect((await words.json()).problems[0].kind).toBe("address");
  });
  it("says when links are not open, and when the season has closed", async () => {
    const ok = { token: random(), back: random(), ...draft() };
    expect((await create(post(ok), null)).status).toBe(503);
    expect((await create(post(ok), store, CLOSES + 1)).status).toBe(410);
  });
  it("slows down many wrong guesses from one address", async () => {
    for (let i = 0; i < 60; i++) await open(post({ token: random(), part: "cover" }), store);
    expect((await open(post({ token: random(), part: "cover" }), store)).status).toBe(429);
    expect(
      (
        await open(
          post({ token: random(), part: "cover" }, { "x-forwarded-for": "10.0.0.2" }),
          store,
        )
      ).status,
    ).toBe(404);
  });
  it("a report keeps the message for a keeper and switches the link off", async () => {
    const token = random();
    await create(post({ token, back: random(), ...draft() }), store);
    expect((await report(post({ token, reason: "Not kind" }), store)).status).toBe(200);
    expect((await open(post({ token, part: "cover" }), store)).status).toBe(404);
    const kept = readdirSync(path.join(dir, "reports"));
    expect(JSON.parse(readFileSync(path.join(dir, "reports", kept[0]), "utf8"))).toMatchObject({
      reason: "Not kind",
      letter: { text: draft().text },
    });
  });
  it("forgets messages that have ended", async () => {
    const row: Row = {
      id: hash("x"),
      box: "b",
      back: hash("y"),
      made: "2026-12-01T00:00:00Z",
      ends: "2026-12-02T00:00:00Z",
      state: "live",
    };
    expect(await store.put(row)).toBe("made");
    expect(await store.get(row.id)).toBeNull();
  });
});

describe("the Supabase store, against a pretend server", () => {
  it("sends the right requests with the secret key, and never the token", async () => {
    const seen: { url: string; init: RequestInit }[] = [];
    const call = (async (url: string, init: RequestInit) => {
      seen.push({ url, init });
      if (init.method === "POST") return new Response(null, { status: 409 });
      if (init.method === "DELETE") return Response.json([{ id: "a" }]);
      return Response.json([
        {
          id: hash("a"),
          box: "b",
          back: hash("k"),
          made: "",
          ends: "2099-01-01T00:00:00Z",
          state: "live",
        },
      ]);
    }) as typeof fetch;
    const s = new SupabaseStore("https://x.supabase.co/", "sb_secret_abc", call);
    expect(
      await s.put({
        id: hash("a"),
        box: "b",
        back: hash("k"),
        made: "",
        ends: "2099-01-01T00:00:00Z",
        state: "live",
      }),
    ).toBe("same");
    expect(await s.get(hash("a"))).not.toBeNull();
    expect(await s.remove(hash("a"), hash("k"))).toBe(true);
    expect(seen[0].url).toBe("https://x.supabase.co/rest/v1/messages");
    // Supabase's new secret keys go in the apikey header only, never as a bearer token.
    const sent = seen[0].init.headers as Record<string, string>;
    expect(sent.apikey).toBe("sb_secret_abc");
    expect(sent.Authorization).toBeUndefined();
    // Only live messages that have not ended are ever asked for.
    expect(seen[2].url).toMatch(/state=eq\.live&ends=gt\.\d{4}-/);
    expect(seen[2].url).toContain(`?id=eq.${hash("a")}`);
    expect(seen.at(-1)!.url).toContain(`back=eq.${hash("k")}`);
  });
});

describe("the Supabase store, when things go wrong", () => {
  const row: Row = {
    id: hash("a"),
    box: "b",
    back: hash("k"),
    made: "",
    ends: "2099-01-01T00:00:00Z",
    state: "live",
  };
  it("sends a legacy service_role key as a bearer token too, because that key expects it", async () => {
    let sent: Record<string, string> = {};
    const call = (async (_: string, init: RequestInit) => {
      sent = init.headers as Record<string, string>;
      return new Response(null, { status: 201 });
    }) as typeof fetch;
    await new SupabaseStore("https://x.supabase.co", "eyJhbGciOi.legacy", call).put(row);
    expect(sent.Authorization).toBe("Bearer eyJhbGciOi.legacy");
  });
  it("accepts a project URL copied with /rest/v1 on the end", async () => {
    let asked = "";
    const call = (async (url: string) => {
      asked = url;
      return new Response(null, { status: 201 });
    }) as typeof fetch;
    await new SupabaseStore(" https://x.supabase.co/rest/v1/ ", "sb_secret_abc", call).put(row);
    expect(asked).toBe("https://x.supabase.co/rest/v1/messages");
  });
  it("answers 502 with nothing personal when the store is down, and logs a status only", async () => {
    const down = (async () => {
      throw new Error("ECONNRESET at https://x.supabase.co token=secret");
    }) as typeof fetch;
    const s = new SupabaseStore("https://x.supabase.co", "sb_secret_abc", down);
    const lines: string[] = [];
    const was = console.error;
    console.error = (line: string) => lines.push(line);
    const token = random();
    const made = await create(post({ token, back: random(), ...draft() }), s);
    const read = await open(post({ token, part: "letter" }), s);
    console.error = was;
    expect([made.status, read.status]).toEqual([502, 502]);
    expect(await made.json()).toEqual({ error: "store" });
    expect(lines).toEqual([
      "messages: create: store answered 0",
      "messages: open: store answered 0",
    ]);
    expect(lines.join()).not.toContain(token);
  });
  it("counts and deletes ended messages in the daily tend", async () => {
    const seen: string[] = [];
    const call = (async (url: string, init: RequestInit) => {
      seen.push(`${init.method ?? "GET"} ${url}`);
      return new Response(null, { status: 200, headers: { "content-range": "*/3" } });
    }) as typeof fetch;
    const counts = await new SupabaseStore("https://x.supabase.co", "sb_secret_abc", call).tend(
      Date.UTC(2027, 1, 1),
    );
    expect(counts).toEqual({ kept: 3, ended: 3, reports: 3 });
    expect(seen[0]).toBe(
      "DELETE https://x.supabase.co/rest/v1/messages?select=id&ends=lte.2027-02-01T00:00:00.000Z",
    );
  });
});

describe("the daily tend and the room left", () => {
  const tendIn = mkdtempSync(path.join(tmpdir(), "tend-"));
  afterAll(() => rmSync(tendIn, { recursive: true, force: true }));
  const here = new FileStore(tendIn);
  const get = (headers: Record<string, string> = {}) =>
    new Request("http://localhost:3000/api/messages/tend", { headers });
  it("only answers to the cron secret", async () => {
    process.env.CRON_SECRET = "a-long-enough-cron-secret";
    expect((await tend(get(), here)).status).toBe(401);
    expect((await tend(get({ authorization: "Bearer wrong-but-long-enough" }), here)).status).toBe(
      401,
    );
    const ok = await tend(get({ authorization: "Bearer a-long-enough-cron-secret" }), here);
    expect(ok.status).toBe(200);
    delete process.env.CRON_SECRET;
    expect(
      (await tend(get({ authorization: "Bearer a-long-enough-cron-secret" }), here)).status,
    ).toBe(401);
  });
  it("deletes every message and report once the season has ended", async () => {
    process.env.CRON_SECRET = "a-long-enough-cron-secret";
    const token = random();
    await create(post({ token, back: random(), ...draft() }), here);
    await report(post({ token, reason: "" }), here);
    await create(post({ token: random(), back: random(), ...draft() }), here);
    const auth = { authorization: "Bearer a-long-enough-cron-secret" };
    expect(await (await tend(get(auth), here)).json()).toMatchObject({
      kept: 2,
      ended: 0,
      reports: 1,
    });
    const after = await tend(get(auth), here, Date.UTC(2027, 1, 1));
    expect(await after.json()).toMatchObject({ kept: 0, ended: 2, reports: 0 });
    delete process.env.CRON_SECRET;
  });
  it("stops making links when the room is used up, and says so", async () => {
    process.env.MESSAGE_CAP = "1";
    const full = new FileStore(mkdtempSync(path.join(tmpdir(), "full-")));
    expect((await create(post({ token: random(), back: random(), ...draft() }), full)).status).toBe(
      201,
    );
    const no = await create(post({ token: random(), back: random(), ...draft() }), full);
    expect([no.status, (await no.json()).error]).toEqual([503, "full"]);
    delete process.env.MESSAGE_CAP;
  });
});
