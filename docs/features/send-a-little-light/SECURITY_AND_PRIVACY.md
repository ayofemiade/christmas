# Send a little light: security and privacy

The full data rules are in [PRIVACY_AND_DATA_FLOWS.md](../../../PRIVACY_AND_DATA_FLOWS.md). This document covers what the build actually does.

## The access model, in plain words

A private link is not a password-protected account. **Anyone who has the link can open the message.** That includes anyone it is forwarded to, and anyone who sees it in a group chat. The sender is told this, in those words, next to the Create button. Nothing on the site says "only they can read it".

What the link does protect:

- Nobody can **find** a message without its link. There is no list, no search, no counting through numbers.
- The site's own **storage cannot read** a message without its link (T2). Someone who has only the database sees locked boxes and random-looking ids.
- **Reading never deletes.** Robots and repeated opens change nothing.
- **Deleting needs a different key** from reading. A recipient cannot take a message back.

## Threats and answers

| Threat                                                                          | Answer                                                                                                                                                                                          |
| ------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Guessing links                                                                  | 128-bit random tokens: about 3 × 10³⁸ possibilities. Failed opens are limited to 60 an hour per network address, so guessing is useless                                                         |
| Counting through ids (enumeration)                                              | Ids are hashes, never sequential. The API answers "not found" the same way for wrong, ended, taken-back and reported messages (D21), and in roughly the same time                               |
| The token leaking through logs, analytics or `Referer`                          | The token sits after `#`, which browsers never send. It reaches the server only inside a POST body, which is never logged. Pages send `Referrer-Policy: no-referrer` and link to no other sites |
| Chat robots reading messages                                                    | The page contains no message. The message is fetched only after a tap, with POST                                                                                                                |
| A database leak                                                                 | It exposes encrypted boxes, take-back hashes and dates. To names are encrypted too                                                                                                              |
| Someone else deleting a message                                                 | Take back needs the 128-bit take-back key. Only its SHA-256 is stored                                                                                                                           |
| Script injection (XSS)                                                          | Message text is only ever rendered as React text or canvas text, never as HTML. No `dangerouslySetInnerHTML`. `dir="auto"` and `white-space: pre-wrap` handle layout                            |
| Odd characters (control characters, invisible tricks, huge combining sequences) | Control characters other than line breaks are refused. Limits count graphemes **and** bytes (4 KB at most)                                                                                      |
| Scams through links                                                             | Web addresses are refused (D19), with words like `www.`, `http`, and `name.tld/` patterns                                                                                                       |
| Spam and automated creation                                                     | 60 creates an hour per network address. A hidden "leave this empty" field. Requests must come from our own origin (`Origin` check). Bodies over 8 KB are refused                                |
| Cross-site request forgery                                                      | Only JSON bodies are accepted, plus the `Origin` check, so plain HTML forms on other sites can't post                                                                                           |
| Search indexing                                                                 | `noindex, nofollow` meta tag and `X-Robots-Tag` header on `/m`, `/send`, `/yours`, `/take-back` and the API. Not listed in any sitemap                                                          |

## Data protection

- **Collected:** the message, the optional To and From names, the style, and the creation and end dates.
- **Not collected:** email, phone, account, location, recipient identity, IP addresses. Network addresses are used only in memory, as `HMAC(salt, address)`, inside limit counters that are forgotten after one hour.
- **On the sender's device:**
  - The draft, in `sessionStorage`, for that tab only.
  - "Yours" in `localStorage`: the token, take-back key, To name and date, never the text. Removing an entry from the list removes it from the device only.

## Validation

The same rules in [`src/messages/rules.ts`](../../../src/messages/rules.ts) run in the browser (for help) and on the server (for real):

| Field         | Rule                                                                                                         |
| ------------- | ------------------------------------------------------------------------------------------------------------ |
| Message       | Required. 1 to 600 graphemes after trimming. At most 12 line breaks. No web addresses. No control characters |
| To, From      | Optional. Up to 40 graphemes. One line. No web addresses                                                     |
| Style         | One of `calm`, `joyful`, `tender`                                                                            |
| Token         | Exactly 22 base64url characters                                                                              |
| Take-back key | Exactly 22 base64url characters                                                                              |
| Body          | JSON, at most 8 KB                                                                                           |

Request bodies are parsed with zod. Unknown fields are ignored and never stored.

## Abuse prevention

| Action        | Limit per network address |
| ------------- | ------------------------- |
| Create        | 60 an hour                |
| Open (failed) | 60 an hour                |
| Take back     | 30 an hour                |
| Report        | 30 an hour                |

**Limitation:** the counters live in the server's memory, so each serverless instance keeps its own. On a single server this is exact; on Vercel it is approximate. The one free Vercel WAF rate-limiting rule (Hobby) makes a firm per-IP limit without any new service. The earlier per-browser limits in the privacy document are not enforced, because a browser can't be identified without tracking.

## Reports

**Changed from D35** ("still live while reported"). That rule assumed someone reviews reports every day (U1), and no one does yet. So a report:

1. switches off **that one message**, for anyone with its link, so it then shows "This light is no longer on". Nothing else on the site changes;
2. stores the message text, the reason and the date in `message_reports`, which is the only place a person could read it. Nothing about the reporter is kept;
3. tells the reporter exactly that.

Only someone with the link can report, so this can't be used against strangers. The owner reviews reports by hand in Supabase, and can put a message back, delete it, or clear the report ([guide](SUPABASE_SETUP.md#during-the-season)). When someone reviews daily, switch back to D35 with `REPORT_SWITCHES_OFF=false`. The reasoning is in [ZERO_COST_LAUNCH.md](ZERO_COST_LAUNCH.md#reports-reconsidered).

## Retention and deletion

| What           | Deleted                                                                                                               |
| -------------- | --------------------------------------------------------------------------------------------------------------------- |
| A message      | When taken back (immediately), when reported (switched off; deleted with everything else), or at 2027-01-31T23:59:59Z |
| Reports        | 2027-01-31T23:59:59Z                                                                                                  |
| Drafts         | When the tab closes                                                                                                   |
| Yours          | When the visitor removes them, or clears the browser                                                                  |
| Limit counters | After one hour, from memory                                                                                           |

The store refuses any message past its `ends`, even before the deletion job runs, and the database refuses any `ends` after 1 February 2027. Supabase Free has no backups, so a deleted row is gone. Deletion runs daily through Vercel cron, with pg_cron as a second way ([details](ZERO_COST_LAUNCH.md#the-end-of-the-season-with-no-paid-scheduler)).

## Known limitations

- The link is the key. A forwarded link is a forwarded message.
- Reports are stored, but no one is assigned to read them (U1), and there is no public contact address yet (U4).
- In-memory rate limits are only approximate on serverless hosting. One free Vercel WAF rule can make them firm per IP.
- The Supabase path has run against a real local Postgres and PostgREST, but not yet against the hosted project.
- No Content-Security-Policy header yet, because Next's inline scripts need a nonce setup. The pages load nothing from other sites, which limits the risk.
