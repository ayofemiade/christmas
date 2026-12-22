# User journeys

The three main journeys, the routes between them, and what happens when things do not go to plan. Screen codes such as S1 refer to [SCREEN_INVENTORY.md](SCREEN_INVENTORY.md). Steps marked **(Wall)** exist only when the Wall is open; otherwise they are simply absent.

## Journey A: someone who comes for the story

```mermaid
flowchart TD
  A1[Finds a link or preview] --> A2["S1 Opening"]
  A2 -->|Begin with sound, or quietly| A3["S2 First scene"]
  A2 -->|Read it in words| A4["S5 Story in words"]
  A3 -->|Continue, beat by beat| A5["S2 Later scenes"]
  A5 --> A6["S3 The ending"]
  A4 --> A7["S4 Final environment"]
  A6 -->|The same picture opens out| A7
  A7 -->|Send someone a light| B1["P1 Write a message"]
  A7 -.->|See the Wall| C1["W1 The Wall"]
  A7 -->|Return or share| A8[Share, replay or read]
  A7 -->|Does nothing| A9[The place lives on. Nothing is asked]
```

| Step                                 | What the visitor sees and does                                                                                          | What they should feel | What must be true                                                         |
| ------------------------------------ | ----------------------------------------------------------------------------------------------------------------------- | --------------------- | ------------------------------------------------------------------------- |
| 1. Discovers it                      | A shared link with a title and one illustration                                                                         | Curious               | The preview does not give away the story                                  |
| 2. Arrives (S1)                      | A still picture at once, then gentle movement. The title, one sentence, and two ways to begin                           | Drawn in              | Readable within 2.5 seconds. No pop-up of any kind                        |
| 3. Understands how to enter          | "Begin with sound" and "Begin quietly". Below, smaller: how long it takes, "Read it in words", "Send a light"           | In control            | One tap starts the story                                                  |
| 4. Experiences the story (S2)        | Each beat moves and is spoken and captioned, then rests until Continue. The first scene teaches the control by using it | Absorbed              | No instructions screen                                                    |
| 5. Moves through the world           | Scenes flow into each other at the visitor's pace                                                                       | Present in it         | No interaction is needed                                                  |
| 6. Reaches the ending (S3)           | The final narration, then "Who could use a little light from you?" The picture holds. Silence is allowed                | Moved                 | The approved words are exact. No button or prompt beyond a quiet Continue |
| 7. Enters the final environment (S4) | The same picture opens out. They are still there                                                                        | Not dismissed         | No visible page change                                                    |
| 8. Discovers what is possible        | Three quiet, labelled landmarks. One brightens at a time                                                                | Free                  | Never two prompts together                                                |
| 9. Makes or explores                 | Goes to P1 or **(Wall)** W1                                                                                             | Generous              | Coming back returns to the same place                                     |
| 10. Shares                           | Through the third landmark, or after making something                                                                   | Glad to               | Never required or rewarded                                                |

**Leaving and coming back.** The place is saved after every beat. On return, S1 offers "Carry on" first and "Start again" second. After finishing, S1 offers "Return to the world" first and "Begin again" second.

**After reading in words.** The last paragraph links to the final environment, with the same standing as someone who watched.

## Journey B: someone who receives a message

```mermaid
flowchart TD
  subgraph Sender
    B1["P1 Write"] --> B2["P2 Choose a style and preview"]
    B2 -->|Download card only| B3[Card saved. Nothing sent to us]
    B2 -->|Create private link| B4["P3 Ready to share"]
    B4 --> B5[WhatsApp, device share or copy]
  end
  B5 --> B6[Generic preview in the chat]
  subgraph Recipient
    B6 --> B7["P4 Envelope"]
    B7 -->|Tap to open| B8["P5 The message"]
    B7 -.->|No longer available| B9["P6 This light is no longer on"]
    B8 -->|Continues down the page| B10{What next?}
  end
  B10 -->|Send one back| B1
  B10 -->|See where it came from| B11["S2 Story, from the arriving light"]
  B10 -.-> B12["W1 The Wall"]
  B10 -->|Nothing| B13[Closes it. Complete]
  B9 --> B11
```

### The sender

| Step                | What happens                                                     | Detail that matters                                    |
| ------------------- | ---------------------------------------------------------------- | ------------------------------------------------------ |
| 1. Writes (P1)      | A message, with optional To and From, and optional help starting | "Private" is stated here. Nothing has left the device  |
| 2. Previews (P2)    | Chooses from three styles and sees exactly what will arrive      | Going back keeps everything                            |
| 3. Creates the link | Reads the privacy sentence beside the button and presses Create  | This is the first moment anything is sent              |
| 4. Shares (P3)      | WhatsApp, the device's share menu, copy, or download the card    | "Ready to share", never "Sent", because we cannot know |
| 5. Comes back later | Yours (G2) lists it by To name and date                          | No "seen" status. Take back is here                    |

### The recipient

This is the most important sequence in the product.

| Step                        | On screen                                                                           | Not on screen                                                  |
| --------------------------- | ----------------------------------------------------------------------------------- | -------------------------------------------------------------- |
| 1. In the chat              | "Someone left a light on for you" and one illustration                              | Names, message text, a sales line                              |
| 2. Opens the link (P4)      | An envelope, glowing softly, with "For Ada" if a name was given. One action: "Open" | Logo, menu wording, site description, anything about the story |
| 3. Opens it                 | The envelope opens, no longer than 3 seconds. A second tap finishes it at once      | A loading message, unless it takes over a second               |
| 4. Reads (P5)               | The words, large and calm, then the From name                                       | Any button, prompt or timer near the message                   |
| 5. Stays, or continues down | Quiet space, then "Send one back"                                                   | Anything that slides in or covers the words                    |
| 6. May explore              | "See where this light came from", in a smaller size. Then **(Wall)** a text link    | "Sign up", "Discover more", or any banner                      |

**Send one back** opens P1 with To filled from the sender's From name. The message itself is not copied. The recipient still shares the new link themselves, and P3 says so.

**Entering the story** skips S1. The message's light stays on screen and becomes the first light of scene one. Sound stays off until they turn it on. The browser's Back button returns to the message.

**Opening it again** plays the envelope every time, since it is part of the pleasure, and one tap skips through it.

## Journey C: someone who visits the Wall

This whole journey is **(Wall)**.

```mermaid
flowchart TD
  C1[From the final environment, opening, a message or a direct link] --> C2["W1 The sky"]
  C2 -->|Touches a light| C3["W2 Reads it"]
  C2 -->|Show me a light| C3
  C2 -->|Chooses a theme| C4[Others dim]
  C4 --> C3
  C2 -->|Read them as pages| C5["W3 Pages"]
  C3 -->|Next| C3
  C3 -->|Report| C6["W6 Report"]
  C2 -->|Add a light| C7["W4 Write for the Wall"]
  C7 -->|Send for review| C8["W5 Received"]
  C8 --> C9{A keeper reads it}
  C9 -->|Approved| C10[Shining on the Wall]
  C9 -->|Declined| C11[Told in Yours]
  C2 -->|Return to the story's world| C12["S4 Final environment"]
```

| Step                    | What happens                                                                                                    |
| ----------------------- | --------------------------------------------------------------------------------------------------------------- |
| 1. Discovers it         | The final environment, opening page, a message's last link, the menu, or a shared address                       |
| 2. Understands it       | One sentence: "Every light here was left by someone. Touch one to read it." A direct visitor needs nothing more |
| 3. Sees the messages    | As equal lights in a night sky. No text until one is chosen                                                     |
| 4. Finds one            | By touch, by arrow keys, by "Show me a light", or as pages of text                                              |
| 5. Wanders              | "Next" moves to a nearby light. Nothing repeats until everything has been seen, and then it says so             |
| 6. Chooses a theme      | Others dim. Choosing it again, or "All", restores them                                                          |
| 7. Contributes (W4)     | Picks a theme, writes up to 200 characters, optionally adds a display name, and agrees that it is public        |
| 8. Enters review (W5)   | "Thank you. A person will read this before it appears." No promise about when, beyond "a day or two"            |
| 9. Is published, or not | Status appears under Yours on the same device. An approved light can be found from there                        |
| 10. Returns             | "Return to the story's world" is always available                                                               |

## Routes between journeys

| From            | To                              | How it is offered         | What is carried across       |
| --------------- | ------------------------------- | ------------------------- | ---------------------------- |
| Story ending    | Message                         | First landmark            | Nothing                      |
| Message read    | New message                     | Main action               | The To name only             |
| Message read    | Story                           | Second action             | The light, visually. No data |
| Message created | Story or Wall                   | Small links below sharing | Nothing                      |
| Wall            | Story's world                   | Persistent control        | Nothing                      |
| Wall writing    | Private writing, or the reverse | **Not offered** (D23)     | Nothing, ever                |

## Unusual situations

### Receiving

| Situation                                                                    | What happens                                                                                                 |
| ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| The chat app fetches the link before the person does                         | It gets the generic preview. Nothing is used up                                                              |
| The link was cut short when copied                                           | P6, which suggests asking for the full link again                                                            |
| The message was taken back while the envelope was showing                    | Open leads to P6                                                                                             |
| It is taken back while being read                                            | It stays on that screen until closed                                                                         |
| The connection drops at the moment of opening                                | "We couldn't reach it. Your message is still there." Try again. Never P6, which would wrongly say it is gone |
| It was opened inside a chat or social app's own browser                      | Works in full. If downloading fails, they are advised to open it in their usual browser                      |
| It was sent to a group                                                       | Everyone can open it. The sender was told that anyone with the link can read it                              |
| A child receives it                                                          | Nothing on the page asks them for anything                                                                   |
| It is unkind or threatening                                                  | Report hides it on their screen at once and sends that one message to a keeper                               |
| The recipient is grieving, or the message is from someone who has since died | It reads the same each time until 31 January. The card can be kept. No cheerful text surrounds it            |
| The wrong person receives it                                                 | The sender can take it back. The recipient can close it                                                      |

### Sending

| Situation                                                     | What happens                                                                                                                   |
| ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| The phone rings halfway through writing                       | The draft is still there in that tab                                                                                           |
| The tab is closed before the link is created                  | The draft is lost. Leaving with unsaved words triggers the browser's own warning where supported                               |
| Create is pressed twice, or the connection fails after saving | One message only                                                                                                               |
| The browser is closed before sharing                          | The link is under Yours on that device                                                                                         |
| Storage is blocked or it is a private window                  | P3 explains that this device will not remember it, and puts "Save a take-back link" in view                                    |
| They confuse the two links                                    | The take-back link is labelled, kept away from the share buttons, and opening it shows what it does before anything is deleted |
| They need to send it to 15 relatives                          | Daily limits allow it. One link can also be shared with many people                                                            |
| They paste 3,000 characters                                   | All of it is kept and shown, with the amount to trim. Nothing is cut                                                           |
| They write in Arabic, Yoruba or emoji                         | Displayed correctly, in its natural direction                                                                                  |
| It is 15 January                                              | P1 says that sending has closed for this season. The story remains open                                                        |

### The Wall

| Situation                                    | What happens                                                                                         |
| -------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| A light is removed while someone reads it    | It stays until they close it, then is gone                                                           |
| Someone submits a private message by mistake | It is waiting, not public. They can take it back at once, and a keeper would decline it              |
| Keepers are overwhelmed or asleep            | Waiting lights simply wait. Contributions pause when more than 150 are waiting                       |
| A wave of abuse arrives                      | Contributions are paused, or the whole Wall is switched off, without affecting messages or the story |
| Someone writes about a person they have lost | Welcomed. A keeper does not decline sadness                                                          |
| Someone appears to be in danger              | See [the privacy document](PRIVACY_AND_DATA_FLOWS.md#when-someone-may-be-in-danger)                  |
| A child under 13 tries to contribute         | The page says it is for ages 13 and over, and suggests making a card instead, which sends us nothing |

### The story

| Situation                                                  | What happens                                                               |
| ---------------------------------------------------------- | -------------------------------------------------------------------------- |
| They tap quickly through everything                        | Each press finishes or advances a beat. The ending still holds             |
| They leave it open and walk away                           | It rests at the current beat. Nothing times out                            |
| They switch tabs                                           | Movement and sound pause, then resume where they were                      |
| They do not celebrate Christmas                            | The story must stand as one about people. This is tested with real readers |
| Several people watch together on a television or projector | Text is readable at a distance, and the keyboard works                     |
