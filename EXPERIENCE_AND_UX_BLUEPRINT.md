# Experience and UX blueprint

> **Replaced in part, 20 December 2026.** The story is now one journey moved by scrolling. Where this document speaks of Continue, Back, progress marks or timed playing, [SCROLL_EXPERIENCE_ARCHITECTURE.md](SCROLL_EXPERIENCE_ARCHITECTURE.md) applies instead. Everything about sharing, privacy and the wall still stands.

**The Light We Leave On** (working title). How the complete product works and feels. It does not contain the story, the visual design or any code.

| Document                                               | Read it for                                                       |
| ------------------------------------------------------ | ----------------------------------------------------------------- |
| This one                                               | The shape of the product, its rules and limits                    |
| [USER_JOURNEYS.md](USER_JOURNEYS.md)                   | The three journeys step by step, and unusual situations           |
| [SCREEN_INVENTORY.md](SCREEN_INVENTORY.md)             | Every screen in detail                                            |
| [INTERACTION_MATRIX.md](INTERACTION_MATRIX.md)         | What every tap, key, swipe and failure does                       |
| [PRIVACY_AND_DATA_FLOWS.md](PRIVACY_AND_DATA_FLOWS.md) | What is stored, who sees it, safety and moderation                |
| [PRODUCT_DECISIONS.md](PRODUCT_DECISIONS.md)           | Why, and what is still open. Numbers such as D5 and U1 point here |

Words in quotation marks are draft interface wording to show intent. Final wording follows the Story Bible.

## The idea in one paragraph

A visitor enters a drawn winter world and is told a short story. At its end they are left standing in that world, where they can leave a light for someone they care about, or look at lights other people have left. Someone receiving a light opens it first and only then discovers the world it came from.

**One act joins all three layers: leaving a light on for someone.** The story shows it, a private message does it for one person, and the Wall does it for strangers. Anything that does not serve that act does not belong.

## What ships this Christmas

It is 19 December 2026. The design covers the full vision, but this Christmas gets a smaller, finished version.

|                       | Now: Christmas 2026                                                                                                                              | Later                                                     |
| --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------- |
| **Messages**          | Write, prompts, three card styles, preview, private link, WhatsApp, device share, downloadable card, take back                                   | More card styles, scheduled messages                      |
| **Story**             | The six scenes of the [Story Bible](STORY_BIBLE.md), 60 to 90 seconds and never over two minutes, spoken narration with captions, story in words | Longer story, more interaction, choose a scene to revisit |
| **Final environment** | One scene, three landmarks (two if the Wall is closed)                                                                                           | A richer place that changes with the visitor              |
| **Wall**              | Only if its opening conditions are met                                                                                                           | Countries, more languages, individual sharing             |
| **Sound**             | Ambience and a few effects; music if sourced                                                                                                     | Full score                                                |
| **Language**          | English, built so that translation is possible                                                                                                   | Translations                                              |

### Checkpoints

These dates are proposals. Their purpose is to force a decision while there is still time to act on it. The real constraints are approvals, artwork, testing on physical phones and finding keepers.

| By end of         | Must be true                                                                                                                                       | If not                                                                          |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| 20 December       | Blueprint, short Story Bible and one approved drawing style                                                                                        | Simplify the style, not the story                                               |
| 21 December       | Address, contact email, responsible person and someone to answer reports settled (U1, U3, U4, U5). A message can be sent and opened on real phones | Everything else pauses until this works                                         |
| 22 December       | Story scenes work from start to end. **Decide whether the Wall opens**                                                                             | Simplify the scenes. All six stay, as the story depends on each. The Wall waits |
| 23 December       | Tested on real iPhone and Android devices. **Launch**                                                                                              | Launch messages alone                                                           |
| 24 to 26 December | Fixes only, no new features. Keepers on duty if the Wall is open                                                                                   | Not applicable                                                                  |
| 14 January        | New messages and lights close                                                                                                                      | Not applicable                                                                  |
| 31 January        | All visitor content deleted, and deletion confirmed                                                                                                | Not applicable                                                                  |

### When the Wall may open

All five must be true:

1. A named person reviews messages every day, with cover on 24 to 26 December (U1).
2. The review tool, reporting and the off switch have been tested.
3. At least 12 genuine, approved lights exist, written by real people invited to do so (D29).
4. The written procedure for messages suggesting danger exists.
5. The owner has accepted the legal position in U7, ideally with advice.

Until then every mention of the Wall is absent. There is no "coming soon".

## How the principles become rules

| Principle                       | Rule that can be checked                                                                |
| ------------------------------- | --------------------------------------------------------------------------------------- |
| Emotion before engagement       | No call to action appears before the story's ending or the message has been read        |
| No forced registration          | No screen for visitors asks for an email, phone number or password                      |
| No unnecessary interruptions    | No pop-up ever opens by itself                                                          |
| Obvious privacy                 | Every writing screen says "private" or "public" beside its final button                 |
| No accidental publishing        | No control anywhere moves text from private to public                                   |
| Always know where you are       | Every page has a visible title or place name, and the menu is always in the same corner |
| Every interaction has a purpose | Each one is listed in the interaction matrix with its meaning                           |
| Beautiful and usable            | Text is never placed on artwork without meeting contrast rules                          |
| Mobile first-class              | Each scene is composed separately for portrait                                          |
| Accessibility built in          | Reduced-motion and text versions are finished with the scene, not afterwards            |
| Never forced to take part       | Every scene can be completed using Continue alone                                       |
| Natural sharing                 | Share controls appear only where the visitor has made or finished something             |

## Structure

### Routes

| Route          | Purpose                                                               | Found in search | Release                                     |
| -------------- | --------------------------------------------------------------------- | --------------- | ------------------------------------------- |
| `/`            | The opening. Enter the story, or go straight to a message or the Wall | Yes             | Now                                         |
| `/story`       | The story, all scenes at one address                                  | Yes             | Now                                         |
| `/story/read`  | The complete story in words                                           | Yes             | Now                                         |
| `/world`       | The final environment and its three landmarks                         | No              | Now                                         |
| `/send`        | Write, preview and share a private message                            | No              | Now                                         |
| `/m/[token]`   | Open a private message                                                | **Never**       | Now                                         |
| `/yours`       | What you made on this device, and taking it back                      | No              | Now                                         |
| `/take-back`   | Take something back from any device with its take-back link           | No              | Now                                         |
| `/about`       | What this is, who made it, help, contact, support                     | Yes             | Now                                         |
| `/privacy`     | Plain-language privacy notice and Wall rules                          | Yes             | Now                                         |
| `/lights`      | The Wall                                                              | Yes             | With the Wall                               |
| `/lights/read` | The same lights as readable pages                                     | No              | With the Wall                               |
| `/lights/add`  | Contribute a light                                                    | No              | With the Wall                               |
| `/keeper`      | Private review area for keepers                                       | No              | With the Wall; reports need it from day one |

**Changes from the proposed four routes:** `/world` is separate so that the final environment can be revisited without replaying the story. `/send` and `/lights/add` are separate so that private and public writing never meet. `/story/read`, `/yours`, `/take-back`, `/about` and `/privacy` exist because the promises made elsewhere need somewhere to live.

`/keeper` must exist in a minimal form even without the Wall, because private messages can be reported.

### Navigation map

```mermaid
flowchart TD
  Open["/ Opening"] --> Story["/story"]
  Open --> Send["/send"]
  Open -.-> Wall["/lights"]
  Open --> Read["/story/read"]
  Story --> World["/world"]
  Read --> World
  World --> Send
  World -.-> Wall
  World --> Story
  Send -->|creates| Msg["/m/token"]
  Msg --> Send
  Msg --> Story
  Msg -.-> Wall
  Wall -.-> Add["/lights/add"]
  Wall -.-> LRead["/lights/read"]
  Wall -.-> Story
  Menu(("Menu on every page")) --- Yours["/yours"]
  Menu --- About["/about"]
  Menu --- Privacy["/privacy"]
  Yours --> Back["/take-back"]
```

Dotted lines exist only when the Wall is open.

### Arriving in unexpected places

| Arrives directly at                 | What happens                                                                                  |
| ----------------------------------- | --------------------------------------------------------------------------------------------- |
| `/story`                            | Starts at scene one, or offers "Carry on" or "Start again" if there is a saved place          |
| `/world`, not having seen the story | The place works, and "Begin the story" replaces "Return to the story" as the first invitation |
| `/lights`                           | One sentence explains what the Wall is before anything else                                   |
| `/m/[token]`                        | Only the message. No site introduction                                                        |
| `/lights` while the Wall is closed  | Goes to the opening page, without mentioning a Wall                                           |

## The story experience

What the story says belongs to the [Story Bible](STORY_BIBLE.md), which has the final word on anything narrative. This is how it behaves.

- **Length.** A natural first viewing takes 60 to 90 seconds, and never more than two minutes. This is a target for the writing and pacing, not a timer.
- **Scenes and beats.** The story is six scenes. Each has 1 to 4 beats. A beat is one moment: some movement, a short line or none, then rest. Longer narration, including the final narration, is shown in short beats with its wording unchanged.
- **Voice and captions.** Narration is a gentle spoken voiceover with synchronised captions. Character dialogue is captioned too. Captions appear whether sound is on or off, so nothing is missed in silence. They are short lines, never a large block of text.
- **Moving on.** Continue advances one beat (D5). Text never disappears on a timer. A small Back control returns one beat.
- **Pressing early.** Continue during movement finishes that movement at once. A second press moves on. Fast readers are never made to wait.
- **Trying to scroll.** Many people will. The Continue control brightens and a hint reads "Tap to continue". It does not advance, because trackpads and phones can send many scroll signals from one gesture.
- **Showing progress.** A small row of marks, one per scene, with a text equivalent: "Scene 2 of 5".
- **Transitions.** One scene becomes the next through something in the picture, such as a light or a window, rather than a cut to a loading screen. The next scene loads during the current one.

### Taking part

The story needs no interactive moments, and the Story Bible defines none. If an optional one is designed around the story later, it uses a type below, with at most one per scene. It must change something the visitor can see, and the story must be complete without it.

| Type | Suits                                      | Equal alternative                          |
| ---- | ------------------------------------------ | ------------------------------------------ |
| Tap  | Lighting, opening, knocking                | Enter or Space                             |
| Hold | Warming, waiting with someone              | Tap once; it completes by itself           |
| Drag | Carrying, uncovering                       | Tap the object, then tap the place         |
| Wait | Stillness, where pausing reveals something | The same thing appears in the text version |

If the visitor does nothing, Continue is still there and the world completes the action gently. There is no failure, score or wrong answer.

### The ending

After the final narration, the approved invitation appears: "Who could use a little light from you?" It is the story's last line, not a button. The picture then holds on the tree and the paper star, with no controls asking for anything except a quiet Continue. Then the same scene opens into the final environment. The visitor should feel they stayed, not that they arrived at a menu.

## The final environment

One drawn place with three landmarks. Each is an object in the world with a short visible label. What the objects are is pending, for the visual and experience-design work.

| Landmark | Label                              | Leads to                                         |
| -------- | ---------------------------------- | ------------------------------------------------ |
| First    | "Send someone a light"             | `/send`                                          |
| Second   | "See the Wall of lights"           | `/lights`, only if open                          |
| Third    | "Return to the story, or share it" | A small panel: begin again, share, read in words |

**The gentle introduction:**

1. The place settles. Labels are visible but quiet. Nothing is prompted.
2. The first landmark brightens, with one line of text and "Not now".
3. Choosing "Not now" moves the attention to the next landmark. After the last, all guidance ends for good on this device.
4. Using any landmark at any moment ends the guidance straight away.

**If every invitation is ignored**, nothing escalates. The place continues to live: weather, light, small movements. A visitor can simply stay, and leave feeling complete.

On returning, the introduction does not repeat. On a phone the place is taller than it is wide and needs no sideways movement; all three landmarks are visible together.

## Private messages

Full data rules are in the [privacy document](PRIVACY_AND_DATA_FLOWS.md#private-message-creation-to-deletion).

### Limits

The one place these numbers are defined.

| Field             | Required | Limit          |
| ----------------- | -------- | -------------- |
| Message           | Yes      | 600 characters |
| To                | No       | 40 characters  |
| From              | No       | 40 characters  |
| Wall text         | Yes      | 200 characters |
| Wall display name | No       | 30 characters  |

A character is what a person sees as one, so an emoji counts once. The counter appears at 80% of the limit. Typing past the limit is allowed but shown clearly, so pasted text is never silently cut. The button then explains what to shorten.

Not allowed in any field: web addresses (D19). Wall text also refuses phone numbers and email addresses. Line breaks are kept, up to 12 in a message.

### Writing help

Optional prompts sit behind one control: "Not sure how to start?" Choosing one places an opening line that can be edited. It never overwrites existing text. Prompts must include people who are far apart, out of touch, grieving or not celebrating. Examples of the range, not final wording: thanking someone, missing someone, saying sorry, thinking of someone having a hard year.

### Card styles

Three, defined by feeling. Their look comes from the visual direction.

| Style  | For                                  |
| ------ | ------------------------------------ |
| Calm   | Most messages. The default           |
| Joyful | Celebration                          |
| Tender | Loss, distance, apology, a hard year |

Each must hold 600 characters in readable text, work without colour as the only difference, and never force cheerfulness onto a sad message.

### Stages

Write, choose a style and preview, create, share. The preview shows exactly what the recipient will see. The downloaded card is a portrait image of 1080 by 1350 pixels carrying the message, names and a small site address.

Before creating the link, the sender reads: "This is **private**. Only people with the link can open it. It stays on until 31 January, and you can take it back."

### The receiving order

This order is fixed (C7):

1. The envelope, with the To name if there is one. Nothing about the site.
2. The message.
3. The From name.
4. A clear stretch of quiet space.
5. Main action: "Send one back", or "Send a light to someone".
6. Second: "See where this light came from", which leads to the story.
7. Third, smaller, if the Wall is open: a text link to the Wall.
8. Keep the card, report, privacy, and the date it ends.

Items 5 to 8 sit below the message on the same page. They are there for anyone who continues, and do not appear on a timer or cover the message.

**Into the story:** the light from the opened message stays on screen and becomes the first light of the story's opening scene. The visitor follows it, rather than being sent to a homepage. How this looks is pending.

## The Wall

Moderation and safety rules are in the [privacy document](PRIVACY_AND_DATA_FLOWS.md#wall-light-submission-to-removal).

- **What it looks like:** a night sky above the story's world. Each light is one approved message. All are the same size and brightness (D25).
- **How it introduces itself:** "Every light here was left by someone. Touch one to read it." That is the whole introduction.
- **How many at once:** up to 40 on a phone and 80 on a larger screen, chosen at random from all approved lights. "Look at another part of the sky" brings a different group. It ends when all have been seen, and says so.
- **Reading one:** touching a light brings it close and shows its words, the theme and the display name or "Someone". From there: next, close, report.
- **Random discovery:** "Show me a light" opens one at random and does not repeat until all have been shown in that visit.
- **Themes:** five, matching the prompts.

| Theme label | Prompt                                       |
| ----------- | -------------------------------------------- |
| Grateful    | Something I'm grateful for                   |
| A wish      | A wish I have for someone                    |
| Unsaid      | Something I want somebody to know            |
| Hope        | A little hope for the coming year            |
| Missing     | Something I wish I could tell someone I miss |

- **Choosing a theme** dims the other lights. Random discovery then draws only from that theme.
- **With few lights:** they are spread naturally over the sky. Nothing states how few there are.
- **Reading without exploring:** "Read them as pages" shows the same lights as text, 20 at a time, in a random order that stays fixed for the visit. It has numbered pages and an end, so it is not a feed.
- **Contributing:** one quiet control, "Add a light". It is never prompted while someone is reading.
- **Going back:** "Return to the story's world" leads to `/world`.

## Navigation

Three small controls appear on every illustrated page, always in the same place and always labelled for screen readers:

| Control   | Does                                                                                                   |
| --------- | ------------------------------------------------------------------------------------------------------ |
| **Menu**  | Story, Send a light, the Wall if open, Yours, About, Privacy, "Need someone to talk to?", and settings |
| **Sound** | On or off, remembered. Shows its state in words as well as an icon                                     |
| **Pause** | Stops all movement and ambient sound. The text and Continue still work                                 |

Settings in the menu: sound, calm motion, and a link to the story in words. Plain pages (About, Privacy, Yours) have the menu only.

Controls never vanish completely. During a scene they may soften, but return on any touch, movement or key. Their contrast must still meet the standard when softened.

Private message pages show Menu, Sound and Pause in their quietest form, so that nothing competes with the envelope.

What is remembered on the device: story place, sound, calm motion, and whether the introduction was seen. Safari can clear this after seven days without a visit, so nothing important depends on it.

## Three sizes, three designs

Sizes are decided by shape as well as width.

|                  | Phone, portrait                                                                                        | Tablet                                                                                     | Desktop                                                            |
| ---------------- | ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------ | ------------------------------------------------------------------ |
| **Scene**        | Composed for portrait. One subject, close. Picture above, words below in a steady area                 | Portrait uses the phone composition with more surroundings. Landscape uses the desktop one | Wide and cinematic. Words sit in space the picture leaves for them |
| **Characters**   | At least a third of the picture's height at the important moment                                       | As phone or desktop                                                                        | May be small in a large world, then closer when feeling matters    |
| **Continue**     | Full-width area at the bottom, in reach of a thumb                                                     | Lower right, large                                                                         | Lower right, plus Space, Enter and the right arrow                 |
| **Writing**      | One step per screen. The button stays above the keyboard                                               | Writing and preview side by side in landscape                                              | Writing and live preview side by side                              |
| **Card preview** | Full width, its own step                                                                               | Beside the text                                                                            | Beside the text                                                    |
| **Sharing**      | Device share first, then WhatsApp, then copy                                                           | The same                                                                                   | Copy first, then WhatsApp. Device share only where supported       |
| **Wall**         | 40 lights. A bottom panel for reading. "Show me a light" is prominent because it is easiest one-handed | 60 lights                                                                                  | 80 lights. Reading panel beside the sky                            |
| **Hover**        | Never needed                                                                                           | Never needed                                                                               | May add delight, never information                                 |

**Phone in landscape:** picture on the left, words on the right. Nothing asks people to turn their phone.

**Very small or enlarged text:** if words do not fit, the words area grows and the picture shrinks. Words are never cut off.

**Touch targets:** at least 44 by 44 pixels for every control. Lights on the Wall may look small, but their touch area is 44 pixels and they never overlap.

**Weaker phones:** if movement becomes rough, the scene quietly reduces particles and layers. It never asks the visitor to choose a quality setting.

## Accessibility

The target is WCAG 2.2 level AA. General rules are in [TECHNICAL_DECISIONS.md](TECHNICAL_DECISIONS.md#accessibility). Specific to this experience:

- **Reduced motion** follows the device setting and can be changed in the menu. Each beat becomes a still picture with a soft fade. The envelope opens with a fade. The Wall does not drift. The story must be just as moving this way.
- **Pause** is needed because the world moves for longer than five seconds beside text, which WCAG requires people to be able to stop.
- **Screen readers** hear scene number, a short description of the picture, then the words. New beats are announced once. Decorative movement is silent.
- **Keyboard:** everything works, focus is always visible, and opening then closing a panel returns focus to where it was. On the Wall, the sky is one stop, with arrow keys moving between lights, so nobody tabs through 80 of them.
- **Sound** carries no information alone. Any spoken words have text on screen.
- **Text** can be enlarged to 200% without loss, and works at a width of 320 pixels.
- **Contrast** is at least 4.5 to 1 for text and 3 to 1 for controls, measured against the lightest and darkest moments of the moving picture behind them.
- **No flashing** more than three times a second, including twinkling lights.
- **Language:** messages may mix scripts and directions, so each is displayed in its own natural direction.

## Loading, performance and fallback

General budgets are in [TECHNICAL_DECISIONS.md](TECHNICAL_DECISIONS.md#performance). Additional targets:

| Page                     | Target on a mid-range phone and ordinary 4G                                                                         |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------- |
| Private message envelope | Visible within 2.5 seconds. JavaScript under 200 KB. This is the page most likely to be opened on a weak connection |
| Message after tapping    | Within 1 second. The envelope movement covers it                                                                    |
| First story scene        | Visible within 2.5 seconds, before its animation is ready                                                           |
| Next scene               | Already loaded by the time Continue is pressed                                                                      |

**Loading:** no percentage counters or spinners over artwork. The first picture appears still, then begins to move. If the next scene is not ready after 1 second, the current one keeps living and Continue reads "One moment". After 10 seconds, offer "Try again" and "Read the story in words".

| If this is missing    | Then                                                                                                                             |
| --------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| JavaScript            | Opening, story in words, About and Privacy work fully. A private message still opens, through an ordinary button                 |
| Smooth animation      | Still pictures                                                                                                                   |
| Sound                 | No difference in meaning; the control is hidden                                                                                  |
| Device sharing        | WhatsApp and copy remain                                                                                                         |
| Copying               | The link is shown selected, ready to copy by hand                                                                                |
| Card image creation   | Explain, and keep the private link as the main route                                                                             |
| Browser storage       | Everything works, but nothing is remembered. Say so once on the "ready to share" screen, because the take-back link then matters |
| Connection, mid-story | Scenes already loaded continue                                                                                                   |

## Is it working?

Success is not time spent. Using only [anonymous totals](PRIVACY_AND_DATA_FLOWS.md#measurement):

1. What share of people who begin the story finish it?
2. What share of opened messages lead to a new message?
3. Are there any cases of private text appearing publicly? The only acceptable answer is none.
4. Do people write to say it meant something?

No targets are set, as there is nothing yet to base them on.

## What the Story Bible settled, and what is pending

The [Story Bible](STORY_BIBLE.md) is approved and settles the story, characters, length, narration and ending. These belong to the wider experience, not to the story, and are **pending** for the visual and experience-design work:

| Pending                                                                | Where it is used                                |
| ---------------------------------------------------------------------- | ----------------------------------------------- |
| How a message's light leads into the story's opening                   | [Receiving order](#the-receiving-order)         |
| What the three objects in the final environment are, and how they look | [The final environment](#the-final-environment) |
| How the Wall's night sky relates visually to the town                  | [The Wall](#the-wall)                           |
| Any optional interaction around the story                              | [Taking part](#taking-part)                     |
| Who records the voiceover, and how (U12)                               | [The story experience](#the-story-experience)   |

They are not new story scenes and must not be added to the Story Bible.

## Recommendations beyond the brief

1. **Invite 20 or 30 people now** to write genuine Wall lights, so that the Wall has a true beginning (D29).
2. **Launch on 23 December, not the 25th.** Most messages will be sent on Christmas Eve and Christmas morning. This is a judgement, not a measured fact.
3. **Ask one person who finds Christmas hard** to read the story and the prompts before launch.
4. **Keep the message feature able to stand alone.** It protects the whole project if time runs out.
