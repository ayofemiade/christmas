# Send a little light: implementation plan

## Stages

| Stage                  | Work                                                                                                                         | Done when                                                                                                                                                            |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1. Rules               | `src/messages/rules.ts` (limits, graphemes, web addresses, line breaks), `styles.ts`, `prompts.ts`. Unit tests               | Tests pass for limits, emoji, Arabic, URLs and edge lengths                                                                                                          |
| 2. Server              | `src/server/messages/` crypto, stores, limits and http helpers; four route handlers; `supabase/migrations/0001_messages.sql` | Unit tests: encrypt/decrypt round trip, the id can't reveal the token, file store create/read/back/report/expiry, fake-fetch Supabase requests. API answered locally |
| 3. Recipient           | `/m`: envelope, opening, letter, actions, gone page, errors                                                                  | Opens a real message made through the API, in a browser, at phone and desktop sizes                                                                                  |
| 4. Sender              | `/send`: write, look, create, ready; draft keeping; share controls; card download                                            | A full round trip in a browser: write → create → open the link                                                                                                       |
| 5. Yours and take back | `/yours`, `/take-back`                                                                                                       | Take back from each; the link then shows "no longer on"                                                                                                              |
| 6. Story link          | "Send a little light" in the last screen's links                                                                             | The story's tests still pass                                                                                                                                         |
| 7. Checks              | `npm run check`, new e2e tests, axe on every new page, review sizes, reduced motion, no JS, frame pacing                     | Everything passes, with measurements written down                                                                                                                    |

## Components

| Component           | Kind                       | Responsibility                                                                             |
| ------------------- | -------------------------- | ------------------------------------------------------------------------------------------ |
| `Send`              | client                     | Step state (`write`, `look`, `ready`), the draft in `sessionStorage`, create request       |
| `Letter`            | server-safe presentational | The reading sheet: picture band, For, message, From. Used by the preview and the recipient |
| `Envelope`          | client                     | SVG envelope and opening sequence; calls `onOpen`, finishes on a second tap                |
| `Message`           | client                     | `/m`: reads the hash, gets the cover, opens, shows the letter and actions, reports         |
| `Share`             | client                     | Share, WhatsApp, copy, download, take-back link                                            |
| `Yours`, `TakeBack` | client                     | Lists and deletes                                                                          |
| `Backdrop`          | presentational             | The story picture behind, with a `<picture>` element choosing the phone or wide painting   |

## Testing strategy

- **Unit (Vitest):** rules, crypto, both stores (FileStore in a temp directory; SupabaseStore with a fake `fetch`), and the API handlers called directly with `Request` objects (validation, origin, size, limits, not-found sameness).
- **End to end (Playwright, Chromium and WebKit, phone and desktop):**
  1. write, preview, create, then open the link in a fresh context; the message matches and the From name is shown;
  2. reload, open twice, then take back from Yours, then the link shows "no longer on";
  3. invalid and invented links show the same page;
  4. web address and over-length messages are refused with the text kept;
  5. the card downloads as a PNG of 1080 × 1350;
  6. `noindex` on every page; no message text in the HTML of `/m`;
  7. axe on write, look, ready, envelope and letter;
  8. reduced motion opens without animation;
  9. the story's existing tests unchanged.
- **Measured:** first-load JavaScript and bytes for `/send` and `/m`, opening frame pacing on a throttled phone profile, and that the story's first download is unchanged.

The e2e server uses `MESSAGE_STORE=file` with a temporary data directory, set in `playwright.config.ts`.

## Risks

| Risk                                                                 | Mitigation                                                                                                                                                 |
| -------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| No store in production by launch                                     | Creation says "not open yet", and the card still works. The blocker is written down for the owner                                                          |
| Chat apps trimming `#…` from links                                   | Very rare in mainstream apps. Not testable here without real phones. If a link arrives trimmed, `/m` with no token shows guidance to ask for the full link |
| The canvas font isn't ready, so the card is drawn in a fallback face | `document.fonts.load` for the weights used, before drawing                                                                                                 |
| `navigator.share` with files is unsupported                          | Share sends the link only; the card is a separate download                                                                                                 |
| Envelope animation janks on low-end phones                           | Only `transform` and `opacity` are animated. Measured with the CPU slowed 4×                                                                               |
| Story regressions                                                    | Only one link is added to `journey.tsx`. The full suite runs                                                                                               |

## Review gate

An independent review, held before any code was written. Each challenge has an answer.

| Challenge                                | Finding                                                                                                                                   | Resolution                                                                          |
| ---------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| Is it genuinely useful?                  | Yes. It gives the story's last line a real action, and the earlier team ranked messages first (D2)                                        | Keep                                                                                |
| Is it too complicated for senders?       | Three steps, three optional fields and one choice. Prompts are hidden behind one control                                                  | Keep. No other personalisation (fonts, stickers or colours) was rejected as clutter |
| Are we building things users don't need? | Yours and take back are unglamorous, but D32 promises deletion without accounts                                                           | Keep, as small plain pages                                                          |
| Does it belong to the story?             | It reuses the story's pictures, ink, paper, type and snow. The only new drawing is the envelope, in the same ink                          | Keep                                                                                |
| Is the architecture too complicated?     | Two stores is extra code. Without the file store, nothing could be tested or demonstrated before the owner connects Supabase              | Keep both, behind one small interface                                               |
| Is it honest when no store is connected? | Showing a Create button that can't work would be a "broken approximation"                                                                 | Creation says "not open yet"; the card still works                                  |
| Privacy weaknesses?                      | The client chooses the token, so a careless client could choose a weak one. That harms only its own message, and our client uses a CSPRNG | Accepted                                                                            |
| Privacy weaknesses?                      | Reports with nobody to read them                                                                                                          | Reports switch the message off until keepers exist                                  |
| Ordinary phones?                         | The envelope is SVG and CSS. Snow is the story's, at half density. The pictures are the phone paintings already made for that size        | Measure before claiming                                                             |
| Is there a simpler way?                  | Message-in-the-link is simpler but breaks take back and deletion, which were promised                                                     | Rejected (see [architecture](TECHNICAL_ARCHITECTURE.md#options-for-persistence))    |
| Contradictions with earlier decisions    | D35 (reports) and the `/m/[token]` path                                                                                                   | Both changes are documented with reasons                                            |

**Unresolved critical blockers for implementation: none.** The blockers for **launch** (store account, site address, report contact, keepers) belong to the owner and are listed in [TECHNICAL_ARCHITECTURE.md](TECHNICAL_ARCHITECTURE.md#what-production-needs).

**Gate: passed on 21 December 2026.** Implementation may begin.

## Completion criteria

All acceptance criteria in [PRODUCT_SPEC.md](PRODUCT_SPEC.md#acceptance-criteria) pass and are checked in a real browser, `npm run check` passes, measurements are recorded in [the handover](#handover), and every owner blocker is listed.

## Handover

Written on 21 December 2026, at the end of implementation.

### What works, checked

- Write, preview, choose a style, create a link, share it, open it somewhere else, read it, answer it, take it back. Checked in Chromium and WebKit, on desktop and on a phone profile, against the file store.
- Invented, cut short and empty links show the same "no longer on" page.
- Pages without scripts say why, and `/m` hides the envelope.
- `noindex` and `no-referrer` are set on every message page, as a header and as meta. The message text is not in the HTML of `/m`.
- The card downloads as a 1080 × 1350 PNG.

### Tests

- Unit (Vitest): 29 pass. That is the story's 15 plus 14 new ones for the rules, crypto, both stores and the handlers.
- End to end: 30 new tests in `tests/e2e/light.spec.ts` (10 tests × 3 browsers).
- `npm run check`: format, lint, types, unit tests and build pass. Its first full e2e run passed 86 of 90; the 4 failures were WebKit timeouts while three browsers ran at once, two of them in story tests this work did not touch. They passed when run alone, and a second full run passed **90 of 90**.

### Measured on a production build, 21 December 2026

Taken with emulated devices in Chromium, not a real phone.

| What                                         | Result                                                                                                           |
| -------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `/send` at 390 × 844                         | Script 166 KB, styles 7 KB, fonts 43 KB, pictures 22 KB (compressed)                                             |
| `/m` at 390 × 844                            | Script 165 KB, the same styles and fonts, pictures 22 KB. Envelope shown 112 to 163 ms after load (local server) |
| The story's first download                   | None of the new code is in the chunks `/` loads (checked by content). Its script is 170 KB                       |
| Envelope opening, normal CPU                 | 195 frames: median 16.7 ms, p95 16.7 ms, worst 16.8 ms                                                           |
| Envelope opening, CPU slowed 4×              | 176 frames: median 16.7 ms, p95 33.4 ms, worst 100 ms, 4 frames over 50 ms                                       |
| Review sizes, 1265 × 598 @1.5 to 3440 × 1440 | Full round trip at all ten. No page errors, no sideways scrolling                                                |

Two fixes came from these measurements:

- **Date formatting.** The browser's own date formatting loaded its language data in the middle of the opening (about 160 ms at 4×). Dates are now written out by hand (`longDate`).
- **The card.** Drawing it waits for a quiet moment after the letter appears. The letter's painting is decoded while the envelope opens.

Before these fixes, the worst frame at 4× was 217 ms, with 8 frames over 50 ms.

### Not done, or not possible here

- Never run on a real phone. iOS share sheets and WhatsApp hand-off are untested.
- `SupabaseStore` has unit tests with a fake `fetch` only. It has never run against a real project (no account).
- No Content Security Policy yet; this is listed in [security](SECURITY_AND_PRIVACY.md).
- The rate limits are kept in memory, so on serverless they are approximate.
- All wording written for this feature is a draft, pending the owner.

### 22 December 2026: ready for a Supabase Free project

What changed is explained in [ZERO_COST_LAUNCH.md](ZERO_COST_LAUNCH.md); the owner's steps are in [SUPABASE_SETUP.md](SUPABASE_SETUP.md).

**Tested against a real Postgres and PostgREST on this computer.** This used Supabase's own database image (`supabase/postgres:17.12.0.012`), with the same roles as a hosted project and `postgres` not a superuser, plus `postgrest/postgrest:v16.8`. A small stand-in for Supabase's gateway turned `sb_secret_…` and `sb_publishable_…` keys in the `apikey` header into the `service_role` and `anon` roles. Results:

- **The migration** ran as `postgres` twice without errors. pg_cron enabled and scheduled `messages-end` at `5 0 * * *`. `anon` and `authenticated` had no privileges on either table, and RLS was on for both. An anonymous PostgREST read was refused with `42501 permission denied`.
- **`npm run test:supabase`**: 6 of 6 passed. Covered: keep, read, repeat, clash, take back with the wrong and right key, report switching off only that message, an ended message hidden and then deleted by the tend, the database refusing a date after the season, and the public key reading and writing nothing. The test removed everything it made, reports included (0 rows after).
- **The site on that database** (production build, `MESSAGE_STORE=supabase`): the full write → link → envelope → letter round trip at 390 × 844 and 1440 × 900 in Chromium, and 390 × 844 in WebKit. Each row held only an id, a locked box of 298 characters, the take-back hash and the dates.
- **The tend route**: `401` without the secret. With it: `{"kept":3,"ended":0,"reports":0,"room":50000}`, and one log line of counts.
- **The database unreachable**: open and create answered `502 {"error":"store"}` in 16 ms, logging `messages: open: store answered 0`, with no token or words.

The containers and images were removed afterwards, and Docker Desktop was closed.

**The usual checks, 22 December:**

- Format, lint, types and the production build pass.
- Unit tests: 35 of 35 pass (the story's 15 and 20 for messages). The new ones cover the apikey header, a store failure answering 502 with a status-only log line, the tend's secret and deletions, and the 50,000 ceiling.
- Browser tests: **90 of 90 passed** on the final full run.
- An earlier full run had one WebKit timeout. A rerun then found a real test flaw: reloading with typed words raises the page's "leave this page?" warning, which the test now accepts. The tests with two browsers now have 60 seconds.

**Not tested, because it needs the owner's hosted project:** Supabase's real gateway and keys, the London region, pausing and restoring, and Vercel's cron and region. `npm run test:supabase` with the real values in `.env.local` is the test for the first of these; the rest are in [the guide's production check](SUPABASE_SETUP.md#9-check-production).
