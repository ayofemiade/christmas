# Send a little light: UX and visual direction

## The idea in one line

**A letter written in the town.** The sender writes on paper while the town waits behind, lit. The recipient finds an envelope in that same town and opens it there. Every picture is one we already painted for the story. The only new drawing is the envelope, made in the story's own ink.

Directions considered and rejected:

- **A generic e-card with a festive frame.** It is the thing the brief warns against, and it breaks D38: gold is reserved for light.
- **A lantern that floats up into a sky.** Beautiful, but it collides with the Wall's night-sky picture (D22) and turns a private letter into a public spectacle.
- **A 3D paper star that unfolds to reveal the text.** Memorable, but it is a new art piece that needs approval (C30 says Mia's star is the only star). It also puts motion right where the words must sit still.

## Pages

| Route               | Purpose                                                                | In search |
| ------------------- | ---------------------------------------------------------------------- | --------- |
| `/send`             | Write, look (preview and style), ready to share. One page, three steps | No        |
| `/m#token`          | The envelope, then the letter                                          | Never     |
| `/yours`            | Links made on this device                                              | No        |
| `/take-back#id.key` | Take a message back from any device                                    | No        |

`/send` uses a small step machine in one client component. The steps are not separate addresses, so the browser's Back button leaves the page rather than walking back through the steps. Each step has its own visible "Change the words" or "Back" control. This matches D6: Back leaves.

## Page structure

**Common frame (all four pages):** the night background colour of the story (`--night`). Behind the content sits one story picture, softened with a gradient toward the bottom on phones and toward the side the content sits on on wide screens. Snow falls on the recipient page only, using the story's own snow code. The site name appears only as a small text link at the very end of the page, never above the message.

**`/send` · Write**

1. "Send a little light" (h1). Under it: "A **private** message for someone." (D24)
2. **To** (optional): "Who is it for? (optional)".
3. **Your message**: a large textarea on a paper sheet. The paper is `--paper` with ink text, so writing looks like writing.
4. "Not sure how to start?": a disclosure listing eight opening lines. Choosing one adds it at the start and moves the caret after it.
5. **From** (optional): "Your name, so they know it's you (optional)".
6. **See how it looks** (primary).

**`/send` · Look**

1. The card, exactly as the recipient will see the letter.
2. "Choose a style": three choices, each a small picture with a name and a few words of meaning. A radio group.
3. The privacy sentence, bound to the button by `aria-describedby`.
4. **Create private link** (primary), "Keep the card instead" (secondary), "Change the words" (text button).

**`/send` · Ready**

1. "Your light is ready." Focus moves here.
2. **Share…** (where `navigator.share` exists), **WhatsApp**, **Copy link**. Then the link as selectable text.
3. "It stays on until 31 January 2027. We can't tell you when it's opened, and they don't need to reply."
4. Download the card · See it as they will (opens `/m#…` in a new tab).
5. Set apart, with a rule above: "If you change your mind": Take it back · Save a take-back link (copies a different link, clearly labelled).
6. Write another · Back to the story.

**`/m` · Envelope → Letter**: in the fixed receiving order (C7, [blueprint](../../../EXPERIENCE_AND_UX_BLUEPRINT.md#the-receiving-order)). The envelope is one `<button>` named "A message for Ada. Open it".

## Styles

| Style              | Picture (already painted)                                  | For                                  | Paper and ink                                      |
| ------------------ | ---------------------------------------------------------- | ------------------------------------ | -------------------------------------------------- |
| **Calm** (default) | 6.5: the whole town from above the roofs, every window lit | Most messages                        | Warm paper, dark ink                               |
| **Joyful**         | 1.2a: the square and its lit tree                          | Celebration, thanks                  | Warm paper, dark ink, a slightly warmer paper tint |
| **Tender**         | 6.3a with Mia's paper star on the branch                   | Loss, distance, apology, a hard year | A cooler, quieter paper, dark ink                  |

The styles never differ by colour alone. Each has a name, a picture and a sentence. None adds cheerful words to the message.

## The envelope

- It is drawn in SVG in the story's ink: a slightly irregular outline, cream paper, and the flap's shadow hatched in fine lines. It has no stamp and no gold.
- The seal is a small paper star: the tucked star shape from C30, outlined in ink on pale paper, with a soft warm glow behind it. The glow is light, so gold is allowed (D38).
- The To name is written on the envelope in Alegreya italic.
- Size: `min(86vw, 26rem)` wide, 0.66 times that high, centred slightly above the middle so the thumb reaches the Open label.

**Opening (2.4 s; a tap or Enter during it finishes at once):**

| Time         | What moves                                                                  | How                             |
| ------------ | --------------------------------------------------------------------------- | ------------------------------- |
| 0 to 0.7 s   | The flap folds back                                                         | `rotateX` on the flap, ease-out |
| 0.5 to 1.5 s | The letter rises out of the envelope                                        | `translateY`, ease-in-out       |
| 1.3 to 2.4 s | The envelope sinks and fades, while the letter grows into the reading sheet | `opacity`, `transform`          |
| 2.4 s        | The words are fixed and still. Focus moves to the letter                    |                                 |

Only `transform` and `opacity` animate, so the work is done by the compositor. With reduced motion, the letter simply fades in over 0.3 s.

## The letter

- A paper sheet, `min(92vw, 36rem)` wide.
- The message in Alegreya, `clamp(1.25rem, 1.05rem + 1vw, 1.6rem)`, line height 1.55, `white-space: pre-wrap`, `dir="auto"`.
- "For Ada" sits above the message, small. "From Sam" sits below, right-aligned on wide screens and left-aligned on phones.
- The style's picture shows above the sheet as a framed band, 16:9, with the paper's edge overlapping it slightly, as if the letter rests on the picture.

## The card (download)

A 1080 × 1350 PNG drawn on a canvas on the device:

- the picture at the top (1080 × 608);
- paper below, with "For Ada", the message, "From Sam";
- a small line at the foot: the site's address and "The Light We Leave On".

Text is wrapped by measuring it, and its size steps down from 46 px to 30 px until it fits. If 600 characters still don't fit at 30 px (very many line breaks), the card grows taller rather than cutting the text.

## Animation and motion

| Moment                  | Motion                                                        | Reduced motion       |
| ----------------------- | ------------------------------------------------------------- | -------------------- |
| Step changes on `/send` | Content fades and rises 8 px, 0.25 s                          | No movement, instant |
| Style change            | The picture cross-fades, 0.3 s                                | Instant              |
| Envelope idle           | The star's glow breathes slowly, 4 s                          | Still                |
| Opening                 | As above                                                      | 0.3 s fade           |
| Snow (recipient only)   | The story's snow, at half its density, so the words stay calm | None                 |

## Responsive behaviour

| Width                           | `/send`                                                                                                                                                                                                         | `/m`                                                                                                                                            |
| ------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| Phone (≤ 640 px)                | One column. The picture is a short band at the top. The paper sheet fills the width with 1rem margins. The primary button sits at the end of the form; the form is short enough that it stays near the keyboard | The phone picture (portrait painting) fills the screen. The envelope sits centred. The letter is full width, and the band picture sits above it |
| Tablet                          | One column, 36rem wide, centred over the wide picture                                                                                                                                                           | The same as phone, larger                                                                                                                       |
| Desktop (≥ 1024 px)             | Write: form at the left over the softened picture, the town visible on the right. Look: card on the left, choices on the right                                                                                  | The wide picture fills the screen. The envelope is centred, then the letter column is centred                                                   |
| Phone landscape (short screens) | The picture band is hidden; the form starts at the top                                                                                                                                                          | The envelope is smaller (`max-height: 60svh`)                                                                                                   |

## Accessibility

- Every field has a visible label that says whether it is optional. Errors are linked with `aria-describedby` and announced through one polite live region. The counter is announced at 80%, at the limit, and when over the limit, not on every key.
- Text is at least 16 px in inputs (phones then don't zoom in) and at least 18 px when reading.
- Focus is always visible, using the story's lamp-coloured outline. On a step change, focus moves to the new step's heading.
- The style choices are a native radio group. The envelope is a native button.
- Contrast: ink `#2b211d` on paper `#f7efe0` is about 14:1. Cream on the darkened picture is always on a scrim with at least 4.5:1, checked by axe.
- With no JavaScript, `/send` and `/m` show a plain explanation and a link to the story in words.
