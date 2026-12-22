# Send a little light: technical architecture

## What exists (inspected 21 December 2026)

| Area              | Finding                                                                                                                                                    |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Framework         | Next.js 16.5.3 (App Router, Turbopack), React 19.3, TypeScript strict, Tailwind 4, zod 4. No Cache Components                                              |
| Routes            | `/` (the scroll journey, one client component plus the canvas painter), `/read`, `robots.ts`, redirect `/story` → `/`                                      |
| Backend           | **None.** No route handlers, no database, no server code. `src/server` is planned but empty. `.env.example` lists Supabase variables that no code reads    |
| Hosting           | **Not chosen and not deployed.** No Vercel project, no domain (U3), no region (U9)                                                                         |
| Persistence       | None                                                                                                                                                       |
| Sharing utilities | None                                                                                                                                                       |
| Forms             | None                                                                                                                                                       |
| Design tokens     | `--night #1c1a38`, `--cream #fffaf0`, `--ink #2b211d`, `--paper #f7efe0`, `--lamp #ffd08a`. Alegreya (self-hosted, latin), focus ring in lamp colour       |
| Reusable systems  | `createWeather` (snow on a canvas), the painted stills in `public/pictures/3/{wide,phone}`, the star crops (`6.3a-star`) and their positions in `map.json` |
| Tests             | Vitest (unit), Playwright (Chromium, WebKit, iPhone 13 WebKit) against a production build on port 3125, axe                                                |

## Options for persistence

| Option                                                       | Works now                                                                                                | Take back and expiry                                                                | Privacy                      | Verdict                                                                                                                                                                 |
| ------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- | ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| A. The whole message inside the link (after `#`), no server  | Yes, anywhere                                                                                            | **No**: a link cannot be taken back, and its expiry can only be checked by the page | Excellent: nothing is stored | Rejected as the main design. It breaks D32 (take back), D4 (deletion) and reporting, and makes links about 1 KB long. It was already rejected once in PRODUCT_DECISIONS |
| B. Supabase Postgres, reached only from our server (C10, T3) | **Needs the owner**: an account, a paid plan (T9) and a region (U9)                                      | Yes                                                                                 | Good with T1 and T2          | **Chosen for production**                                                                                                                                               |
| C. A file store on the server's disk                         | Yes, on a server with a lasting disk (`next start` on a VPS). **Not** on Vercel, whose disk is temporary | Yes                                                                                 | Same as B                    | **Chosen for development, tests and self-hosting**                                                                                                                      |
| D. Vercel KV or Blob                                         | Needs an account                                                                                         | Yes                                                                                 | Same                         | Not better than B, and adds a second vendor                                                                                                                             |

**Decision.** There is one `MessageStore` interface with two implementations:

- `FileStore`: JSON files in `.data/messages/`, which git ignores;
- `SupabaseStore`: PostgREST over `fetch`, so it adds **no new package**.

`MESSAGE_STORE` chooses between them. In production with no store configured, creation answers "not open yet", and the card download still works. This keeps the project safe and honest until the owner connects Supabase.

## Data model

One record per message. Nothing in it is readable without the link.

| Field   | Type                            | Meaning                                                                                                                        |
| ------- | ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `id`    | text, 64 hex chars, primary key | `HKDF-SHA256(token, info="id")`. Cannot be turned back into the token                                                          |
| `box`   | text (base64url)                | AES-256-GCM ciphertext of `{to, from, text, style}` JSON, with its 12-byte IV in front. Key = `HKDF-SHA256(token, info="key")` |
| `back`  | text, 64 hex chars              | SHA-256 of the take-back key                                                                                                   |
| `made`  | timestamptz                     | When it was created                                                                                                            |
| `ends`  | timestamptz                     | 2027-01-31T23:59:59Z (D4)                                                                                                      |
| `state` | text                            | `live` or `reported`                                                                                                           |

Reports are kept in a separate record: the `id`, the reason (up to 300 characters), the time, and the decrypted message. The reporter's act is what allows a keeper to read that one message (D35).

## Tokens and links

- **Token:** 16 random bytes made in the sender's browser (`crypto.getRandomValues`), written as 22 base64url characters.
- **Take-back key:** another 16 random bytes.
- **Recipient link:** `https://SITE/m#<token>`.
- **Take-back link:** `https://SITE/take-back#<id>.<key>`. It carries the id, not the token, so it can never open the message.
- The server accepts only a token of exactly 22 base64url characters, so a short or edited token fails as "not found".

Because the browser chooses the token, a repeated Create (double press, retry after a timeout) sends the same token. The server answers "already exists" with the same result, so there is never a second message. If someone else's message already has that id, which is effectively impossible, the server refuses because the `back` hash differs.

## Routing

| Route                                                  | Kind                                               | Notes                                                                                    |
| ------------------------------------------------------ | -------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| `src/app/send/page.tsx`                                | Server page wrapping the `<Send>` client component | Metadata: `robots: noindex, nofollow`, `referrer: no-referrer`                           |
| `src/app/m/page.tsx`                                   | Server page wrapping `<Letter>`                    | The same, plus a general Open Graph title and image                                      |
| `src/app/yours/page.tsx`, `src/app/take-back/page.tsx` | Server pages wrapping small client components      | noindex                                                                                  |
| `src/app/api/messages/route.ts`                        | `POST`: create                                     |                                                                                          |
| `src/app/api/messages/open/route.ts`                   | `POST` `{token, part: "cover" \| "letter"}`        | `cover` gives `{to, style}`, `letter` gives everything. POST, so robots never trigger it |
| `src/app/api/messages/back/route.ts`                   | `POST` `{id, key}`: take back                      |                                                                                          |
| `src/app/api/messages/report/route.ts`                 | `POST` `{token, reason}`                           |                                                                                          |

All API answers carry `Cache-Control: no-store`, `X-Robots-Tag: noindex`, and `Referrer-Policy: no-referrer`; `next.config.ts` also sends these headers for the four pages.

## Module layout

```
src/messages/
  rules.ts       limits, grapheme counting, web-address check, validation (shared by browser and server)
  styles.ts      the three styles: picture files, names, words
  prompts.ts     the opening lines
  link.ts        browser: make tokens, build links, remember "Yours" in localStorage
  card.ts        browser: draw the 1080×1350 card on a canvas
src/server/messages/
  crypto.ts      HKDF, AES-GCM (node:crypto)
  store.ts       MessageStore interface, FileStore, SupabaseStore, choice by env
  limits.ts      fixed-window rate limits keyed by a salted hash of the network address
  http.ts        shared request checks (same origin, JSON, size) and responses
src/ui/send/     Send (steps), Card (the letter view), Envelope, Share, Yours, TakeBack
```

## Dependencies

No new packages. These are already present: `node:crypto` (HKDF, AES-GCM, SHA-256), `fetch` (Supabase REST), `Intl.Segmenter` (graphemes), `navigator.share` and `navigator.clipboard`, canvas, and `zod` (request schemas).

## What production needs

Updated on 22 December 2026 for a ₦0 budget: see [ZERO_COST_LAUNCH.md](ZERO_COST_LAUNCH.md) and the step-by-step [SUPABASE_SETUP.md](SUPABASE_SETUP.md).

1. **A site address (U3).** Links can't change once sent. `NEXT_PUBLIC_SITE_URL` must be set to it. A free `*.vercel.app` address works.
2. **A Supabase Free project** in London (`eu-west-2`), with [`supabase/migrations/0001_messages.sql`](../../../supabase/migrations/0001_messages.sql) run once. Set `MESSAGE_STORE=supabase`, `SUPABASE_URL` and `SUPABASE_SECRET_KEY` (an `sb_secret_` key) on Vercel. The file store can't be used on Vercel, whose disk doesn't last.
3. **`CRON_SECRET` and `MESSAGE_SALT`**, each 32 random bytes.
4. **Daily deletion (T10)**: Vercel cron calls `/api/messages/tend` (`vercel.json`), with pg_cron as a second way where it can be enabled.
5. **Reports reaching a person (U1, U4).** A report switches off that one message and keeps a copy. Someone should look at `message_reports` every day or two.
6. **robots.txt at launch.** It still blocks the whole site. At launch it should allow `/`, and `/m` must stay out of it (T5).
7. **Function region London (`lhr1`)**, set in `vercel.json`, next to the database.

The `SupabaseStore` code has been tested against a fake `fetch` and against a real Postgres and PostgREST on this computer. **It has not yet run against the hosted Supabase project**, which the owner will create. `npm run test:supabase` is the test for that.
