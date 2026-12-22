# Screen inventory

Every screen in the product. [INTERACTION_MATRIX.md](INTERACTION_MATRIX.md) says what inputs do, and [EXPERIENCE_AND_UX_BLUEPRINT.md](EXPERIENCE_AND_UX_BLUEPRINT.md) holds limits and shared rules.

**Release:** "Now" ships this Christmas. "Wall" ships only if the Wall opens. Wording in quotation marks is a draft.

## True of every screen

These are not repeated below:

- The target is WCAG 2.2 AA, with touch targets of at least 44 by 44 pixels.
- Reduced motion, pause, sound and menu behave as in the blueprint's [navigation](EXPERIENCE_AND_UX_BLUEPRINT.md#navigation) and [accessibility](EXPERIENCE_AND_UX_BLUEPRINT.md#accessibility) sections.
- Nothing opens by itself, and nothing disappears on a timer.
- What a visitor typed is never lost because of an error.
- Tablet and desktop layouts follow [Three sizes, three designs](EXPERIENCE_AND_UX_BLUEPRINT.md#three-sizes-three-designs).

## List

| Screen                                       | Name                                 | Where                               | Release                               |
| -------------------------------------------- | ------------------------------------ | ----------------------------------- | ------------------------------------- |
| [S1](#s1-opening)                            | Opening                              | `/`                                 | Now                                   |
| [S2](#s2-story-scene-pattern-for-all-scenes) | Story scene (pattern for all scenes) | `/story`                            | Now                                   |
| [S3](#s3-the-ending)                         | The ending                           | `/story`, last beat                 | Now                                   |
| [S4](#s4-final-environment)                  | Final environment                    | `/world`                            | Now                                   |
| [S5](#s5-story-in-words)                     | Story in words                       | `/story/read`                       | Now                                   |
| [P1](#p1-write-a-message)                    | Write a message                      | `/send`                             | Now                                   |
| [P2](#p2-choose-a-style-and-preview)         | Choose a style and preview           | `/send`, second step                | Now                                   |
| [P3](#p3-ready-to-share)                     | Ready to share                       | `/send`, third step                 | Now                                   |
| [P4](#p4-the-envelope)                       | The envelope                         | `/m/[token]`                        | Now                                   |
| [P5](#p5-the-message)                        | The message                          | `/m/[token]`, opened                | Now                                   |
| [P6](#p6-this-light-is-no-longer-on)         | This light is no longer on           | `/m/[token]`, unavailable           | Now                                   |
| [W1](#w1-the-sky)                            | The sky                              | `/lights`                           | Wall                                  |
| [W2](#w2-reading-a-light)                    | Reading a light                      | `/lights`, light open               | Wall                                  |
| [W3](#w3-lights-as-pages)                    | Lights as pages                      | `/lights/read`                      | Wall                                  |
| [W4](#w4-write-for-the-wall)                 | Write for the Wall                   | `/lights/add`                       | Wall                                  |
| [W5](#w5-received)                           | Received                             | `/lights/add`, sent                 | Wall                                  |
| [W6](#w6-report)                             | Report                               | Panel on W2, W3 and P5              | Now                                   |
| [G1](#g1-menu-and-settings)                  | Menu and settings                    | Panel on every page                 | Now                                   |
| [G2](#g2-yours)                              | Yours                                | `/yours`                            | Now                                   |
| [G3](#g3-take-back)                          | Take back                            | `/take-back`                        | Now                                   |
| [G4](#g4-privacy)                            | Privacy                              | `/privacy`                          | Now                                   |
| [G5](#g5-about-and-help)                     | About and help                       | `/about`                            | Now                                   |
| [G6](#g6-something-is-missing)               | Something is missing                 | Unknown address, or a serious fault | Now                                   |
| [K1](#k1-review-desk)                        | Review desk                          | `/keeper`                           | Now for reports; Wall for submissions |

## Story and world

### S1 Opening

`/` · Release: Now

|                         |                                                                                                                                                            |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Purpose**             | Invite someone in and make starting effortless.                                                                                                            |
| **Entry condition**     | Visiting the address directly, from a shared link, or from the menu.                                                                                       |
| **Visitor's situation** | Curious and impatient, often on a phone, often from a chat.                                                                                                |
| **Content, in order**   | 1. The title. 2. One sentence. 3. Two ways to begin. 4. How long it takes. 5. "Read it in words", "Send a light", and the Wall if open.                    |
| **Primary action**      | "Begin with sound". If there is a saved place: "Carry on". If finished: "Return to the world".                                                             |
| **Secondary actions**   | "Begin quietly", equal in size and clarity. "Start again", read in words, send a light, the Wall.                                                          |
| **Interaction**         | One press starts the story. The picture has small movement but nothing else to operate.                                                                    |
| **Transition**          | The opening picture becomes the first scene. No separate loading page.                                                                                     |
| **Mobile layout**       | Title in the upper third, subject in the middle, both begin buttons stacked within thumb reach. Small links below, reachable by scrolling on short phones. |
| **Accessibility**       | One main heading. The picture has a short description. Buttons say what they do without relying on an icon. Focus starts at the top of the page.           |
| **Loading**             | Title and still picture arrive in the page itself. Movement is added when ready. Buttons work before then.                                                 |
| **Empty**               | Not applicable: the page always has content.                                                                                                               |
| **Error**               | If the story cannot load, the buttons remain and "Read it in words" is offered first.                                                                      |
| **Success**             | The first scene is visible within a second of pressing begin.                                                                                              |

### S2 Story scene (pattern for all scenes)

`/story` · Release: Now

|                         |                                                                                                                                                                                                 |
| ----------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Purpose**             | Tell one part of the story.                                                                                                                                                                     |
| **Entry condition**     | Begin, carry on, the previous scene, or "See where this light came from" on a message.                                                                                                          |
| **Visitor's situation** | Absorbed. May be interrupted at any moment.                                                                                                                                                     |
| **Content, in order**   | 1. The picture. 2. Captions for the narration or dialogue, in short lines. 3. Continue. 4. Scene marks and Back. 5. Menu, sound, pause.                                                         |
| **Primary action**      | Continue.                                                                                                                                                                                       |
| **Secondary actions**   | Back, pause, sound, menu.                                                                                                                                                                       |
| **Interaction**         | As defined in the [matrix](INTERACTION_MATRIX.md#story-controls). No interaction is needed. Any optional moment follows the [four permitted types](EXPERIENCE_AND_UX_BLUEPRINT.md#taking-part). |
| **Transition**          | Something in the picture leads into the next scene. With calm motion, a fade.                                                                                                                   |
| **Mobile layout**       | Picture above, words in a steady area below, Continue full width at the bottom. If words need more room, the picture shrinks.                                                                   |
| **Accessibility**       | Scene number, picture description and words are read in that order. New words are announced once. Everything works while paused.                                                                |
| **Loading**             | The next scene loads during this one. If late, the scene keeps living and Continue reads "One moment".                                                                                          |
| **Empty**               | Not applicable: every beat has a caption or a described picture.                                                                                                                                |
| **Error**               | After 10 seconds: "Try again" and "Read the story in words" from this point. The place is kept.                                                                                                 |
| **Success**             | The next beat appears. After the last, S3.                                                                                                                                                      |

### S3 The ending

`/story`, last beat · Release: Now

|                         |                                                                                                                                |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| **Purpose**             | Let the story land before anything else is asked.                                                                              |
| **Entry condition**     | The last beat of the last scene.                                                                                               |
| **Visitor's situation** | Possibly moved. Needs a moment.                                                                                                |
| **Content, in order**   | 1. The final picture. 2. The final narration, in short beats. 3. "Who could use a little light from you?" 4. A quiet Continue. |
| **Primary action**      | Continue, in its softest form.                                                                                                 |
| **Secondary actions**   | Back, pause, sound, menu.                                                                                                      |
| **Interaction**         | The invitation is the story's last line, not a control. No buttons or prompts follow it, whatever the visitor does.            |
| **Transition**          | The same picture opens out into S4. The address changes without a visible page change.                                         |
| **Mobile layout**       | As S2, with the most generous space of any screen.                                                                             |
| **Accessibility**       | The final words are announced, then nothing more. Continue stays in contrast even when soft.                                   |
| **Loading**             | S4 is already loaded by this point.                                                                                            |
| **Empty**               | Not applicable.                                                                                                                |
| **Error**               | If S4 fails to load, a plain list of its three options appears beneath the final words.                                        |
| **Success**             | The visitor is in the final environment and the story is marked as finished on this device.                                    |

### S4 Final environment

`/world` · Release: Now

|                         |                                                                                                                                                                 |
| ----------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Purpose**             | A place to stay, with three gentle possibilities.                                                                                                               |
| **Entry condition**     | The story's ending, the end of the text version, the menu, or a direct visit.                                                                                   |
| **Visitor's situation** | Reflective after the story, or simply returning.                                                                                                                |
| **Content, in order**   | 1. The place. 2. Three labelled landmarks. 3. At most one line of guidance.                                                                                     |
| **Primary action**      | "Send someone a light".                                                                                                                                         |
| **Secondary actions**   | The Wall if open. Return or share: begin again, share the story, read in words. "Not now" during the introduction.                                              |
| **Interaction**         | The [introduction](EXPERIENCE_AND_UX_BLUEPRINT.md#the-final-environment) brightens one landmark at a time and ends for good when any is used or all are passed. |
| **Transition**          | Moving to a landmark brings the view closer, then opens its page.                                                                                               |
| **Mobile layout**       | Taller than wide. All landmarks visible together without sideways movement. Guidance sits at the bottom, never over a landmark.                                 |
| **Accessibility**       | Landmarks are real links in a sensible order, under a page heading. Guidance is announced politely and never takes focus.                                       |
| **Loading**             | Still picture with working links first, then movement.                                                                                                          |
| **Empty**               | With the Wall closed there are two landmarks, and the composition is complete without a gap.                                                                    |
| **Error**               | If the picture fails, the same links appear as a simple list.                                                                                                   |
| **Success**             | The visitor leaves by a landmark, or stays. Both count.                                                                                                         |

### S5 Story in words

`/story/read` · Release: Now

|                         |                                                                                                                                                          |
| ----------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Purpose**             | The whole story as a beautiful page of text.                                                                                                             |
| **Entry condition**     | S1, the menu, a story error, or a search engine.                                                                                                         |
| **Visitor's situation** | May be using a screen reader, a weak connection or an old phone, or may simply prefer reading.                                                           |
| **Content, in order**   | 1. Title. 2. The complete story, with short descriptions where pictures carry meaning. 3. A few still illustrations. 4. A link to the final environment. |
| **Primary action**      | Reading.                                                                                                                                                 |
| **Secondary actions**   | Watch the illustrated version, send a light, continue to the world.                                                                                      |
| **Interaction**         | An ordinary scrolling page.                                                                                                                              |
| **Transition**          | A normal page change.                                                                                                                                    |
| **Mobile layout**       | One column, comfortable line length, text at least 18 pixels.                                                                                            |
| **Accessibility**       | Proper headings for each scene. Works without JavaScript. Illustrations are described.                                                                   |
| **Loading**             | Words first. Illustrations load as they are approached.                                                                                                  |
| **Empty**               | Not applicable.                                                                                                                                          |
| **Error**               | Missing illustrations leave their description. The words never depend on them.                                                                           |
| **Success**             | Reaches the end with the same possibilities as someone who watched.                                                                                      |

## Private messages

### P1 Write a message

`/send` · Release: Now

|                         |                                                                                                                                                           |
| ----------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Purpose**             | Help someone say something true to one person.                                                                                                            |
| **Entry condition**     | A landmark, "Send one back", S1 or the menu.                                                                                                              |
| **Visitor's situation** | May be emotional, unsure what to say, or in a hurry on Christmas morning.                                                                                 |
| **Content, in order**   | 1. "A **private** message for someone". 2. To. 3. Message. 4. "Not sure how to start?" 5. From. 6. Preview button.                                        |
| **Primary action**      | "See how it looks".                                                                                                                                       |
| **Secondary actions**   | Prompts, clear, menu.                                                                                                                                     |
| **Interaction**         | The draft is saved in this tab as they type. Choosing a prompt adds an editable opening line and never replaces text. The counter appears near the limit. |
| **Transition**          | The words move onto the card in P2.                                                                                                                       |
| **Mobile layout**       | To and message share the first view. The button stays above the keyboard. Text is at least 16 pixels, so phones do not zoom in.                           |
| **Accessibility**       | Every field has a visible label and says if it is optional. The remaining count is announced at 80%, at the limit and when over, not on every key.        |
| **Loading**             | Appears at once. No artwork is needed before typing.                                                                                                      |
| **Empty**               | Fields are empty with no grey sample text that could be mistaken for content. From "Send one back", only To is filled.                                    |
| **Error**               | As in the [matrix](INTERACTION_MATRIX.md#writing-and-checking). Text is always kept. After 14 January: "Sending has closed for this season."              |
| **Success**             | Moves to P2 with everything intact.                                                                                                                       |

### P2 Choose a style and preview

`/send`, second step · Release: Now

|                         |                                                                                                                                             |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| **Purpose**             | Show exactly what will arrive, and decide whether to send it.                                                                               |
| **Entry condition**     | A valid message from P1.                                                                                                                    |
| **Visitor's situation** | Checking, imagining the other person reading it.                                                                                            |
| **Content, in order**   | 1. The card. 2. Three styles. 3. The privacy sentence. 4. Create private link. 5. Download card.                                            |
| **Primary action**      | "Create private link".                                                                                                                      |
| **Secondary actions**   | Change the words, choose a style, preview the opening, download the card without creating a link.                                           |
| **Interaction**         | Changing style updates the card at once. The card image is prepared quietly in the background.                                              |
| **Transition**          | The card settles into its envelope while the link is created.                                                                               |
| **Mobile layout**       | Card at full width, then styles in one row. The privacy sentence and the button stay together, so neither is seen without the other.        |
| **Accessibility**       | Styles are a labelled set of choices, described in words. The card's text is real text. The privacy sentence is linked to the button.       |
| **Loading**             | Creating takes up to a few seconds: "Making your link". The button cannot be pressed twice.                                                 |
| **Empty**               | Not applicable: it cannot be reached without a message.                                                                                     |
| **Error**               | "We couldn't make the link. Your words are safe here." with Try again. Retrying never makes two messages. The card can still be downloaded. |
| **Success**             | Moves to P3.                                                                                                                                |

### P3 Ready to share

`/send`, third step · Release: Now

|                         |                                                                                                                                                                                 |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Purpose**             | Put the link in the sender's hands.                                                                                                                                             |
| **Entry condition**     | A link has been created.                                                                                                                                                        |
| **Visitor's situation** | Pleased, wants to send it now.                                                                                                                                                  |
| **Content, in order**   | 1. "Your light is ready." 2. Share controls. 3. The link. 4. "It stays on until 31 January." 5. Download card. 6. How to take it back. 7. Make another, or return to the story. |
| **Primary action**      | The device's share menu on phones. Copy on desktop.                                                                                                                             |
| **Secondary actions**   | WhatsApp, the other of share or copy, download card, see it as they will, save a take-back link.                                                                                |
| **Interaction**         | Every control can be used repeatedly. Wording never claims that it was sent.                                                                                                    |
| **Transition**          | The envelope rests, lit. Nothing else moves.                                                                                                                                    |
| **Mobile layout**       | Share and WhatsApp are full width at the top. The take-back link is lower down, visually separate and differently worded, so it is not sent by mistake.                         |
| **Accessibility**       | Focus moves to the heading. Results such as "Copied" are announced. The link can be selected as text.                                                                           |
| **Loading**             | None. Everything needed is already here.                                                                                                                                        |
| **Empty**               | Not applicable.                                                                                                                                                                 |
| **Error**               | Sharing failures are listed in the [matrix](INTERACTION_MATRIX.md#sharing). If this browser cannot remember anything, the take-back link moves up with an explanation.          |
| **Success**             | The sender has the link, and it is listed in Yours.                                                                                                                             |

### P4 The envelope

`/m/[token]` · Release: Now

|                         |                                                                                                                                                          |
| ----------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Purpose**             | A moment of anticipation, and nothing else.                                                                                                              |
| **Entry condition**     | Opening a private link that is still live.                                                                                                               |
| **Visitor's situation** | May be anywhere, may not know who it is from, may be wary of an unknown link.                                                                            |
| **Content, in order**   | 1. The envelope. 2. "For Ada", or "For you". 3. Open. Menu, sound and pause at their quietest.                                                           |
| **Primary action**      | "Open".                                                                                                                                                  |
| **Secondary actions**   | None on the page itself. "What is this?" is in the menu, for the wary.                                                                                   |
| **Interaction**         | A tap anywhere on the envelope, or Enter. The message is requested only now.                                                                             |
| **Transition**          | Opens for up to 3 seconds. A second tap finishes it. With calm motion, a fade.                                                                           |
| **Mobile layout**       | The envelope fills the middle of the screen. Works in the browsers inside chat apps, with their bars showing.                                            |
| **Accessibility**       | The envelope is one button named "A message for Ada. Open". The To name is added after the page loads, so it is never in the preview or first page sent. |
| **Loading**             | The envelope is visible within 2.5 seconds on ordinary 4G. If the message takes over a second, the envelope stays half open and glows.                   |
| **Empty**               | With no To name: "For you".                                                                                                                              |
| **Error**               | No connection: "We couldn't reach it. Your message is still there." with Try again. If it is no longer live, P6.                                         |
| **Success**             | The message is open: P5.                                                                                                                                 |

### P5 The message

`/m/[token]`, opened · Release: Now

|                         |                                                                                                                                                 |
| ----------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| **Purpose**             | Let one person read what another wrote for them.                                                                                                |
| **Entry condition**     | Opening the envelope.                                                                                                                           |
| **Visitor's situation** | Feeling something. This is the heart of the product.                                                                                            |
| **Content, in order**   | The [fixed receiving order](EXPERIENCE_AND_UX_BLUEPRINT.md#the-receiving-order): message, From, quiet space, then everything else.              |
| **Primary action**      | Reading. Further down, "Send one back" or "Send a light to someone".                                                                            |
| **Secondary actions**   | See where this light came from. Keep the card. The Wall, if open. Report.                                                                       |
| **Interaction**         | An ordinary scrolling page. Nothing appears on a timer or covers the words.                                                                     |
| **Transition**          | To the story: the light travels with them. To P1: an ordinary change.                                                                           |
| **Mobile layout**       | Only the message and From name are in the first view, unless the message is long. At least 18 pixel text. Invitations are below the first view. |
| **Accessibility**       | Focus moves to the start of the message. The words are real text, can be enlarged and selected, and follow their own writing direction.         |
| **Loading**             | Covered by the envelope in P4.                                                                                                                  |
| **Empty**               | With no From name, nothing is shown in its place. We do not invent a sender.                                                                    |
| **Error**               | If "Keep the card" fails, the message itself is unaffected.                                                                                     |
| **Success**             | They have read it. Everything after that is optional.                                                                                           |

### P6 This light is no longer on

`/m/[token]`, unavailable · Release: Now

|                         |                                                                                                                                                                             |
| ----------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Purpose**             | Be kind and useful when a message cannot be shown.                                                                                                                          |
| **Entry condition**     | The link has ended, was taken back or removed, or never existed.                                                                                                            |
| **Visitor's situation** | Disappointed, perhaps worried they did something wrong.                                                                                                                     |
| **Content, in order**   | 1. "This light is no longer on." 2. "It may have been taken back, or reached the end of the season. If you copied the link, check that all of it is there." 3. Two choices. |
| **Primary action**      | "See the story".                                                                                                                                                            |
| **Secondary actions**   | Send a light to someone.                                                                                                                                                    |
| **Interaction**         | A simple page. The same for every cause (D21).                                                                                                                              |
| **Transition**          | A fade. No envelope is shown first, unless the message ended while one was open.                                                                                            |
| **Mobile layout**       | One column, centred in the screen, both choices within thumb reach.                                                                                                         |
| **Accessibility**       | The heading states the situation. The page also reports "not found" to browsers and robots.                                                                                 |
| **Loading**             | None.                                                                                                                                                                       |
| **Empty**               | Not applicable.                                                                                                                                                             |
| **Error**               | A connection problem is never shown as this page.                                                                                                                           |
| **Success**             | They understand it is not their fault, and know to ask the sender.                                                                                                          |

## The Wall

### W1 The sky

`/lights` · Release: Wall

|                         |                                                                                                                                                                                    |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Purpose**             | Let people wander among things strangers have said.                                                                                                                                |
| **Entry condition**     | The final environment, S1, a message, the menu or a direct link.                                                                                                                   |
| **Visitor's situation** | Curious. May have no idea what this is.                                                                                                                                            |
| **Content, in order**   | 1. The sky. 2. One sentence of introduction. 3. "Show me a light". 4. Themes. 5. Add a light. 6. Read them as pages. 7. Return to the story's world.                               |
| **Primary action**      | Touching a light.                                                                                                                                                                  |
| **Secondary actions**   | Show me a light, themes, another part of the sky, add, read as pages, return.                                                                                                      |
| **Interaction**         | Drag, swipe or arrow keys move the sky. Themes dim the others.                                                                                                                     |
| **Transition**          | Arriving from the world, the view lifts up to the sky.                                                                                                                             |
| **Mobile layout**       | The sky fills the screen. "Show me a light" at the bottom centre, with themes in one row that scrolls sideways and shows that there are more.                                      |
| **Accessibility**       | The sky is one keyboard stop, with arrows between lights. Each light is announced by theme, "Grateful, light 3 of 40". "Read them as pages" comes before the sky in reading order. |
| **Loading**             | The empty night first, then lights appear together. No counter.                                                                                                                    |
| **Empty**               | A theme with none: "No lights here yet." with "Add one" and "All". The Wall does not open with fewer than 12.                                                                      |
| **Error**               | "We can't see the lights just now." Try again, or return to the world.                                                                                                             |
| **Success**             | A light opens in W2.                                                                                                                                                               |

### W2 Reading a light

`/lights`, light open · Release: Wall

|                         |                                                                                                                                   |
| ----------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| **Purpose**             | Give one stranger's words full attention.                                                                                         |
| **Entry condition**     | Choosing a light, "Show me a light" or Next.                                                                                      |
| **Visitor's situation** | Quiet attention.                                                                                                                  |
| **Content, in order**   | 1. The words. 2. Chosen name or "Someone". 3. Theme. 4. Next and close. 5. Report, small but always visible.                      |
| **Primary action**      | Reading, then "Next light".                                                                                                       |
| **Secondary actions**   | Close, report. On Missing lights: "Need someone to talk to?"                                                                      |
| **Interaction**         | Next goes to a nearby unread light, within the chosen theme.                                                                      |
| **Transition**          | The light comes closer. On closing, it goes back to its place.                                                                    |
| **Mobile layout**       | A panel from the bottom, up to two thirds of the height, with the sky still visible above. Swiping is not needed to close it.     |
| **Accessibility**       | Focus moves into the panel and returns to the same light on closing. Escape closes. The words follow their own writing direction. |
| **Loading**             | Already loaded with the sky.                                                                                                      |
| **Empty**               | When all are read: "You've read every light here tonight."                                                                        |
| **Error**               | If it cannot be shown: "This one has gone out." and Next.                                                                         |
| **Success**             | They have read it. Nothing is counted or shown to anyone.                                                                         |

### W3 Lights as pages

`/lights/read` · Release: Wall

|                         |                                                                                                                       |
| ----------------------- | --------------------------------------------------------------------------------------------------------------------- |
| **Purpose**             | The same lights for anyone who would rather read than explore.                                                        |
| **Entry condition**     | W1 or the menu. A full alternative, not a lesser version.                                                             |
| **Visitor's situation** | May use a screen reader, keyboard or weak phone, or prefer text.                                                      |
| **Content, in order**   | 1. Heading and one sentence. 2. Themes. 3. Twenty lights as text. 4. Page numbers. 5. Add a light, return to the sky. |
| **Primary action**      | Reading.                                                                                                              |
| **Secondary actions**   | Choose a theme, change page, report any light, add one.                                                               |
| **Interaction**         | Ordinary page with numbered pages. Order is random but fixed for the visit.                                           |
| **Transition**          | Normal page change.                                                                                                   |
| **Mobile layout**       | One column with generous space between lights. Not styled as cards in a feed.                                         |
| **Accessibility**       | A proper list. Each light's report button names the light it belongs to. Works without JavaScript.                    |
| **Loading**             | Text arrives with the page.                                                                                           |
| **Empty**               | As W1.                                                                                                                |
| **Error**               | As W1.                                                                                                                |
| **Success**             | They can read everything that the sky offers.                                                                         |

### W4 Write for the Wall

`/lights/add` · Release: Wall

|                         |                                                                                                                                                                               |
| ----------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Purpose**             | Help someone leave something for strangers, knowing it is public.                                                                                                             |
| **Entry condition**     | "Add a light" on W1 or W3.                                                                                                                                                    |
| **Visitor's situation** | Generous, perhaps grieving, perhaps a child.                                                                                                                                  |
| **Content, in order**   | 1. "A **public** light for the Wall". 2. Theme. 3. Words. 4. Chosen name, optional. 5. What to leave out. 6. Languages reviewed. 7. Public notice. 8. One agreement. 9. Send. |
| **Primary action**      | "Send for review".                                                                                                                                                            |
| **Secondary actions**   | Cancel, menu, "Need someone to talk to?"                                                                                                                                      |
| **Interaction**         | Choosing a theme changes the question above the words. Possible personal details give a warning during a pause in typing.                                                     |
| **Transition**          | After sending, the light rises and waits, dimmer than the others.                                                                                                             |
| **Mobile layout**       | One scrolling page. Notice, agreement and button stay together. Looks clearly different from P1.                                                                              |
| **Accessibility**       | Labels are visible. The agreement is an ordinary checkbox, never ticked in advance. Any bot check needs a route that does not rely on sight or hearing.                       |
| **Loading**             | Appears at once. Sending shows "Sending".                                                                                                                                     |
| **Empty**               | No sample messages, which would steer people and could be mistaken for real ones.                                                                                             |
| **Error**               | Listed in the [matrix](INTERACTION_MATRIX.md#writing-and-checking). When paused: "The Wall is resting. Please come back soon." The words are kept.                            |
| **Success**             | Moves to W5.                                                                                                                                                                  |

### W5 Received

`/lights/add`, sent · Release: Wall

|                         |                                                                                                                                                        |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Purpose**             | Thank them honestly and explain what happens next.                                                                                                     |
| **Entry condition**     | A contribution has been accepted for review.                                                                                                           |
| **Visitor's situation** | May feel exposed, or expect to see it immediately.                                                                                                     |
| **Content, in order**   | 1. "Thank you. A person will read this before it appears." 2. "It can take a day or two." 3. Where to check or take it back. 4. Help link for Missing. |
| **Primary action**      | "Back to the sky".                                                                                                                                     |
| **Secondary actions**   | See it in Yours, return to the story's world.                                                                                                          |
| **Interaction**         | A simple page. Does not suggest adding another.                                                                                                        |
| **Transition**          | The waiting light settles at the edge of the sky.                                                                                                      |
| **Mobile layout**       | One column, choices within thumb reach.                                                                                                                |
| **Accessibility**       | Focus moves to the thank-you heading.                                                                                                                  |
| **Loading**             | None.                                                                                                                                                  |
| **Empty**               | Not applicable.                                                                                                                                        |
| **Error**               | If this browser cannot remember it, a take-back link is offered with an explanation.                                                                   |
| **Success**             | They know it is not public yet, and how to withdraw it.                                                                                                |

### W6 Report

Panel on W2, W3 and P5 · Release: Now

|                         |                                                                                          |
| ----------------------- | ---------------------------------------------------------------------------------------- |
| **Purpose**             | Make it easy to flag something harmful.                                                  |
| **Entry condition**     | Pressing Report on a light or private message.                                           |
| **Visitor's situation** | Upset, or looking after others.                                                          |
| **Content, in order**   | 1. What happens next. 2. Reasons. 3. Send report. 4. Help link.                          |
| **Primary action**      | "Send report".                                                                           |
| **Secondary actions**   | Cancel.                                                                                  |
| **Interaction**         | Choose one reason. No typing is required or offered, so nobody has to describe it.       |
| **Transition**          | Opens over the page and closes back to it.                                               |
| **Mobile layout**       | Panel from the bottom. Large choices.                                                    |
| **Accessibility**       | Focus stays in the panel and returns afterwards. Reasons are an ordinary set of choices. |
| **Loading**             | "Sending".                                                                               |
| **Empty**               | Not applicable.                                                                          |
| **Error**               | "We couldn't send that. Please try again, or email us." with the address.                |
| **Success**             | "Thank you. It's hidden now." Details in the [matrix](INTERACTION_MATRIX.md#reporting).  |

## Shared screens

### G1 Menu and settings

Panel on every page · Release: Now

|                         |                                                                                                                                              |
| ----------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| **Purpose**             | Always know where you are, and how to get elsewhere.                                                                                         |
| **Entry condition**     | Pressing Menu.                                                                                                                               |
| **Visitor's situation** | Lost, finished, or needs a setting.                                                                                                          |
| **Content, in order**   | 1. Places, with the current one marked. 2. Sound and calm motion. 3. Story in words. 4. Yours, About, Privacy. 5. "Need someone to talk to?" |
| **Primary action**      | Choosing a place.                                                                                                                            |
| **Secondary actions**   | Settings, close.                                                                                                                             |
| **Interaction**         | The story pauses while it is open. Settings apply at once.                                                                                   |
| **Transition**          | Appears quickly from the side of its button. Instant with calm motion.                                                                       |
| **Mobile layout**       | Full screen with large rows. Close is in the same place as Menu.                                                                             |
| **Accessibility**       | Focus stays inside while open and returns to Menu. Escape closes. The current place is stated in words.                                      |
| **Loading**             | None: it is part of every page.                                                                                                              |
| **Empty**               | With the Wall closed, its row is absent.                                                                                                     |
| **Error**               | Not applicable.                                                                                                                              |
| **Success**             | The visitor is where they wanted to be, with their place in the story kept.                                                                  |

### G2 Yours

`/yours` · Release: Now

|                         |                                                                                                                                                             |
| ----------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Purpose**             | See and take back what was made on this device.                                                                                                             |
| **Entry condition**     | The menu, P3 or W5.                                                                                                                                         |
| **Visitor's situation** | Checking, regretting, or wanting the link again.                                                                                                            |
| **Content, in order**   | 1. "Only this device knows about these." 2. **Private messages**: To name and date. 3. **Lights for the Wall**: first words and status. 4. Clear this list. |
| **Primary action**      | Opening one of them.                                                                                                                                        |
| **Secondary actions**   | Copy its link, take it back, clear the list.                                                                                                                |
| **Interaction**         | Private and public are two separate headed sections and are never mixed. Clearing the list warns that it does not delete the messages themselves.           |
| **Transition**          | Plain page.                                                                                                                                                 |
| **Mobile layout**       | One column. Each item has its own large controls.                                                                                                           |
| **Accessibility**       | Headings and lists. Every button names its item: "Take back message for Ada".                                                                               |
| **Loading**             | The list appears at once. Wall status fills in afterwards.                                                                                                  |
| **Empty**               | "Nothing here yet. Things you make on this device will appear here." Adds that a browser can clear this list by itself.                                     |
| **Error**               | If status cannot be checked: "We can't check just now". Take back remains available.                                                                        |
| **Success**             | An item is copied or taken back, as confirmed by the server.                                                                                                |

### G3 Take back

`/take-back` · Release: Now

|                         |                                                                                                        |
| ----------------------- | ------------------------------------------------------------------------------------------------------ |
| **Purpose**             | Delete without an account.                                                                             |
| **Entry condition**     | Yours, or a saved take-back link.                                                                      |
| **Visitor's situation** | May be anxious. Must not be rushed or misled.                                                          |
| **Content, in order**   | 1. What this is: a private message or a Wall light, and its date. 2. What will happen. 3. Two buttons. |
| **Primary action**      | "Take it back".                                                                                        |
| **Secondary actions**   | "Keep it".                                                                                             |
| **Interaction**         | Arriving deletes nothing. The second press does.                                                       |
| **Transition**          | Plain page. The light goes out on success.                                                             |
| **Mobile layout**       | Buttons are well separated, with Keep first within reach.                                              |
| **Accessibility**       | Focus starts on the heading. The destructive button is not focused by default.                         |
| **Loading**             | "Checking", then "Taking it back".                                                                     |
| **Empty**               | Opened without a key: explains where to find a take-back link and gives the contact email.             |
| **Error**               | "It's still on. Please try again." Never claims success in doubt.                                      |
| **Success**             | "It's no longer on." If something was already gone, says so.                                           |

### G4 Privacy

`/privacy` · Release: Now

|                         |                                                                                                                                                                                                         |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Purpose**             | Explain in plain words what happens to what people write.                                                                                                                                               |
| **Entry condition**     | The menu, or links beside every privacy sentence.                                                                                                                                                       |
| **Visitor's situation** | Deciding whether to trust this.                                                                                                                                                                         |
| **Content, in order**   | 1. The short version: the [promises](PRIVACY_AND_DATA_FLOWS.md#promises-to-visitors). 2. What is kept and for how long. 3. Wall rules. 4. Who is responsible and how to reach them. 5. The full notice. |
| **Primary action**      | Reading.                                                                                                                                                                                                |
| **Secondary actions**   | Go to Yours, contact.                                                                                                                                                                                   |
| **Interaction**         | Ordinary page.                                                                                                                                                                                          |
| **Transition**          | Normal page change. Opens without losing a draft.                                                                                                                                                       |
| **Mobile layout**       | One column, with a list of contents.                                                                                                                                                                    |
| **Accessibility**       | Proper headings. Written to be understood by a 12-year-old. Works without JavaScript.                                                                                                                   |
| **Loading**             | Text arrives with the page.                                                                                                                                                                             |
| **Empty**               | Must not launch with gaps: depends on U4, U5 and U9.                                                                                                                                                    |
| **Error**               | Not applicable.                                                                                                                                                                                         |
| **Success**             | They can answer: who can see this, and how do I delete it?                                                                                                                                              |

### G5 About and help

`/about` · Release: Now

|                         |                                                                                                           |
| ----------------------- | --------------------------------------------------------------------------------------------------------- |
| **Purpose**             | Say who made this and offer help.                                                                         |
| **Entry condition**     | The menu, or "Need someone to talk to?", which goes straight to that section.                             |
| **Visitor's situation** | Curious, stuck, or struggling.                                                                            |
| **Content, in order**   | 1. What this is. 2. Who made it, and credits. 3. Common questions. 4. **Someone to talk to**. 5. Contact. |
| **Primary action**      | Depends on why they came.                                                                                 |
| **Secondary actions**   | Read the story, contact.                                                                                  |
| **Interaction**         | Ordinary page. The support section has its own address.                                                   |
| **Transition**          | Normal page change.                                                                                       |
| **Mobile layout**       | One column. Contents at the top.                                                                          |
| **Accessibility**       | Links that leave the site say so. Works without JavaScript.                                               |
| **Loading**             | Text arrives with the page.                                                                               |
| **Empty**               | Not applicable.                                                                                           |
| **Error**               | Contact is an ordinary email address, so there is no form to fail.                                        |
| **Success**             | They found the answer, or someone to talk to.                                                             |

### G6 Something is missing

Unknown address, or a serious fault · Release: Now

|                         |                                                                                        |
| ----------------------- | -------------------------------------------------------------------------------------- |
| **Purpose**             | Recover without blame.                                                                 |
| **Entry condition**     | A wrong address, a server fault, or no connection.                                     |
| **Visitor's situation** | Confused.                                                                              |
| **Content, in order**   | 1. What happened, in one sentence. 2. What to do.                                      |
| **Primary action**      | Not found: "Go to the beginning". Fault or offline: "Try again".                       |
| **Secondary actions**   | Read the story in words, menu.                                                         |
| **Interaction**         | Three versions: not found, our fault, no connection. They never use the wording of P6. |
| **Transition**          | None.                                                                                  |
| **Mobile layout**       | One column, centred.                                                                   |
| **Accessibility**       | The heading states the problem. The page title does too.                               |
| **Loading**             | Must work when nothing else does, so it uses no artwork that has to be loaded.         |
| **Empty**               | Not applicable.                                                                        |
| **Error**               | If trying again fails twice, suggests coming back later. Drafts remain in the tab.     |
| **Success**             | They are back where they wanted to be.                                                 |

## For keepers

### K1 Review desk

`/keeper` · Release: Now for reports; Wall for submissions

|                         |                                                                                                                                                                    |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Purpose**             | Let a tired person make careful decisions quickly on a phone.                                                                                                      |
| **Entry condition**     | A listed keeper signs in with a second step.                                                                                                                       |
| **Visitor's situation** | Possibly alone, late, reading distressing things.                                                                                                                  |
| **Content, in order**   | 1. Reports, then waiting lights, oldest first. 2. One item at a time: words, name, theme, warnings. 3. Decision. 4. Switches: pause contributions, close the Wall. |
| **Primary action**      | Reports: "No problem". Submissions: "Approve".                                                                                                                     |
| **Secondary actions**   | Decline or remove, leave for later, see the rules.                                                                                                                 |
| **Interaction**         | Declining needs a reason from a short list. The last decision can be undone for a minute. An approved light appears only after that minute.                        |
| **Transition**          | The next item appears after each decision.                                                                                                                         |
| **Mobile layout**       | Designed for a phone first. Approve and Decline are far apart.                                                                                                     |
| **Accessibility**       | Full keyboard use. Decisions are stated in words, not only by colour.                                                                                              |
| **Loading**             | "Loading the next one".                                                                                                                                            |
| **Empty**               | "Nothing is waiting. Thank you."                                                                                                                                   |
| **Error**               | A decision that was not saved says so and stays on screen. Two keepers cannot decide the same item.                                                                |
| **Success**             | The decision is recorded, without the text. A private message opens only if it was reported.                                                                       |
