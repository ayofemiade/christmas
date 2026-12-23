# Send a Little Light: the letter redesign

What changed, why, and how it was checked. December 2026.

## 1. What was wrong before

Looked at in a real browser, as a sender and as a recipient, on desktop and phone.

- **The card was a web page.** A photo band, then a flat beige box. All text was in one face and one weight, so "For Ada" and "From Sam" were the only hierarchy.
- **Three templates, not one.** Each style had a different paper colour (`#f7efe0`, `#f9ecd9`, `#eeeae2`).
- **Fake italics.** The site loads only Alegreya roman, so the browser slanted it to make italics.
- **The reveal broke continuity.** The paper that rose out of the envelope was blank. Then the envelope faded to nothing, and a different-looking card rose from somewhere else. There was a dead moment between the two.
- **Writing felt like a form.** It had labelled boxes on a dark panel, and help with words was eight opening lines hidden behind "Not sure how to start?".
- **The kept card didn't match.** It was a picture band with text below it, so it looked like a screenshot rather than the letter.

## 2. The direction: one letter

The message is set as a letter on warm paper, with one fixed composition:

1. **The painting, set in like a print.** It sits on the paper with a narrow margin and a hairline edge.
2. **A caption under it**, in spaced small capitals, saying only what the painting shows.
3. **"Christmas 2026"**, top right, where a letter has its date.
4. **"Dear Ada,"** in italic. With no name there is no greeting, and the letter simply begins.
5. **The message** in the book face. Its size follows its length (`measure()` in [letter.ts](../../../src/messages/letter.ts)): short notes are set large, long ones smaller, but never under 18 px on screen. Paragraphs get a small gap rather than a whole empty line.
6. **"From" in small capitals, then the name in italic**, right-aligned like a signature.
7. **A rule with the paper star in the middle**, and "The Light We Leave On" under it.

**The paper:** warm, lit from the top left, with a faint grain (an SVG noise tile) and a soft, layered shadow.

**The three paintings:** only the picture, its crop and its caption change; the paper, type and layout are identical for all three.

| Style  | Caption                    | Crop (horizontal, vertical)            |
| ------ | -------------------------- | -------------------------------------- |
| Calm   | Every window lit           | 50%, 58%                               |
| Joyful | The tree in the square     | 50%, 34%                               |
| Tender | A paper star on the branch | 66%, 38%, which keeps the star in view |

**The italic:** Alegreya's true italic (OFL, the same licence as the roman) is now in [src/app/fonts](../../../src/app/fonts). It is registered with `preload: false`, so only the letter pages download it. This was checked: the story page still requests only the roman file.

## 3. Sender

- **Writing happens on the letter itself.**
  - The first line reads "Dear ___," and the bottom line "From ___". The message box uses the letter's own type and grows with the words.
  - Small labels in the margin keep the fields accessible ("Who is it for? (optional)", "Your message", "Your name, so they know it's you (optional)").
- **"Help me find the words"** sits beside the letter on wide screens (open) and above it on phones (folded).
  - **Subjects:** Thank you, I miss you, Far apart, A hard year, I'm sorry, Remembering someone, It's been too long, I'm proud of you, Just because.
  - **Opening lines:** each subject has two. One goes in front of the writer's own words.
  - **Whole notes:** each subject has one or two. A note fills an empty letter, or replaces the writer's words with a "Put mine back" undo.
  - **[Brackets]:** each suggestion has parts for the writer to fill in. The first one is selected on insert, so typing replaces it. "See how it looks" won't continue while any remain; it selects the leftover part and says so.
  - **Draft wording:** all of it is in [prompts.ts](../../../src/messages/prompts.ts), pending the owner.
- **The preview** is the recipient's own component (`Letter`). The picture is chosen there, while the finished letter is in view.
- **The "Your light is ready" page** shows the sealed envelope, drawn with the same `Parts` as the recipient's, above the share options.

## 4. Recipient

1. **The envelope** is the same drawing, but its paper now shows the letter's painting at the top. What comes out of the envelope is the letter.
2. **Timing:** the opening went from 2.4 s to about 1.7 s.
   - The flap opens over 0–0.7 s.
   - The paper rises over 0.4–1.2 s.
   - The envelope gives way over 1.2–1.65 s.
   - The letter arrives straight away from where the paper was. It grows from 86% with a slight turn and settles over 1.1 s.
   - Its words are readable from the first frame, and a second tap still skips the opening.
3. **Lighting:** the town dims to a warm centre behind the letter.
4. **After the letter:** quiet space, a small lamp-coloured star, then the same actions as before, fading in after 1.4 s.
5. **Reduced motion:** the envelope opens in 0.3 s with a plain fade, and nothing else moves.

## 5. Writing help and AI

**There's no AI writing.** The only free, keyless option is Chrome's built-in Writer and Rewriter APIs. At the time of writing these are still in developer and origin trials, not available to ordinary visitors ([Chrome built-in AI status](https://developer.chrome.com/docs/ai/built-in-apis)). A paid API was ruled out by the brief.

**What there is instead:** a curated set of suggestions. It doesn't claim to be AI, and nothing is sent or published by it.

## 6. The kept card

[card.ts](../../../src/messages/card.ts) draws the same letter onto a 1080-wide canvas on the device:

- The paper sits on the night background, with the same painting, crop, caption, date, greeting, type, signature and foot. The site's address appears under the story's name.
- The card is 1350 px tall. A long message makes it taller rather than shrinking the words more than 4 px below their size.
- The type follows the message length: 56 px for short, 42 px for medium and 34 px for long.

Measured:

| Sample                      | Size        |
| --------------------------- | ----------- |
| Short, no names             | 1080 × 1350 |
| Medium                      | 1080 × 1557 |
| Long (about 590 characters) | 1080 × 1706 |

Nothing about storage, links, encryption, expiry, rate limits or validation changed. Server and database code were not touched.

## 7. Files

- **New:** `src/messages/letter.ts`, `src/app/fonts/alegreya-italic-latin.woff2`, this document.
- **Changed:**
  - `src/app/layout.tsx` (the letter font)
  - `src/app/globals.css` (the letter, writing, help, reveal)
  - `src/messages/card.ts`, `src/messages/prompts.ts`, `src/messages/styles.ts`
  - `src/ui/send/envelope.tsx`, `src/ui/send/message.tsx`, `src/ui/send/parts.tsx`, `src/ui/send/send.tsx`, `src/ui/send/share.tsx`

## 8. How it was checked

All runs used a production build with the file store, never the real Supabase project.

- **Full sender and recipient run**, desktop 1440 and iPhone 13 size:
  - write;
  - preview;
  - change picture;
  - create;
  - open the link in a second browser;
  - open the envelope;
  - read.

  There were no console errors.

- **The opening, recorded frame by frame** (desktop and phone). This is how the dead moment was found and fixed.
- **The writing help** on desktop and phone:
  - inserting a note selects its first [bracket];
  - typing replaces it;
  - replacing then undoing gives back the writer's words exactly;
  - a leftover [bracket] stops the preview.
- **Real sample messages** (short with no names, medium, long), previewed and downloaded as cards, then inspected.
- **Nine review sizes** (3440×1440 to 375×667, including 1265×598 @1.5 and a phone held sideways): no horizontal overflow, letter text 18–19.5 px, no console errors.
- **Existing browser tests** for the feature pass on Chromium, WebKit and a WebKit phone. These cover privacy, take-back, reduced motion, no-JS and axe accessibility at every step. The accessibility test failed once on the phone and then passed 12 times out of 12.

## 9. Remaining

- **Not tested on a physical phone**, or inside WhatsApp's own browser.
- **Firefox wasn't tested.**
- **The help wording, captions and "Christmas 2026" dateline** are drafts for the owner to approve.
- **The `share.jpg` link preview** is unchanged.
