# Send a little light at ₦0: architecture, limits and security review

Written on 22 December 2026. The budget is ₦0: free plans only, no trials, no credits, no card on file.
The setup steps are in [SUPABASE_SETUP.md](SUPABASE_SETUP.md).

## Audit: what existed, and what was wrong for a real free project

| Finding                                                                                                                                                   | Effect                                                                                               | Fixed                                                                                            |
| --------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| The adapter sent the secret key as `Authorization: Bearer`. Supabase says new `sb_secret_` keys go in the `apikey` header only, because they are not JWTs | Could have failed against the real gateway                                                           | Bearer is sent only for a legacy JWT key                                                         |
| The migration relied on RLS alone. Supabase grants `anon` and `authenticated` every privilege on new public tables by default                             | RLS still blocked them, but one mistaken policy would have opened the table                          | Privileges revoked from the public roles. `service_role` is granted exactly what the server uses |
| Reports used an identity sequence that was not granted                                                                                                    | Inserting a report could fail if Supabase's default grants change (announced)                        | Report ids are now `uuid` defaults                                                               |
| `pg_cron` was required, and its job ran at 03:00 UTC                                                                                                      | The migration would fail if pg_cron can't be enabled. Ended messages lived three hours into February | pg_cron is optional and runs at 00:05. The site's own daily tend deletes ended messages          |
| Reads filtered ended or reported messages after fetching them                                                                                             | Correct, but an ended message still left the database                                                | The query asks only for live, unended rows                                                       |
| A store failure escaped as an unhandled 500                                                                                                               | The visitor saw a generic error; the log line could include a URL                                    | `502 {"error":"store"}`, with a status-only log line                                             |
| No timeout on database calls                                                                                                                              | A slow database could hold a function for minutes                                                    | 8-second timeout                                                                                 |
| No ceiling on the number of messages                                                                                                                      | A flood could fill the free 500 MB and stop the whole database                                       | Creation stops at 50,000 messages, "no room for more this season"                                |
| Vercel runs functions in Washington by default                                                                                                            | Every message read would cross the Atlantic twice                                                    | `vercel.json` sets London (`lhr1`)                                                               |
| Nothing kept a free project awake                                                                                                                         | Free projects pause after a week without use, so links stop opening                                  | The daily tend uses the database                                                                 |
| Report copy said "for everyone"                                                                                                                           | Read as switching the whole feature off                                                              | Says "this one message, for anyone with its link"                                                |

**A correction to the handover:** a report has only ever switched off **the one reported message**. Nothing a visitor does can turn the feature off for others.

## Cost inventory

| Service / resource     | Current implementation                                                             | Free alternative                                                                          | Cost                                           | Required action                                                                                |
| ---------------------- | ---------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------- | ---------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| Hosting, pages and API | Next.js on **Vercel Hobby** (planned; no deployment exists yet)                    | This is the free option                                                                   | ₦0                                             | Owner creates the Vercel project ([guide §8](SUPABASE_SETUP.md#8-put-them-on-vercel))          |
| Database               | **Supabase Free**, Postgres, 500 MB                                                | This is the free option                                                                   | ₦0                                             | Owner creates the project ([guide §1](SUPABASE_SETUP.md#1-create-the-account-and-the-project)) |
| Object storage         | None. Messages are text in Postgres                                                | Not needed                                                                                | ₦0                                             | None                                                                                           |
| Image delivery         | Static files from `public/`, served by Vercel's CDN. No image optimisation service | Not needed                                                                                | ₦0 within 100 GB a month (see the risks below) | Watch Vercel usage                                                                             |
| The card               | Drawn on the visitor's device (canvas)                                             | Not needed                                                                                | ₦0                                             | None                                                                                           |
| Email                  | None. Sharing is WhatsApp, the device's share menu, copying, and the card          | Not needed in version 1                                                                   | ₦0                                             | None                                                                                           |
| Analytics              | None (D33)                                                                         | Counts from the daily tend, and one SQL query for messages per day. No content, no people | ₦0                                             | None                                                                                           |
| Monitoring             | Vercel runtime logs (1 hour on Hobby), Supabase dashboard and logs (1 day)         | Status-only log lines; the tend's counts                                                  | ₦0                                             | Look every day or two                                                                          |
| Scheduled deletion     | Vercel cron (Hobby: daily) plus optional pg_cron                                   | This is the free option                                                                   | ₦0                                             | None after setup                                                                               |
| Rate limiting          | In the server's memory, plus an optional Vercel WAF rule (Hobby: one rule)         | This is the free option                                                                   | ₦0                                             | Optionally add the one rule                                                                    |
| Fonts, scripts         | Self-hosted. No third-party script or font on any page                             | Not needed                                                                                | ₦0                                             | None                                                                                           |
| Domain                 | Not bought. `*.vercel.app` is free                                                 | A paid domain is the only optional cost                                                   | ₦0 on `vercel.app`                             | Owner decides (U3)                                                                             |
| New npm dependencies   | None                                                                               | –                                                                                         | ₦0                                             | None                                                                                           |

## The architecture

```
phone or computer ──► Vercel edge (nearest) ──► Vercel function in London (lhr1) ──► Supabase Postgres, London (eu-west-2)
   │  the token stays after # in the address; it is sent only inside POST bodies, over HTTPS
   └─ the card is drawn here, never uploaded
```

- **Four API routes and one cron route**, all on Vercel Hobby. Bodies are under 8 KB, answers take milliseconds: far inside Hobby's 4.5 MB body limit and 300-second duration.
- **Supabase is reached only from the server**, with the secret key in the `apikey` header. The browser never sees a Supabase address or key.
- **The file store stays** for development and the browser tests (`MESSAGE_STORE=file`). Production uses `MESSAGE_STORE=supabase`. With neither, production says "Private links aren't open yet" and the card still works. Vercel's disk doesn't last, so the file store must never be used there.

## Region

**Choose West Europe (London), `eu-west-2`.** Supabase has no African region ([regions](https://supabase.com/docs/guides/platform/regions)).

TCP connect time from this computer (in Nigeria) to AWS in each region, on 22 December 2026, 12 samples each:

| Region                    | Median     | Fastest |
| ------------------------- | ---------- | ------- |
| **London, eu-west-2**     | **160 ms** | 130 ms  |
| Paris, eu-west-3          | 168 ms     | 146 ms  |
| Frankfurt, eu-central-1   | 204 ms     | 149 ms  |
| Ireland, eu-west-1        | 212 ms     | 145 ms  |
| North Virginia, us-east-1 | 232 ms     | 211 ms  |

- London was the quickest here. This is one connection, measured from one place on one day: a guide, not proof for every visitor.
- Vercel has a London function region (`lhr1`), so the function and the database sit together. Each message read then costs about a millisecond inside London, not an ocean crossing.
- Where the data sits is also a legal question for the data controller (U5). If they prefer the EU to the UK, **Ireland (`eu-west-1`) with Vercel `dub1`** is the alternative, about 50 ms slower from here.
- **A region can't be changed after the project is created.** Moving means a new project and copying the data.

## Supabase Free: what it allows, and what that means for this season

From [supabase.com/pricing](https://supabase.com/pricing) and the [docs](https://supabase.com/docs), read on 22 December 2026:

| Limit           | Free plan                                             | This feature                                                                                                                                       |
| --------------- | ----------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| Database size   | 500 MB                                                | A message is 1–6 KB. The site stops at 50,000 messages, about 300 MB at the very largest                                                           |
| Egress          | 5 GB a month                                          | About 3 KB per opened message: over a million opens                                                                                                |
| API requests    | Unlimited                                             | –                                                                                                                                                  |
| Active projects | 2                                                     | This uses one                                                                                                                                      |
| Pausing         | "Free projects are paused after 1 week of inactivity" | The daily tend uses the database. Supabase doesn't define "activity", so a pause is still possible; restoring is one free click and keeps the data |
| Backups         | "Not included"                                        | Messages are meant to vanish. Nothing is backed up, which also means a deleted message is really gone                                              |
| Logs            | 1 day                                                 | Enough to see errors                                                                                                                               |
| Region          | Fixed at creation                                     | London                                                                                                                                             |

**What happens past a Free limit is not stated on the pages read.** No card is ever entered, so no charge is possible. The likely result is a limit or a pause. The 50,000 cap keeps the database well away from 500 MB.

## Vercel Hobby: what it allows

From [vercel.com/docs](https://vercel.com/docs/plans/hobby), read on 22 December 2026:

| Limit                | Hobby                                                    | This feature                                                        |
| -------------------- | -------------------------------------------------------- | ------------------------------------------------------------------- |
| Function invocations | 1,000,000 a month                                        | 2–3 per message sent or opened                                      |
| Active CPU           | 4 hours a month                                          | A message call uses milliseconds                                    |
| Fast Data Transfer   | 100 GB a month                                           | **The story's pictures are the risk, not messages** (below)         |
| Function duration    | 300 s                                                    | Calls finish in well under a second; database calls time out at 8 s |
| Request body         | 4.5 MB                                                   | Ours are under 8 KB                                                 |
| Function regions     | One                                                      | London                                                              |
| Cron jobs            | Daily only, "within the scheduled UTC hour", best effort | The tend runs 00:05–00:59 UTC                                       |
| WAF rate limiting    | One rule                                                 | Optional, [guide §8](SUPABASE_SETUP.md#8-put-them-on-vercel)        |
| Runtime logs         | 1 hour                                                   | Short. Errors must be looked at the same day                        |

"Vercel can pause a Hobby team that exceeds its included usage limits", and it doesn't resume on its own. **No card means no charge**, but a pause would take the whole site down, story included.

## Risks that could interrupt the season

1. **Picture bandwidth on Vercel.** The story's first screen downloads 3.53 MB, and the whole journey 41.9 MB (measured, [TECHNICAL_DECISIONS](../../../TECHNICAL_DECISIONS.md)). 100 GB is about 28,000 first visits, or 2,400 complete journeys, a month. Pictures are cached for a year, so returning visitors cost little.
   - **Watch:** Vercel → Usage, weekly.
   - **If it nears 70 GB:** move `public/pictures` to a free static host. Cloudflare Pages is the likely candidate: it allows 20,000 files of up to 25 MiB, and `_headers` can keep the year-long caching. **I could not confirm Cloudflare's bandwidth terms from its docs today**, so check before relying on it.
   - Messages themselves use almost none of this.
2. **A paused Supabase project.** Links would show "We couldn't reach it" (never "gone") until restored. Look at the project page during the season.
3. **A missed cron run.** Vercel says delivery is best effort. Reads refuse ended messages regardless, and the 1 February manual check catches anything left.
4. **Legacy keys retiring in early 2027.** Use an `sb_secret_` key, never `service_role`.
5. **Shared mobile addresses.** Nigerian mobile networks often put many phones behind one public address. The site allows 60 new links an hour per address, so a very busy area could see "That's a lot of light in one hour". Their words are kept, and it clears within the hour. Raise the limit in `handlers.ts` if this is reported.

## The end of the season, with no paid scheduler

| Layer                     | When                          | How                                                                                                         |
| ------------------------- | ----------------------------- | ----------------------------------------------------------------------------------------------------------- |
| No new messages           | After 2027-01-14 23:59:59 UTC | The create route answers 410; the page says sending has closed                                              |
| No message shown          | From 2027-01-31 23:59:59 UTC  | Every read asks only for rows with `ends` in the future                                                     |
| Nothing can be kept later | Always                        | The database refuses any `ends` after 2027-02-01 00:00 UTC (a check constraint)                             |
| Deleted                   | 1 February, 00:05–00:59 UTC   | Vercel cron → `/api/messages/tend`                                                                          |
| Deleted (second way)      | 1 February, 00:05 UTC         | pg_cron, if it can be enabled                                                                               |
| Checked by a person       | 1 February                    | [Guide: after the season](SUPABASE_SETUP.md#after-the-season): count is 0, then pause or delete the project |

Messages become unreadable at the end of 31 January exactly. They are deleted from the database within the following hour.

## Security review

Reviewed on 22 December 2026, separately from the build.

| Question                             | Finding                                                                                                                                                                                                                                                                                                          |
| ------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Token entropy                        | 16 bytes from `crypto.getRandomValues`: 128 bits. Guessing one is not feasible; failed guesses are also limited per address                                                                                                                                                                                      |
| Key derivation                       | HKDF-SHA256 with distinct `info` labels for the id and the key. A fixed salt is fine because the token is already uniformly random                                                                                                                                                                               |
| Encryption                           | AES-256-GCM, a fresh 96-bit IV each time, authenticated. A wrong or altered box fails to open and is treated as "not found"                                                                                                                                                                                      |
| Take-back key                        | Kept as SHA-256 and compared in constant time. Its pre-image is never stored                                                                                                                                                                                                                                     |
| Can the id be enumerated?            | The id is 256 bits derived from the token. Invented, malformed, ended, reported and taken-back links get the identical answer                                                                                                                                                                                    |
| Does the fragment leave the browser? | Browsers never send `#…`. `Referrer-Policy: no-referrer` on every page and answer. No third-party scripts or fonts. Leaving `/m` through a link drops the fragment                                                                                                                                               |
| Where the token does travel          | Inside POST bodies to our own API, over HTTPS. **The server sees the token at those moments**, so "we can't read messages" means _what is stored can't be read without the link_. A dishonest operator changing the code could log tokens; nothing technical prevents that, and the privacy page should say so   |
| Logs                                 | Our code logs only `messages: <action>: store answered <status>` and the tend's counts. Vercel's runtime logs show paths and search params, and our requests have none. Supabase's API logs see the message id and the take-back hash in query strings: neither opens a message nor deletes one through the site |
| Secrets                              | `SUPABASE_SECRET_KEY`, `CRON_SECRET` and `MESSAGE_SALT` are read only on the server. None has `NEXT_PUBLIC_`. `.env.local` is ignored by Git. Supabase also refuses secret keys from browsers                                                                                                                    |
| Database access                      | The public key's roles have no privileges on either table, and RLS is on with no policies. Only the secret key (service_role) gets through                                                                                                                                                                       |
| Replay and abuse                     | Create is idempotent (the same token gives the same message, never a second one). Take back needs the key. Origin checking, JSON-only bodies, 8 KB maximum, a honeypot, rate limits, and the 50,000 ceiling                                                                                                      |
| Content                              | Rendered as text by React; `dir="auto"`. Web addresses, control characters and bidi overrides are refused. The card uses canvas `fillText`, never HTML                                                                                                                                                           |
| The cron route                       | Answers only to `Bearer <CRON_SECRET>`, compared in constant time; refuses everything if the secret is missing or short. It can only delete what has already ended                                                                                                                                               |

**`MESSAGE_SALT`** only scrambles network addresses for the rate limits; it protects no message. Without it, each server copy makes its own, which still works.

- Generate it with `node -e "console.log(require('crypto').randomBytes(32).toString('base64url'))"`.
- Store it only in `.env.local` and in Vercel as a Sensitive variable.
- Never commit it. Changing it only resets the hour's counts.

**Still open:**

- There is no Content Security Policy (as before).
- In-memory limits are approximate across Vercel's instances. The optional WAF rule makes them firm per IP.

## Reports, reconsidered

The worry was that one malicious report could disable the feature for everyone. **It can't, and never could:** a report switches off only the reported message.

Who can report: only someone holding that message's link, which in practice means the recipient. The choices:

| Option                                                            | For                                                           | Against                                                                                                              |
| ----------------------------------------------------------------- | ------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| **Switch off just that message, keep a copy for review** (chosen) | A hurtful message stops at once, even when nobody is watching | A recipient (or whoever they forwarded the link to) can switch off a message sent to them. That is their own message |
| Flag it and leave it live (D35)                                   | Nothing is switched off unfairly                              | A harmful message stays readable until someone reviews it, and nobody is assigned to review yet (U1)                 |
| A moderation dashboard                                            | –                                                             | More code and a login to protect, for a few reports a season                                                         |

**The decision:**

- Keep the per-message switch-off.
- Store the minimum: the message, the reason and the date. Nothing about the reporter.
- Review by hand in Supabase's Table Editor, with the three SQL lines in the [guide](SUPABASE_SETUP.md#during-the-season): put it back, delete it, or clear the report.
- No dashboard.
- `REPORT_SWITCHES_OFF=false` still returns to D35 once someone reviews daily.

## Zero-cost review

| Question                                      | Answer                                                                                                                                                                               |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Are we paying for anything?                   | No. Supabase Free and Vercel Hobby, no card, no domain bought                                                                                                                        |
| Any subscription, trial or credit?            | No. Both plans are free without an end date stated                                                                                                                                   |
| Unexpected usage charges?                     | None possible without a card. The risk is a pause, not a bill                                                                                                                        |
| A free limit that could interrupt the season? | Vercel bandwidth from the story's pictures (watch it), and Supabase pausing (the daily tend prevents it; restore is free)                                                            |
| Still secure?                                 | Yes. Stronger than before: explicit grants, apikey header, timeouts, a database date ceiling                                                                                         |
| Created and read reliably?                    | Yes locally, and against a real local Postgres and PostgREST ([handover](IMPLEMENTATION_PLAN.md#handover)). **Not yet against the hosted Supabase project**, which doesn't exist yet |
| Expiry and deletion enforced?                 | Yes, in five layers, none of them paid                                                                                                                                               |
| Run without paid infrastructure?              | Yes                                                                                                                                                                                  |
| Unnecessary complexity?                       | One small route (the tend) and one `vercel.json`. No new dependency, no dashboard, no new service                                                                                    |
