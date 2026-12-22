// The message store against a real Supabase project. Run with `npm run test:supabase`.
// It reads SUPABASE_URL and SUPABASE_SECRET_KEY (and, if given, SUPABASE_PUBLISHABLE_KEY) from .env.local.
// It makes a few test messages, checks each operation, and deletes everything it made.
import { existsSync } from "node:fs";
import { afterAll, beforeEach, describe, expect, it } from "vitest";
import type { Draft } from "@/messages/rules";
import { hash, idOf, lock } from "@/server/messages/crypto";
import { create, open, report, takeBack } from "@/server/messages/handlers";
import { forget } from "@/server/messages/limits";
import { SupabaseStore, type Row } from "@/server/messages/store";

if (existsSync(".env.local")) process.loadEnvFile(".env.local");
const url = process.env.SUPABASE_URL;
const secret = process.env.SUPABASE_SECRET_KEY;
const publishable = process.env.SUPABASE_PUBLISHABLE_KEY;
const ready = Boolean(url && secret);

const random = () => Buffer.from(crypto.getRandomValues(new Uint8Array(16))).toString("base64url");
const draft: Draft = {
  to: "Test",
  text: "A test light. It deletes itself.",
  from: "",
  style: "calm",
};
const post = (body: unknown) =>
  new Request("http://localhost:3000/api/x", {
    method: "POST",
    headers: {
      origin: "http://localhost:3000",
      host: "localhost:3000",
      "content-type": "application/json",
      "x-forwarded-for": "10.9.9.9",
    },
    body: JSON.stringify(body),
  });
const made: { id: string; back: string }[] = [];

describe.skipIf(!ready)("the message store, against the real Supabase project", () => {
  const store = new SupabaseStore(url!, secret!);
  beforeEach(() => forget());
  afterAll(async () => {
    for (const one of made) await store.remove(one.id, one.back).catch(() => {});
    // The test's report too, so the owner never finds it among real ones.
    const ids = made.map((one) => one.id).join(",");
    await fetch(`${url!.replace(/\/$/, "")}/rest/v1/message_reports?message_id=in.(${ids})`, {
      method: "DELETE",
      headers: {
        apikey: secret!,
        ...(secret!.startsWith("eyJ") ? { Authorization: `Bearer ${secret}` } : {}),
      },
    });
  });

  it("keeps a message, gives it back, and knows a repeat from a clash", async () => {
    const token = random();
    const back = hash(random());
    const row: Row = {
      id: idOf(token),
      box: lock(token, draft),
      back,
      made: new Date().toISOString(),
      ends: new Date(Date.now() + 3_600_000).toISOString(),
      state: "live",
    };
    made.push({ id: row.id, back });
    expect(await store.put(row)).toBe("made");
    expect(await store.put(row)).toBe("same");
    expect(await store.put({ ...row, back: hash("someone else") })).toBe("clash");
    expect(await store.get(row.id)).toMatchObject({ id: row.id, box: row.box, state: "live" });
    expect(await store.size()).toBeGreaterThanOrEqual(1);
  });

  it("takes a message back only with its key", async () => {
    const token = random();
    const key = random();
    expect((await create(post({ token, back: key, ...draft }), store)).status).toBe(201);
    const id = idOf(token);
    made.push({ id, back: hash(key) });
    expect((await open(post({ token, part: "letter" }), store)).status).toBe(200);
    expect((await takeBack(post({ id, key: random() }), store)).status).toBe(404);
    expect((await takeBack(post({ id, key }), store)).status).toBe(200);
    expect((await open(post({ token, part: "cover" }), store)).status).toBe(404);
  });

  it("switches off only the reported message and keeps a copy for review", async () => {
    const [one, two] = [random(), random()];
    for (const token of [one, two]) {
      const back = random();
      await create(post({ token, back, ...draft }), store);
      made.push({ id: idOf(token), back: hash(back) });
    }
    expect((await report(post({ token: one, reason: "integration test" }), store)).status).toBe(
      200,
    );
    expect((await open(post({ token: one, part: "cover" }), store)).status).toBe(404);
    expect((await open(post({ token: two, part: "cover" }), store)).status).toBe(200);
  });

  it("never shows a message that has ended, and the daily tend deletes it", async () => {
    const token = random();
    const back = hash(random());
    const id = idOf(token);
    made.push({ id, back });
    const ended = new Date(Date.now() - 60_000).toISOString();
    await store.put({ id, box: lock(token, draft), back, made: ended, ends: ended, state: "live" });
    expect(await store.get(id)).toBeNull();
    const counts = await store.tend();
    expect(counts.ended).toBeGreaterThanOrEqual(1);
    expect(await store.remove(id, back)).toBe(false); // already gone
  });

  it("refuses anything that would outlive the season", async () => {
    const token = random();
    await expect(
      store.put({
        id: idOf(token),
        box: lock(token, draft),
        back: hash(random()),
        made: new Date().toISOString(),
        ends: "2027-03-01T00:00:00Z",
        state: "live",
      }),
    ).rejects.toThrow();
  });

  it.skipIf(!publishable)("lets the public key read and write nothing", async () => {
    const base = `${url!.replace(/\/$/, "")}/rest/v1`;
    const headers = { apikey: publishable!, "Content-Type": "application/json" };
    for (const table of ["messages", "message_reports"]) {
      const read = await fetch(`${base}/${table}?select=*`, { headers });
      const rows = read.ok ? ((await read.json()) as unknown[]) : [];
      expect(rows).toEqual([]);
      const write = await fetch(`${base}/${table}`, {
        method: "POST",
        headers,
        body: JSON.stringify({ id: hash("x"), box: "x", back: hash("y"), ends: "2027-01-01" }),
      });
      expect(write.ok).toBe(false);
    }
  });
});

it.runIf(!ready)(
  "is skipped until SUPABASE_URL and SUPABASE_SECRET_KEY are set in .env.local",
  () => {
    expect(ready).toBe(false);
  },
);
