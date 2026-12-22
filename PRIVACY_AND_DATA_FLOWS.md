# Privacy and data flows

What the product collects, where it goes, who can see it and when it disappears. Nothing here is built. Decision numbers refer to [PRODUCT_DECISIONS.md](PRODUCT_DECISIONS.md).

This is a product specification, not legal advice. See [legal questions](#legal-questions).

## Promises to visitors

Each must be true in the finished product before it appears on screen.

1. You never need an account.
2. What you write stays on your device until you press the button that sends it.
3. A private message can be read by anyone who has its link, so share it with care.
4. Private messages never appear on the Wall.
5. Nothing appears on the Wall until a person has read and approved it.
6. You can take back what you made.
7. Everything visitors write is deleted at the end of 31 January 2027.
8. There is no advertising and no tracking between websites.

**Do not promise** "only they can read it", "completely secure" or "we can never see it". The first two are untrue. The third depends on T2, and reported messages are read in any case.

## Two separate paths

Private and public content share no screen, draft, table or code path that could move text between them (D23).

```mermaid
flowchart LR
  subgraph Private
    A[Writes to a person] --> B[Draft on this device]
    B --> C{Create private link}
    C --> D[(Private messages)]
    D --> E[Anyone with the link]
    B --> F[Card image made on device]
  end
  subgraph Public
    G[Writes for the Wall] --> H[Draft on this device]
    H --> I{Send for review}
    I --> J[(Review queue)]
    J --> K{A keeper decides}
    K -->|Approve| L[(Approved lights)]
    L --> M[Everyone]
    K -->|Decline| N[Deleted after 7 days]
  end
```

There is deliberately no arrow between the two.

## What is stored

| Data                                                  | Where                             | Who can see it                                   | Kept until                        |
| ----------------------------------------------------- | --------------------------------- | ------------------------------------------------ | --------------------------------- |
| Draft of either kind                                  | Visitor's browser tab             | Visitor                                          | Tab closes, or it is sent         |
| Story place, sound and motion choices                 | Visitor's browser                 | Visitor                                          | 30 days, or the visitor clears it |
| Keys for taking things back                           | Visitor's browser                 | Visitor                                          | 31 January 2027                   |
| Private message, To, From, card style                 | Private store                     | Anyone with the link. A keeper, only if reported | Taken back, or 31 January 2027    |
| Message link token                                    | Stored only as a hash             | Nobody can turn it back into a link              | Same as the message               |
| Wall text, optional display name, theme               | Review queue, then approved store | Keepers, then everyone                           | Taken back, or 31 January 2027    |
| Declined Wall text                                    | Review queue                      | Keepers                                          | 7 days after the decision         |
| Report: reason and which item                         | Reports store                     | Keepers                                          | 31 January 2027                   |
| Keeper decisions, without the text                    | Review log                        | Keepers                                          | 31 January 2027                   |
| Abuse limit counters from a scrambled network address | Short-term store                  | Nobody reads it                                  | 24 hours                          |
| Keeper email and sign-in                              | Sign-in service                   | Administrator                                    | Until they stop being a keeper    |

**Never collected:** visitors' email addresses, phone numbers, birthdays, location, contacts, or the identity of who a link was sent to.

**Backups:** deleted content may survive in database backups for a short time, about 7 days on the Supabase plan recommended in T9. The privacy page must say so.

**Legal exception:** if something appears to be a serious crime, the law may require it to be kept or reported. The owner needs advice on this (U7).

## Private message: creation to deletion

```mermaid
sequenceDiagram
  participant S as Sender
  participant App as Our server
  participant DB as Private store
  participant Bot as Chat app robot
  participant R as Recipient
  S->>App: Create private link
  App->>App: Check limits and content rules
  App->>DB: Save protected message and token hash
  App-->>S: Private link and take-back key
  S->>Bot: Pastes link into a chat
  Bot->>App: Fetches the page
  App-->>Bot: Generic preview, no name or message
  R->>App: Opens the link
  App-->>R: Envelope only
  R->>App: Taps to open
  App->>DB: Find by token hash
  App-->>R: The message
```

### Message states

| State      | Meaning                                                                 | Next                                        |
| ---------- | ----------------------------------------------------------------------- | ------------------------------------------- |
| Draft      | On the sender's device only                                             | Creating, or abandoned                      |
| Creating   | Being saved                                                             | Live, or back to draft with the text intact |
| Live       | The link works, as often as needed                                      | Taken back, removed, or ended               |
| Reported   | Still live. Hidden on the reporter's device, and one keeper can read it | Live or removed                             |
| Taken back | Deleted by the sender                                                   | Final                                       |
| Removed    | Deleted by a keeper                                                     | Final                                       |
| Ended      | Reached 31 January 2027 and deleted                                     | Final                                       |

The last three show the same page to anyone with the link (D21).

Pressing Create twice, or retrying on a poor connection, must produce one message. Each draft carries a one-time reference so that the server recognises a repeat.

### Protecting the link

- The token is random and cannot be guessed (T1). Too many wrong guesses from one place are slowed down.
- Viewing and deleting use different keys. A recipient's link can never delete.
- Opening a link never changes or deletes anything, because robots open links too.
- The page has no links to other websites, so the address cannot leak to them.
- Tokens are left out of our own logs and error reports.

### Accepted risks

- A recipient can forward the link, take a screenshot or copy the text.
- Someone holding the sender's unlocked phone can see the list of sent messages. It shows the To name and date, never the text, and can be cleared.
- A message opened before it was taken back may still be on the recipient's screen.

## Wall light: submission to removal

```mermaid
stateDiagram-v2
  [*] --> Waiting: Contributor sends for review
  Waiting --> Approved: Keeper approves
  Waiting --> Declined: Keeper declines
  Waiting --> TakenBack: Contributor takes it back
  Approved --> Hidden: First report
  Hidden --> Confirmed: Keeper finds no problem
  Hidden --> Removed: Keeper agrees
  Confirmed --> Removed: Keeper changes the decision
  Approved --> TakenBack: Contributor takes it back
  Confirmed --> TakenBack: Contributor takes it back
  Approved --> Ended: 31 January 2027
  Confirmed --> Ended: 31 January 2027
  Declined --> [*]: Deleted after 7 days
  Removed --> [*]
  TakenBack --> [*]
  Ended --> [*]
```

"Confirmed" looks identical to "Approved" for visitors. Later reports on a confirmed light join the queue but no longer hide it.

### Consent

Directly above the button, always visible:

> This will be **public**. Anyone can read it, and a person will review it first. Please leave out full names, addresses, phone numbers and anything that identifies someone else. It will be deleted at the end of 31 January 2027.

One checkbox, unticked: "I'm 13 or older, and I'm happy for this to be shown publicly." We do not ask for a date of birth. Whether this is enough is U7.

### Safeguards

| Risk                         | Before sending                                                        | Automatic check                                                            | Keeper                                                | After publishing      |
| ---------------------------- | --------------------------------------------------------------------- | -------------------------------------------------------------------------- | ----------------------------------------------------- | --------------------- |
| Spam and bots                | Hidden trap field                                                     | Limits, bot check, duplicate detection                                     | Declines                                              | Report                |
| Abuse                        | Short guidance                                                        | Flags known abusive words for the keeper; never approves                   | Declines                                              | Report hides it       |
| Personal details             | Warning as you type if it looks like a phone number, email or address | Phone numbers, emails and web addresses are refused                        | Declines full names with identifying detail           | Report hides it       |
| Impersonation                | Display name is "chosen name", never shown as verified                | Flags well-known names                                                     | Declines claims to be a public figure or organisation | Report                |
| Someone else's private story | Guidance                                                              | None                                                                       | Declines if a person could be recognised              | Report hides it       |
| Unreadable language          | Says which languages are reviewed                                     | Flags other scripts                                                        | Leaves waiting, never guesses                         | Not applicable        |
| Reports used as a weapon     | Not applicable                                                        | More than 10 reports in an hour stops automatic hiding and alerts a keeper | Reviews                                               | Confirmed lights stay |

Keepers never edit a light. They approve it or decline it whole, because changing someone's words and publishing them as theirs is dishonest.

### What contributors are told

There is no account and no email, so the status appears under [Yours](SCREEN_INVENTORY.md#g02-yours) on the same device:

| Status   | Wording                                                                                                 |
| -------- | ------------------------------------------------------------------------------------------------------- |
| Waiting  | "Waiting to be read. This can take a day or two around Christmas."                                      |
| Approved | "Shining on the Wall."                                                                                  |
| Declined | "We couldn't add this one. It may have included personal details, or something we can't show publicly." |
| Hidden   | "Being looked at again."                                                                                |

Declined wording stays general so it cannot be used to learn how to beat the checks.

### Keeper rules

1. Sign in with a personal account and a second step. Only listed people can enter.
2. Oldest first, with reports ahead of new submissions.
3. Decline when unsure.
4. Sadness is not a reason to decline. Grief belongs here.
5. Pause new contributions when more than 150 are waiting, or when nobody is available. The page then reads: "The Wall is resting. Please come back soon."
6. One switch closes the Wall entirely.

## When someone may be in danger

The "someone I miss" theme may bring messages from people who are grieving or at risk. Contributors are anonymous, so nobody can reply to them. The design therefore offers help **before** it is needed:

- The menu, the Wall and the contribution page carry a quiet link: "Need someone to talk to?" It opens a section of the About page that lists [Find A Helpline](https://findahelpline.com), which covers many countries, and says to contact local emergency services in immediate danger.
- If a Wall draft contains phrases suggesting self-harm, that link becomes a visible, kind message above the button. It does not block or accuse. This check runs on the device and is not recorded.
- Keepers do not publish messages suggesting immediate danger. They follow a short written procedure, which must exist before the Wall opens.
- Private messages are not checked (D35). The help link is in the menu on every page.

## Limits

Starting values, to be adjusted with real use. Many people can share one network address, especially on mobile networks, so network limits are generous.

| Action                  | Per browser          | Per network address        |
| ----------------------- | -------------------- | -------------------------- |
| Create private messages | 10 an hour, 30 a day | 60 an hour                 |
| Open private messages   | No limit             | 60 failed attempts an hour |
| Contribute to the Wall  | 3 a day              | 20 an hour                 |
| Report                  | 10 a day             | 30 an hour                 |

Reaching a limit keeps the text and says when to try again. It never accuses.

## Server rules

Recommendations to validate at implementation, in addition to T1 to T10:

- Check everything again on the server. Checks in the browser are only for convenience.
- Treat every message as plain text, so nothing typed can run as code.
- Limit by what a person sees as one character, and also by total size, so unusual characters cannot cause trouble.
- Keep the full-access database key on the server only.
- Keep private and public content in different tables with different permissions.
- Remove message text from error reports.

## Measurement

Only anonymous totals per day, counted on our server: story started, story finished, message created, envelope opened, card downloaded, share button used, Wall opened, contribution sent.

- No visitor identifier, so one person's path cannot be followed.
- "Envelope opened" is a single site-wide total. It is never linked to a message, or shown to a sender.
- Robots are excluded because the count happens on the tap, not the page load.
- With no tracking cookies there should be no need for a cookie banner. Confirm under U7.

## Search engines and previews

| Page                                  | In search results                                             | Preview when shared               |
| ------------------------------------- | ------------------------------------------------------------- | --------------------------------- |
| Opening, story, story in words, About | Yes                                                           | Title and one illustration        |
| The Wall                              | Yes, but individual lights are not in the page's initial text | Title and illustration, no lights |
| Private messages                      | **Never**                                                     | Generic. No name, no text         |
| Send, Yours, Take back, Keepers       | No                                                            | Generic                           |

`src/app/robots.ts` currently blocks the whole site. It must change at launch, and early enough to matter: Meta says robots changes can take up to 24 hours to be noticed.

## Legal questions

Visitors will come from many countries. These need a qualified answer (U7), not a guess:

1. **UK Online Safety Act.** Ofcom says services where users share content must assess the risk of illegal content, and small size alone is no exemption. A new service has three months from starting. Does this apply to the Wall, and to private links?
2. **UK Children's Code.** It covers services likely to be used by under-18s, even if not aimed at them, and expects high privacy by default.
3. **US COPPA.** Would the project count as directed at children under 13? Illustration and Christmas may point that way.
4. **US Take It Down Act.** Would the 48-hour removal duty apply?
5. **Data protection law** (such as UK and EU GDPR, and Nigeria's, if relevant): lawful basis, privacy notice, data location and agreements with suppliers.

The design already helps by collecting little, defaulting to private and reviewing everything public. That lowers risk but does not settle these questions.

## Sources

Read on 19 December 2026: [W3C on secret links](https://www.w3.org/2001/tag/doc/capability-urls), [WhatsApp link previews](https://developers.facebook.com/documentation/business-messaging/whatsapp/link-previews/), [Meta's crawlers](https://developers.facebook.com/docs/sharing/webmasters/web-crawlers).

Seen as search summaries only, so read in full before relying on them: [Ofcom on illegal content duties](https://www.ofcom.org.uk/online-safety/illegal-and-harmful-content/codes-of-practice), [ICO Children's Code](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/childrens-information/childrens-code-guidance-and-resources/introduction-to-the-childrens-code), [FTC on COPPA](https://www.ftc.gov/coppa), [Supabase pausing](https://supabase.com/docs/guides/platform/free-project-pausing), [Find A Helpline](https://findahelpline.com/about).
