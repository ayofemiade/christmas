# Interaction matrix

What every input does, what responds, and what happens when something fails. Screen codes refer to [SCREEN_INVENTORY.md](SCREEN_INVENTORY.md).

## Rules for every interaction

1. Something visible responds within a tenth of a second, even if the result takes longer.
2. Every gesture has an equal alternative using a single tap and the keyboard.
3. Nothing important depends on hovering, shaking, tilting or pressing hard.
4. Anything that deletes or publishes takes a deliberate second step.
5. Focus is always visible and always goes somewhere sensible.

## Inputs by context

| Input                            | Story (S2)                                                      | Final environment (S4)         | Envelope (P4)            | Wall (W1)                         | Forms                             |
| -------------------------------- | --------------------------------------------------------------- | ------------------------------ | ------------------------ | --------------------------------- | --------------------------------- |
| **Tap Continue or main control** | Finish the movement, or go to the next beat                     | Follow the chosen landmark     | Open                     | Open the light                    | Submit that step                  |
| **Tap the picture**              | Nothing, unless it holds a moment to take part                  | Landmarks only                 | The whole envelope opens | Lights only                       | Not applicable                    |
| **Swipe left or right**          | Next or previous beat                                           | Nothing                        | Nothing                  | Moves the sky                     | Nothing                           |
| **Swipe up, or scroll**          | Continue brightens with a hint. Does not advance                | Nothing                        | Nothing                  | Nothing; the page does not scroll | Scrolls normally                  |
| **Hold**                         | Only where a moment uses it                                     | Nothing                        | Nothing                  | Nothing                           | Normal text selection             |
| **Drag**                         | Only where a moment uses it                                     | Nothing                        | Nothing                  | Moves the sky                     | Normal                            |
| **Pinch to zoom**                | Browser zoom, never blocked                                     | The same                       | The same                 | The same                          | The same                          |
| **Space or Enter**               | Continue                                                        | Activates the focused landmark | Open                     | Opens the focused light           | Normal                            |
| **Right or left arrow**          | Next or previous beat                                           | Moves between landmarks        | Nothing                  | Moves between lights              | Moves the text cursor             |
| **Up or down arrow**             | Scrolls long text                                               | Moves between landmarks        | Scrolls                  | Moves between lights              | Normal                            |
| **Escape**                       | Closes the menu if open. Never leaves the story                 | Closes a panel                 | Nothing                  | Closes the open light             | Closes a panel. Never clears text |
| **M, S, P**                      | Not used. Single-letter shortcuts clash with assistive software |                                |                          |                                   |                                   |

Swipes that begin at the very edge of the screen belong to the phone and are left alone.

## Back and forward in the browser

| Where                        | Back goes to                                           | Notes                                                              |
| ---------------------------- | ------------------------------------------------------ | ------------------------------------------------------------------ |
| Any story scene              | The page before the story                              | The place is saved (D6)                                            |
| Final environment            | The page before it, usually the story at its last beat |                                                                    |
| P2 preview                   | P1, with everything intact                             |                                                                    |
| P3 ready to share            | P1 with an empty page                                  | Must never create a second message or show the old draft as unsent |
| P5 message                   | P4 envelope                                            | Forward opens the message again                                    |
| Story entered from a message | The message                                            |                                                                    |
| Open light on the Wall       | The sky, with focus on that light                      |                                                                    |
| Menu open                    | Closes the menu                                        |                                                                    |
| W5 received                  | W4, empty                                              | Never submits again                                                |

Refreshing any page is safe. It never sends, creates or deletes anything.

## Story controls

| Control     | When shown           | First press                                      | Pressed again  | If not ready                            |
| ----------- | -------------------- | ------------------------------------------------ | -------------- | --------------------------------------- |
| Continue    | Always               | Finishes the current movement                    | Next beat      | Reads "One moment"                      |
| Back        | From the second beat | Previous beat, already settled                   | Repeats        | Not applicable                          |
| Pause       | Always               | Stops movement and sound                         | Resumes        | Not applicable                          |
| Sound       | When supported       | On or off, with a short fade                     | Switches again | Stays off and says sound is unavailable |
| Scene marks | Always               | Not pressable this year; they show position only | Not applicable | Not applicable                          |

**While paused**, Continue still works and shows each new beat in its settled state. People who cannot tolerate movement can therefore read the whole story paused.

## Sound

| Event                                  | What happens                                                          |
| -------------------------------------- | --------------------------------------------------------------------- |
| Begin with sound                       | Fades in over a second or two                                         |
| Begin quietly                          | No sound is downloaded. Captions appear as normal                     |
| Message page                           | Off until turned on                                                   |
| Tab hidden, call arrives, screen locks | Fades out, resumes on return                                          |
| Phone on silent                        | May be silent. Captions carry every word                              |
| Moving between pages                   | Continues between story and final environment, stops on writing pages |

## Writing and checking

Messages appear when a field is left or a button is pressed, not while someone is still typing. The exception is the Wall's warning about personal details, which appears during a pause in typing.

| Problem                | Where  | Wording, in draft                                                                          |
| ---------------------- | ------ | ------------------------------------------------------------------------------------------ |
| Empty message          | P1, W4 | "Add a few words first."                                                                   |
| Too long               | P1, W4 | "This is 42 characters over. Trim it a little to continue."                                |
| Contains a web address | P1, W4 | "Links can't be included. Please remove it."                                               |
| Phone number or email  | W4     | "This will be public, so please remove the phone number."                                  |
| No theme               | W4     | "Choose what this light is about."                                                         |
| Agreement not ticked   | W4     | "Please confirm you're happy for this to be public."                                       |
| Limit reached          | P2, W4 | "You've made a lot of these today. Your words are safe here. Please try again in an hour." |

All problems are listed together, focus moves to the first, and each is linked to its field. What was typed is always kept.

The button is never greyed out without explanation. It can be pressed, and then explains what is missing.

## Sharing

| Action              | Works                                                                      | Cancelled                                | Fails or is not supported                                                                                    |
| ------------------- | -------------------------------------------------------------------------- | ---------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| **WhatsApp**        | Opens WhatsApp with a short line and the link. The sender picks the person | They return to P3. Nothing is said       | If nothing opens, P3 still shows the link and copy button                                                    |
| **Device share**    | Opens the phone's own menu                                                 | Not treated as an error. Nothing is said | Control is hidden where unsupported. On failure: "That didn't work. You can copy the link instead."          |
| **Copy link**       | "Copied", shown and announced                                              | Not applicable                           | The link appears selected: "Press and hold to copy"                                                          |
| **Download card**   | The image saves, or opens the device's share menu with the image           | Nothing is said                          | "We couldn't make the image here. Your link still works." Offers the image to press and hold, if it was made |
| **Share the story** | Shares the opening address                                                 | The same                                 | The same as Copy link                                                                                        |

The text placed in WhatsApp is neutral: "I left a light on for you" and the link. It does not include names or the message, and can be edited before sending.

We never say "Sent". We only know that the share menu opened.

## Deleting

| Step         | What happens                                                                             |
| ------------ | ---------------------------------------------------------------------------------------- |
| 1            | "Take back" under Yours, or a take-back link                                             |
| 2            | States exactly what will happen: "The link will stop working. This can't be undone."     |
| 3            | "Take it back" or "Keep it"                                                              |
| 4            | "Done. It's no longer on."                                                               |
| Fails        | "We couldn't reach our server, so it's still on. Please try again." Never claims success |
| Already gone | "This has already been taken back."                                                      |

A take-back link only opens a page. It never deletes by itself, because chat robots open links.

## Reporting

|               | Private message (P5)                                              | Wall light (W2)                                                           |
| ------------- | ----------------------------------------------------------------- | ------------------------------------------------------------------------- |
| Reasons       | Unkind or threatening. Contains something illegal. Something else | Unkind. Shares personal details. Someone may be in danger. Something else |
| Told first    | "A person on our team will read this message."                    | "A person will look at this light again."                                 |
| Straight away | Hidden on this device                                             | Hidden from everyone, unless already confirmed                            |
| Afterwards    | Offers the help link                                              | Offers the help link and the next light                                   |
| Outcome       | Not reported back, as we hold no contact details                  | The same                                                                  |

## Movement

| Situation            | Full movement                     | Calm motion                                    |
| -------------------- | --------------------------------- | ---------------------------------------------- |
| Between beats        | Drawn movement                    | Soft fade                                      |
| Between scenes       | One picture travels into the next | Fade through the paper colour                  |
| Envelope             | Opens, up to 3 seconds            | Fades to the message                           |
| Message to story     | The light travels                 | The light stays still while the scene fades in |
| Final environment    | Weather, light, small life        | Still picture                                  |
| The sky              | Slow drift, gentle glow           | Still, steady lights                           |
| Buttons and panels   | Short movement                    | Instant or fade                                |
| Moments to take part | Responds to touch                 | The finished picture fades in                  |

## Announcements for screen readers

| Event                 | Announced                                                 |
| --------------------- | --------------------------------------------------------- |
| New scene             | "Scene 2 of 5", the picture's description, then the words |
| New beat              | The new words only                                        |
| Envelope              | "A message for Ada. Open, button"                         |
| Message open          | Focus moves to the start of the message                   |
| Copy, save, take back | The result, without moving focus                          |
| Error                 | The message, with focus on the first problem              |
| Light opened          | Its words, then theme and name                            |
| Decorative movement   | Nothing                                                   |
