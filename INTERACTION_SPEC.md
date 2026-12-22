# Interaction specification

> **Replaced in part, 20 December 2026.** The story is now one journey moved by scrolling. Where this document speaks of Continue, Back, progress marks or timed playing, [SCROLL_EXPERIENCE_ARCHITECTURE.md](SCROLL_EXPERIENCE_ARCHITECTURE.md) applies instead. Sound, privacy and wording rules here still stand.

Exactly what happens when a visitor presses, waits, interrupts or goes back during the story.

**Status:** 20 December 2026. Approved by the owner ([C33](PRODUCT_DECISIONS.md#confirmed)). It completes the story parts of the [interaction matrix](INTERACTION_MATRIX.md) and the [blueprint](EXPERIENCE_AND_UX_BLUEPRINT.md). Where this document adds to them, it says **New**. Interface words in quotation marks are drafts.

## Principles

1. **Continue is the only thing anyone has to understand.**
2. One press does one thing.
3. A press is never ignored and never punished.
4. Nothing important can be missed by pressing fast, and nobody has to wait by pressing slowly.
5. The story never goes forward by itself unless the visitor has asked it to.

## Continue

|                                      | Specification                                                                                                                                                                                      |
| ------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Appears**                          | With the first picture. It is there from the first frame to the last                                                                                                                               |
| **Where, wide**                      | Lower right, at least 44 pixels high, 32 pixels from the edges. **In 6.1 and 6.3 the storyboard puts the words at the lower right too.** There the words end at 80% across, so the two never touch |
| **Where, phone**                     | Full width at the bottom, 56 pixels high, above the phone's own safe area. Same place in every beat                                                                                                |
| **Looks like**                       | The word "Continue" on a quiet, solid ground. No icon alone, no arrow that moves                                                                                                                   |
| **While the beat plays**             | Softer. Text contrast still at least 4.5 to 1                                                                                                                                                      |
| **When the beat rests**              | Full strength over 0.4 s, and a thin line draws in beneath the word. It does not pulse, glow or bounce. The line means it is not shown by colour alone                                             |
| **Hover**                            | The line thickens in 0.12 s. Nothing depends on it                                                                                                                                                 |
| **Focus**                            | A 3-pixel ring with a 3-pixel gap, on dark and light pictures                                                                                                                                      |
| **Pressed**                          | Moves down 1 pixel and darkens, within 0.1 s                                                                                                                                                       |
| **Scrolling or swiping up**          | Brightens, with "Tap to continue". Does not advance                                                                                                                                                |
| **In the last beat**                 | The same control in its softest form. Still meets contrast                                                                                                                                         |
| **If the next picture is not ready** | Reads "One moment". After 10 s: "Try again" and "Read the story in words"                                                                                                                          |

### What one press does

| The beat is…              | One press                                                                                                                         |
| ------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| Playing                   | **Finishes it.** See below                                                                                                        |
| At rest                   | Goes to the next beat                                                                                                             |
| Finishing (catching up)   | Jumps straight to the rest                                                                                                        |
| Changing to the next beat | Is remembered as one press, and finishes the new beat as soon as it has begun. A second press during the change does nothing more |
| Paused                    | Goes to the next beat and shows it already at rest                                                                                |
| The last beat, at rest    | Opens the final environment                                                                                                       |

Holding a key down counts once. Swiping left does the same as Continue, swiping right the same as Back.

### Finishing without skipping the story. **New**

The blueprint says a press during movement finishes it at once. In a beat with several pictures, jumping to the last one would lose the story: in 5D somebody would never see the star being hung.

**So finishing shows every key picture that has not been seen yet, for 0.3 s each, then rests.** The first appears within 0.1 s of the press. The longest, 5D, takes 0.9 s. A second press goes straight to the rest.

| Beat               | Key pictures, in order                        | Longest finish |
| ------------------ | --------------------------------------------- | -------------- |
| 1B                 | Tree, bare branch                             | 0.3 s          |
| 1C                 | Bus stopped, Elian clear of it                | 0.3 s          |
| 2A                 | Clara sees him                                | 0              |
| 2B                 | Offered, both holding it, taken               | 0.6 s          |
| 2C                 | The open hand, first fold, half-made star     | 0.6 s          |
| 3A                 | Arthur at the tree, the question              | 0.3 s          |
| 3B                 | Caught, remembering, the two from afar        | 0.6 s          |
| 4A                 | Newcomers, the welcome                        | 0.3 s          |
| 4B                 | Hand at the branch, turned to him             | 0.3 s          |
| 5A                 | Mia looks up, four hands                      | 0.3 s          |
| 5C                 | Elian asks, Arthur nods                       | 0.3 s          |
| 5D                 | Arthur steadies, thread over, star hangs, 5.6 | 0.9 s          |
| 6A                 | Clara, Samuel                                 | 0.3 s          |
| 6C                 | Group, square, town                           | 0.6 s          |
| 1A, 4C, 5B, 6B, 6D | One picture                                   | 0              |

In 5D the star appears still in 5.6 after a finish. The swing is not played late.

### Words

- Captions appear at the moment they are spoken, and **stay until the visitor leaves the beat**.
- **New:** when a beat has two lines, both stay. The earlier one becomes softer but still readable. This settles a conflict: two pictures change by themselves inside 2B, 4A and 6A, and words must never disappear on a timer.
- When a beat is finished early, all its words are shown at once.
- Words in the right order: "Somewhere in the middle of it all stood an old Christmas tree..." and "with one empty branch." join into one sentence on screen.

## The voice when Continue is pressed

| Pressed while…             | The voice                                                                                          |
| -------------------------- | -------------------------------------------------------------------------------------------------- |
| Speaking                   | Fades in 0.15 s and stops. The caption is complete. The line is not finished over the next picture |
| Silent                     | Nothing                                                                                            |
| A second voice would begin | Never happens. One voice at a time                                                                 |

Going Back does not replay the voice. It shows the beat at rest with all its words, as the matrix says. There is no replay control this year.

## Going back, and coming back

|                               |                                                                                                                          |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| **Back**                      | From the second beat. Shows the previous beat at rest. Can be repeated to the beginning                                  |
| **Choosing a scene**          | Not this year. The six marks only show position. This follows the blueprint                                              |
| **The browser's Back button** | Leaves the story. The place is kept                                                                                      |
| **Progress kept**             | On the device only: the beat, whether the story was finished, sound, calm motion. Nothing is sent anywhere               |
| **Returning halfway**         | "Carry on" begins the saved beat from its start, so nobody lands in the middle of a movement. "Start again" is beside it |
| **Returning after the end**   | "Return to the world", with the story available again                                                                    |
| **Seeing it twice**           | Exactly the same. No shortened version, no new details, no reward                                                        |
| **Storage not allowed**       | Everything works. Nothing is remembered                                                                                  |

## Playing straight through

Approved as optional and never the default ([C28](PRODUCT_DECISIONS.md#confirmed)). Its name and place are approved too ([C33](PRODUCT_DECISIONS.md#confirmed)).

|                                            |                                                                                                                          |
| ------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ |
| **Control**                                | One text button beside Pause: "Play it through". It becomes "I'll turn the pages" while playing                          |
| **Why there**                              | It is found by those who want it, and never competes with beginning the story                                            |
| **What it does**                           | Plays the current beat, rests, and goes on by itself                                                                     |
| **The rest between beats**                 | 0.5 s. One second after 3B, 4B, 5B, 5D, 6B and 6C. About 12 s in all, so about 112 s from start to end. The limit is 120 |
| **Waits for the voice**                    | Always. A beat ends when its picture **and** its words have ended, whichever is later                                    |
| **Without sound**                          | Waits for reading: at least 1.2 s plus 0.35 s a word for the beat                                                        |
| **Waits for pictures**                     | Yes. If the next is not ready, it rests where it is                                                                      |
| **Continue while playing**                 | Finishes or advances as usual, and playing goes on                                                                       |
| **Back while playing**                     | Goes back, and **stops** playing. Someone who goes back wants to look                                                    |
| **Pause**                                  | Pauses picture, voice and rest. Resuming carries on from the same instant                                                |
| **Menu opened, page hidden, call arrives** | Pauses. When they return it waits for a press, in case they missed something                                             |
| **Last beat**                              | Stops at the invitation and stays. It never opens the final environment                                                  |
| **Remembered next time?**                  | No. Every visit begins with the visitor in charge                                                                        |
| **Reduced motion**                         | Available, with fades between stills                                                                                     |

## Sound controls

|                            |                                                                                                                                                   |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Offered**                | Once, at the beginning: "Begin with sound" or "Begin quietly", equal in size                                                                      |
| **Control**                | Always in the corner. Says "Sound on" or "Sound off" in words as well as a picture                                                                |
| **Turning off**            | Fades in 0.2 s. The story does not change speed                                                                                                   |
| **Turning on halfway**     | Music and ambience fade in over 0.8 s. The voice starts with the next line, never halfway through one                                             |
| **Separate volumes**       | Not this year. The balance is fixed so the voice is always clear ([levels](AUDIO_DIRECTION.md#levels)). The device's own buttons set the loudness |
| **Remembered**             | On or off is remembered, but browsers still need a press before any sound. The button then reads "Carry on with sound"                            |
| **Blocked or unsupported** | The control says "Sound isn't available here". The story goes on                                                                                  |
| **One sound missing**      | That sound is skipped. The caption carries the words                                                                                              |
| **Phone on silent**        | May be silent. Nothing is lost                                                                                                                    |

## Progress

Six small marks, one for each scene. The current one is longer, finished ones are filled. They change by shape as well as colour and are not pressable. Their text reads "Scene 2 of 6". (The blueprint and matrix show "of 5" as an example. There are six.)

There is no percentage, timer or beat counter. A count of 19 would make a story feel like a form.

## Keyboard

| Key                       | Does                                                               |
| ------------------------- | ------------------------------------------------------------------ |
| Space, Enter, right arrow | Continue, when no other control has focus                          |
| Left arrow                | Back                                                               |
| Tab                       | Continue, Back, Play it through, Pause, Sound, Menu. In that order |
| Escape                    | Closes the menu. Never leaves the story                            |
| Up, down                  | Scroll long text when it is enlarged                               |

Space or Enter on a focused button presses that button only. Focus stays on Continue from beat to beat and is never moved by the story.

## For screen readers

- A new scene: its number, one description of the picture, then the words.
- A new beat: the description if the picture changed in meaning, then the words, once, politely.
- Runs, snow, the swing and window lights are silent.
- In 5.3, "There's room for you." is announced once, though it is both on the star and in the caption.
- While the recorded voice plays, the captions are not announced again as they appear, if the visitor has started with sound. This must be tried with real screen-reader users.

## The invitation

1. The pull-back rests. The narration is complete.
2. Continue. Its caption fades. Plain sky for a moment.
3. "Who could use a little light from you?" appears, as text. **It is not a button** and nothing near it looks like one.
4. Everything holds. No hint, arrow, countdown or second prompt, however long they stay.
5. Continue opens the final environment in the same picture.

### What waits beyond it

Design only. Nothing here is built, and the full rules are in the [blueprint](EXPERIENCE_AND_UX_BLUEPRINT.md#the-final-environment) and the [privacy document](PRIVACY_AND_DATA_FLOWS.md).

|                               | How the invitation leads to it                                                                                          |
| ----------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| **A private message or card** | The first landmark, "Send someone a light". It answers the question literally: the visitor has just thought of a person |
| **The Wall of Little Lights** | The second, only if it is open. Every light there has been **reviewed by a person** before anyone sees it               |
| **Story again, or share it**  | The third                                                                                                               |

Private and public are never offered on the same control, and no words pass from one to the other.

## Who is in control

| The visitor decides                                 | The story decides               |
| --------------------------------------------------- | ------------------------------- |
| When each of the 19 beats ends                      | The order                       |
| Whether it plays through, with sound, with movement | What is seen inside a beat      |
| To stop, go back, leave, return                     | That every key picture is shown |

No hidden things to find, no choices that change the story, nothing to tap inside the picture. The approved story has none, and none is added.

## States

| State                       | Continue           | Back                          | Leaves when                                         |
| --------------------------- | ------------------ | ----------------------------- | --------------------------------------------------- |
| **Arriving** (a transition) | Remembered once    | Returns to the beat just left | The transition ends                                 |
| **Playing**                 | Finish             | Previous beat, at rest        | The last event has happened                         |
| **Finishing**               | Jump to rest       | Previous beat                 | The last key picture is shown                       |
| **Resting**                 | Next beat          | Previous beat                 | Pressed, or the rest time ends when playing through |
| **Waiting** for pictures    | Reads "One moment" | Works                         | They arrive, or 10 s pass                           |
| **Ended**                   | Final environment  | Previous beat                 | Pressed                                             |

**Paused** can be added to any state. **The menu** pauses, and puts everything back as it was when closed.

### Interruptions

| What happens                     | Result                                                                                                             |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| Ten quick presses on Continue    | Each does one step: finish, next, finish, next. No beat is skipped without its key pictures, and no voices overlap |
| Continue and Back together       | The first one wins                                                                                                 |
| Page hidden, screen locked, call | Picture and sound stop together. On return, the visitor-led story goes on from the same instant                    |
| Phone turned round               | The same beat, shown at rest in the other framing. Nothing replays                                                 |
| Window resized                   | As above, once resizing stops for 0.3 s                                                                            |
| Motion setting changed midway    | The current beat goes to its rest. The next one uses the new setting                                               |
| Text enlarged                    | Picture shrinks, words grow. Nothing is cut off                                                                    |
| Connection lost                  | Loaded beats go on. Then "One moment", then the words                                                              |
| JavaScript missing               | The opening page offers the story in words                                                                         |

## How to check it

Every row of "What one press does", "Interruptions" and "Keyboard" becomes one automatic test. People must check: thumb reach on a real phone, whether "Play it through" is understood, and whether anyone thinks the invitation is a button.
