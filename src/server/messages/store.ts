import { promises as fs } from "node:fs";
import path from "node:path";
import { same } from "./crypto";

/** One message as it is kept. Nothing here can be read without the link. */
export type Row = {
  id: string;
  box: string;
  back: string;
  made: string;
  ends: string;
  state: "live" | "reported";
};
export type Report = { id: string; reason: string; letter: unknown; made: string; ends: string };

export interface MessageStore {
  /** "same" when this exact message is already kept (a repeated Create), "clash" when another one has that id. */
  put(row: Row): Promise<"made" | "same" | "clash">;
  /** Only live messages that have not ended. */
  get(id: string): Promise<Row | null>;
  /** Takes a message back. False when there is nothing to take back with that key. */
  remove(id: string, back: string): Promise<boolean>;
  report(report: Report, switchOff: boolean): Promise<void>;
  /** How many messages are kept, live or not. Used to stay well inside the free database's 500 MB. */
  size(): Promise<number>;
  /** The daily look after: deletes what has ended, and says how many are left. Never anything personal. */
  tend(now?: number): Promise<Tended>;
}
export type Tended = { kept: number; ended: number; reports: number };

/** The store could not be reached or refused. Says only a status, never what was asked. */
export class StoreError extends Error {
  constructor(public status: number) {
    super(`message store answered ${status}`);
  }
}

const over = (row: Row, now = Date.now()) => Date.parse(row.ends) <= now;

/** Messages as files on this server's disk: for development, tests, and servers with a lasting disk. */
export class FileStore implements MessageStore {
  private swept = 0;
  constructor(private dir: string) {}
  private file = (id: string) => path.join(this.dir, "messages", `${id}.json`);
  private async read(id: string): Promise<Row | null> {
    try {
      return JSON.parse(await fs.readFile(this.file(id), "utf8")) as Row;
    } catch {
      return null;
    }
  }
  /** Ended messages go, at most once an hour. */
  private async sweep() {
    if (Date.now() - this.swept < 3_600_000) return;
    this.swept = Date.now();
    const names = await fs.readdir(path.join(this.dir, "messages")).catch(() => [] as string[]);
    for (const name of names) {
      const row = await this.read(name.replace(/\.json$/, ""));
      if (row && over(row)) await fs.rm(this.file(row.id), { force: true });
    }
  }
  async put(row: Row) {
    await fs.mkdir(path.join(this.dir, "messages"), { recursive: true });
    await this.sweep();
    try {
      await fs.writeFile(this.file(row.id), JSON.stringify(row), { flag: "wx" });
      return "made" as const;
    } catch (e) {
      if ((e as NodeJS.ErrnoException).code !== "EEXIST") throw e;
      const was = await this.read(row.id);
      return was && same(was.back, row.back) ? ("same" as const) : ("clash" as const);
    }
  }
  async get(id: string) {
    const row = await this.read(id);
    if (!row) return null;
    if (over(row)) {
      await fs.rm(this.file(id), { force: true });
      return null;
    }
    return row.state === "live" ? row : null;
  }
  async remove(id: string, back: string) {
    const row = await this.read(id);
    if (!row || !same(row.back, back)) return false;
    await fs.rm(this.file(id), { force: true });
    return true;
  }
  async size() {
    const names = await fs.readdir(path.join(this.dir, "messages")).catch(() => [] as string[]);
    return names.length;
  }
  async tend(now = Date.now()) {
    let ended = 0;
    let kept = 0;
    for (const name of await fs
      .readdir(path.join(this.dir, "messages"))
      .catch(() => [] as string[])) {
      const row = await this.read(name.replace(/\.json$/, ""));
      if (row && over(row, now)) {
        await fs.rm(this.file(row.id), { force: true });
        ended++;
      } else if (row) kept++;
    }
    const dir = path.join(this.dir, "reports");
    let reports = 0;
    for (const name of await fs.readdir(dir).catch(() => [] as string[])) {
      const one = JSON.parse(await fs.readFile(path.join(dir, name), "utf8")) as Report;
      if (Date.parse(one.ends) <= now) await fs.rm(path.join(dir, name), { force: true });
      else reports++;
    }
    return { kept, ended, reports };
  }
  async report(report: Report, switchOff: boolean) {
    const dir = path.join(this.dir, "reports");
    await fs.mkdir(dir, { recursive: true });
    await fs.writeFile(path.join(dir, `${report.id}-${Date.now()}.json`), JSON.stringify(report));
    const row = await this.read(report.id);
    if (row && switchOff)
      await fs.writeFile(this.file(report.id), JSON.stringify({ ...row, state: "reported" }));
  }
}

/**
 * Supabase (Free plan), through its Data API, from this server only (T3).
 * The key is the project's secret key (sb_secret_…): it bypasses row-level security, so it must never reach
 * a browser. Supabase asks for it in the `apikey` header only; a legacy service_role key is a JWT and is
 * also sent as a bearer token, which is what that kind of key expects.
 */
export class SupabaseStore implements MessageStore {
  constructor(
    private url: string,
    private key: string,
    private call: typeof fetch = fetch,
    private wait = 8000,
  ) {}
  private async ask(table: string, query: string, init: RequestInit = {}) {
    const legacy = this.key.startsWith("eyJ");
    let answer: Response;
    try {
      answer = await this.call(
        `${this.url.trim().replace(/(\/rest\/v1)?\/*$/, "")}/rest/v1/${table}${query}`,
        {
          ...init,
          cache: "no-store",
          signal: AbortSignal.timeout(this.wait),
          headers: {
            apikey: this.key,
            ...(legacy ? { Authorization: `Bearer ${this.key}` } : {}),
            "Content-Type": "application/json",
            ...(init.headers as Record<string, string>),
          },
        },
      );
    } catch {
      throw new StoreError(0); // unreachable, or too slow
    }
    return answer;
  }
  private async rows(table: string, query: string, init: RequestInit = {}) {
    const answer = await this.ask(table, query, init);
    if (!answer.ok) throw new StoreError(answer.status);
    return (await answer.json()) as Row[];
  }
  /** "Content-Range: 0-9/42" or "*\/42" → 42. */
  private async count(table: string, query = "", method = "HEAD") {
    const answer = await this.ask(table, `?select=id${query}`, {
      method,
      headers: { Prefer: method === "HEAD" ? "count=exact" : "count=exact, return=minimal" },
    });
    if (!answer.ok) throw new StoreError(answer.status);
    return Number(answer.headers.get("content-range")?.split("/")[1] ?? 0) || 0;
  }
  private read(id: string) {
    return this.rows("messages", `?id=eq.${id}&select=id,box,back,made,ends,state`).then(
      (rows) => rows[0] ?? null,
    );
  }
  async put(row: Row) {
    const answer = await this.ask("messages", "", {
      method: "POST",
      body: JSON.stringify(row),
      headers: { Prefer: "return=minimal" },
    });
    if (answer.ok) return "made" as const;
    if (answer.status !== 409) throw new StoreError(answer.status);
    const was = await this.read(row.id);
    return was && same(was.back, row.back) ? ("same" as const) : ("clash" as const);
  }
  async get(id: string) {
    // Ended or reported messages are never sent here at all, even before the daily tend deletes them.
    const now = new Date().toISOString();
    const [row] = await this.rows(
      "messages",
      `?id=eq.${id}&state=eq.live&ends=gt.${now}&select=id,box,back,made,ends,state`,
    );
    return row && !over(row) ? row : null;
  }
  async remove(id: string, back: string) {
    const gone = await this.rows("messages", `?id=eq.${id}&back=eq.${back}&select=id`, {
      method: "DELETE",
      headers: { Prefer: "return=representation" },
    });
    return gone.length > 0;
  }
  async report(report: Report, switchOff: boolean) {
    const kept = await this.ask("message_reports", "", {
      method: "POST",
      body: JSON.stringify({
        message_id: report.id,
        reason: report.reason,
        letter: report.letter,
        made: report.made,
        ends: report.ends,
      }),
      headers: { Prefer: "return=minimal" },
    });
    if (!kept.ok) throw new StoreError(kept.status);
    if (!switchOff) return;
    const off = await this.ask("messages", `?id=eq.${report.id}`, {
      method: "PATCH",
      body: JSON.stringify({ state: "reported" }),
      headers: { Prefer: "return=minimal" },
    });
    if (!off.ok) throw new StoreError(off.status);
  }
  size() {
    return this.count("messages");
  }
  async tend(now = Date.now()) {
    const at = new Date(now).toISOString();
    const ended = await this.count("messages", `&ends=lte.${at}`, "DELETE");
    await this.count("message_reports", `&ends=lte.${at}`, "DELETE");
    return { kept: await this.size(), ended, reports: await this.count("message_reports") };
  }
}

let chosen: MessageStore | null | undefined;
/** Which store this server uses. None in production until one is set up: then links are "not open yet". */
export function storeFromEnv(
  env: Record<string, string | undefined> = process.env,
): MessageStore | null {
  if (chosen !== undefined && env === process.env) return chosen;
  const kind = env.MESSAGE_STORE ?? (env.NODE_ENV === "production" ? "" : "file");
  let store: MessageStore | null = null;
  if (kind === "file")
    store = new FileStore(env.MESSAGE_DATA_DIR || path.join(process.cwd(), ".data"));
  else if (kind === "supabase" && env.SUPABASE_URL && env.SUPABASE_SECRET_KEY)
    store = new SupabaseStore(env.SUPABASE_URL, env.SUPABASE_SECRET_KEY);
  if (env === process.env) chosen = store;
  return store;
}
