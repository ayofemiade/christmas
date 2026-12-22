# Send a little light: product specification

Status: approved by the internal review gate on 21 December 2026 (see [IMPLEMENTATION_PLAN.md](IMPLEMENTATION_PLAN.md#review-gate)). Owner review pending.

This feature was designed before, in [PRODUCT_DECISIONS.md](../../../PRODUCT_DECISIONS.md) (D2, D4, D13 to D21, D32 to D35, T1 to T10), [EXPERIENCE_AND_UX_BLUEPRINT.md](../../../EXPERIENCE_AND_UX_BLUEPRINT.md#private-messages), [SCREEN_INVENTORY.md](../../../SCREEN_INVENTORY.md#private-messages) and [PRIVACY_AND_DATA_FLOWS.md](../../../PRIVACY_AND_DATA_FLOWS.md). Those decisions still stand. This specification:

- says what ships now;
- records where the build differs from them, and why (marked **Changed**);
- adds what they left open.

## Purpose

The story ends by asking: "Who could use a little light from you?" Today the question has nowhere to go. This feature lets the visitor answer it. They write a few true words to one person and hand them over as a private link, or as a card they keep. The recipient opens something that feels made for them, in the same town where the story happened.

## Who it is for

| Person                 | Situation                                                                                                                                                            | What they need                                                                                 |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| **Sender**             | Has just finished the story, often moved, usually on a phone. Thinking of one person: someone they miss, someone having a hard year, someone they have never thanked | To say it well without being a writer, in under three minutes, and to trust that it is private |
| **Recipient**          | Taps an unknown link in a chat, possibly in public, possibly wary, often on a phone inside WhatsApp's own browser                                                    | To feel that someone took time for them, before anything asks them for anything                |
| **Second-time sender** | A recipient who wants to answer                                                                                                                                      | A short path from reading to writing back                                                      |

## The problems it solves

1. Kind words are easy to feel and hard to send. A blank chat box makes a message feel ordinary, and a greeting-card site makes it feel generic.
2. Messages that matter most (grief, apology, distance) need a calm setting. Most e-cards force cheer.
3. The story's message is "be the reason someone feels less alone". Without this feature, the visitor closes the tab and the feeling goes nowhere.

## Product principles

1. **The words are the gift.** Everything else (picture, envelope, motion) serves the reading. Nothing moves near the words once they are shown.
2. **The recipient comes first.** They read the message before they learn anything about the website (C7).
3. **Honest privacy.** We say "private link" and also say who can open it. We never say "only they can read it".
4. **Nothing to sign up for, nothing collected** beyond the words and the optional names.
5. **One path, few choices.** Write, look, share. Three styles, no fonts, colours or stickers to choose from.
6. **It is a season.** Links close on 31 January 2027. The card is the permanent keepsake (D4).
7. **It must never slow the story down.** It is its own pages and loads nothing on the story's page.

## What ships (the minimum lovable product)

| Part                                                                                                       | In                                 | Notes                                                                                        |
| ---------------------------------------------------------------------------------------------------------- | ---------------------------------- | -------------------------------------------------------------------------------------------- |
| A way in from the end of the story                                                                         | Yes                                | "Send a little light" in the last screen's links, first and largest                          |
| Write: To (optional), message, From (optional)                                                             | Yes                                | Limits from the blueprint: 600 / 40 / 40 characters                                          |
| "Not sure how to start?" opening lines                                                                     | Yes                                | Eight lines, covering thanks, missing someone, sorry, a hard year, far away, not celebrating |
| Three styles: Calm, Joyful, Tender                                                                         | Yes                                | Each is a picture from the story (see [UX](UX_AND_VISUAL_DIRECTION.md#styles))               |
| A preview that is exactly what arrives                                                                     | Yes                                | The same component draws both                                                                |
| Create a private link                                                                                      | Yes, **when a store is connected** | See [blockers](TECHNICAL_ARCHITECTURE.md#what-production-needs)                              |
| Share: device menu, WhatsApp, copy                                                                         | Yes                                |                                                                                              |
| Download the card (1080 × 1350 PNG), made on the device                                                    | Yes                                | Works even with no store connected, and sends us nothing (D13)                               |
| Recipient envelope, then the letter                                                                        | Yes                                | Tap or Enter. Under 2.4 s, skippable, a simple fade with reduced motion                      |
| After reading: "Send one back", "See where this light came from", keep the card, report                    | Yes                                | In the fixed receiving order                                                                 |
| Yours: links made on this device, take back                                                                | Yes                                | `/yours`                                                                                     |
| Take back from another device with a take-back link                                                        | Yes                                | `/take-back`                                                                                 |
| Report a message                                                                                           | Yes, **stored for a keeper**       | No keeper desk yet (U1). See [security](SECURITY_AND_PRIVACY.md#reports)                     |
| The Wall, the keeper desk, analytics totals, sound, the "light becomes the story's first light" transition | **No**                             | Later, or with the Wall                                                                      |

## Changed from earlier decisions

| Earlier                                 | Now                                                                                                                                                        | Why                                                                                                                                                                                                                                                               |
| --------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Route `/m/[token]`                      | `/m#token`: the token is after the `#`                                                                                                                     | Browsers never send the part after `#` to a server. So the token is not in server logs, proxies, analytics or `Referer` headers. The page becomes a plain static page. The token reaches the server only in the body of the "open" request, which is never logged |
| The server makes the token              | The sender's browser makes the token and the take-back key (128 bits each, `crypto.getRandomValues`), and the server stores only what is derived from them | Pressing Create twice or retrying on a bad connection makes the same message, so no separate one-time reference is needed. The server can never rebuild a link                                                                                                    |
| The story moves on with "Continue" (D5) | The story is scroll-driven (already changed earlier)                                                                                                       | The way in is in the last screen's links                                                                                                                                                                                                                          |

## Acceptance criteria

1. From the end of the story, one tap reaches the writing page, and the writing page appears without waiting for artwork.
2. A message of 1 to 600 characters, with or without names, can be written, previewed in all three styles, and changed without losing anything. A refresh keeps the draft in that tab.
3. Text over a limit is kept, shown, and explained; nothing is cut. Web addresses are refused with a kind explanation.
4. With a store connected, Create makes exactly one message even if pressed repeatedly. With none, it says plainly that links are not open yet and offers the card.
5. The share step offers the device menu (where it exists), WhatsApp and Copy. Each reports what really happened. Nothing claims the message was "sent".
6. The recipient link shows an envelope with the To name (or "For you") and nothing about the site, opens on tap or Enter, and shows the message, then the From name, then quiet space, then the actions.
7. Opening a link twice, on another device, or after a reload shows the same message. An expired, taken-back or invented link shows the same "This light is no longer on" page. A network failure says so and never claims the message is gone.
8. The sender can take a message back from Yours, or with the take-back link, and the recipient link stops working at once.
9. No message page can be found in search. The link preview never shows a name or any text.
10. Keyboard, screen reader, 200% zoom and reduced motion all work. Text is at least 16 px when writing and 18 px when reading.
11. The story's own tests, frame pacing and first download are unchanged (measured).

## How we will know it works

There is no tracking on these pages (D33), so success is judged by:

- **Before launch**: the acceptance criteria, measured; a full create, share and open round trip in a real browser at phone and desktop sizes.
- **After launch**, if the owner agrees to the daily totals in the privacy document: messages created per day; envelopes opened per message created (a healthy ratio is above 0.7); cards downloaded; "Send one back" used. None of these are linked to a person or a message.
- **Qualitative**: what recipients tell senders. We cannot see it, and that is the point.
