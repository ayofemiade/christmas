# Camera and transition specification

> **Replaced in part, 20 December 2026.** The story is now one journey moved by scrolling. Where this document speaks of Continue, Back, progress marks or timed playing, [SCROLL_EXPERIENCE_ARCHITECTURE.md](SCROLL_EXPERIENCE_ARCHITECTURE.md) applies instead. The framings of all 26 shots still stand; the moves between them are now real travels.

Every camera move and all 27 transitions, in numbers.

**Status:** 20 December 2026. Approved by the owner ([C33](PRODUCT_DECISIONS.md#confirmed)). Framings come from the approved [camera guide](CAMERA_AND_COMPOSITION_GUIDE.md) and are unchanged. Times are in the [shot breakdown](SHOT_ANIMATION_BREAKDOWN.md), named speeds in the [Motion Bible](MOTION_BIBLE.md#named-speeds).

The distances below were worked out on 20 December from the storyboard's own cameras in [shots.mjs](assets/storyboard/rig/shots.mjs). They are calculated, not yet seen moving.

## Rules

1. The camera moves in six shots: 1.1, 1.2, 2.1, 2.3, 4.1 and 6.4.
2. It never moves while a person is acting. In 2.1 and 4.1 the move and the acting are separated in time.
3. A move begins and ends at zero speed, with `travel`. It never pauses and restarts.
4. A painted picture is never shown more than 15% larger than its file, or 20% for half a second around a dissolve. Longer moves therefore need a larger file, two views, or both. File sizes are given with each move.
5. Near layers scale up to 3% more than the main layer. If an edge or gap shows, reduce that first.
6. Words and controls are not part of the picture and never move with it.
7. Pressing Continue during a move finishes it in 0.25 s. It does not jump.

## The six moves

Positions in metres are east, height, south of the tree. Percentages are across and down the picture.

### 1.1 Down towards the square

|                    | Wide                                                     | Phone              |
| ------------------ | -------------------------------------------------------- | ------------------ |
| **Camera**         | 26 m west of the tree, 23 m up, looking down to the east | 30 m west, 27 m up |
| **Start to end**   | 1.00 to 1.14                                             | 1.00 to 1.12       |
| **Towards**        | 50%, 71%                                                 | 50%, 62%           |
| **Time**           | 7 s, `travel`                                            | The same           |
| **Subject**        | The tree, then the bus's lights                          | The tree           |
| **Purpose**        | From a whole town to one place in it                     | The same           |
| **With the words** | Rests as the narration ends                              | The same           |
| **Reduced motion** | Night picture, still                                     | The same           |

### 1.2 Towards the branch

|                    | Wide                                                      | Phone                |
| ------------------ | --------------------------------------------------------- | -------------------- |
| **Camera**         | 19 m south, 1.9 m up, looking slightly up                 | 21 m south, 1.9 m up |
| **Start to end**   | 1.00 to 1.15                                              | 1.00 to 1.12         |
| **Towards**        | 59%, 82%                                                  | 66%, 75%             |
| **Time**           | 5 s, `travel`                                             | The same             |
| **Subject**        | The whole tree, then its lower right                      | The same             |
| **Purpose**        | The eye goes down to the place where something is missing | The same             |
| **With the words** | Slows on "an old Christmas tree..."                       | The same             |
| **Reduced motion** | Starting picture, still                                   | The same             |

**Decided: 15% ([C33](PRODUCT_DECISIONS.md#confirmed)).** The notes said 15%. The dashed frame drawn on the panel is 66% of the width, which is a push of **1.52 times**. One painted view would go soft at that size.

- **Recommended: 15%, as written.** The cut to 1.3 shows the branch close a moment later, so nothing is lost.
- **Other choice: 1.52,** as drawn. It needs a second painted view and a dissolve, for a Tier 3 move.

### 2.1 Past his shoulder

|                    | Wide                                                                                                   | Phone                                   |
| ------------------ | ------------------------------------------------------------------------------------------------------ | --------------------------------------- |
| **Camera**         | From 2.1 m to 3.2 m north of the tree line, 1.6 m up, looking north                                    | Half a step, from one view              |
| **Start to end**   | The window grows 1.5 times, Elian 1.8                                                                  | The window grows 1.17 times, Elian 1.25 |
| **How**            | Two views. Far: window 1.00 to 1.22, Elian 1.00 to 1.35. Near: window 0.82 to 1.00, Elian 0.74 to 1.00 | One view, window 1.00 to 1.17           |
| **Dissolve**       | 0.5 s, centred at 1.0 s                                                                                | None                                    |
| **Time**           | 2 s, `travel`                                                                                          | 2 s                                     |
| **Subject**        | The bread, then Clara's face                                                                           | The same                                |
| **Purpose**        | We stop where he stops                                                                                 | The same                                |
| **With the words** | None                                                                                                   | None                                    |
| **Reduced motion** | Near view, still                                                                                       | Near view, still                        |

The near view is painted 1.25 times wider than its frame, since it begins smaller than full size. Both files are 1.2 times the screen.

### 2.3 From her hand to the tree

|                    | Wide                                                     | Phone                  |
| ------------------ | -------------------------------------------------------- | ---------------------- |
| **Camera**         | In the lane, 1.5 m up, looking west                      | The same, further back |
| **Move**           | Pan left by 6% of the width                              | Pan left by 4%         |
| **Layers**         | Corner 9.6%, people 7.5%, tree 6%, far houses 5%, sky 1% | Two thirds of each     |
| **Time**           | 2.3 s, `travel`, from 0.5 s                              | The same               |
| **Subject**        | Clara's hand, then the tree                              | The same               |
| **Purpose**        | The camera does what the sentence does                   | The same               |
| **With the words** | Ends before "in the square" ends                         | The same               |
| **Reduced motion** | Starting picture, still                                  | The same               |

### 4.1 Closer to three people

|                    | Wide                                                                                 | Phone                           |
| ------------------ | ------------------------------------------------------------------------------------ | ------------------------------- |
| **Camera**         | 12.4 m to 8.6 m south, 1.65 m up                                                     | 11.4 m to 9.8 m                 |
| **Start to end**   | People grow 1.71 times                                                               | 1.46 times                      |
| **How**            | Two views, each half: 1.00 to 1.31, then 0.76 to 1.00                                | 1.00 to 1.21, then 0.83 to 1.00 |
| **Towards**        | The three people: 62%, 68% moving to 65%, 68%                                        | 74%, 65% moving to 57%, 65%     |
| **Dissolve**       | 0.6 s, centred at 3.7 s                                                              | The same                        |
| **Time**           | 5.4 s, `travel`, from 1.0 s                                                          | The same                        |
| **Subject**        | The open hand                                                                        | The same                        |
| **Purpose**        | A stranger is noticed, then so are we drawn in                                       | The same                        |
| **With the words** | Between the two sentences it is at its fastest. It rests inside "made room for them" | The same                        |
| **Reduced motion** | Two stills                                                                           | Two stills                      |

The far view cannot be widened, because its start must match 3.4 exactly. The near view is painted 1.32 times wider than its frame. Both files are 1.2 times the screen.

### 6.4 Giving the town back

|                                    | View 1: the group     | View 2: the square     | View 3: the town     |
| ---------------------------------- | --------------------- | ---------------------- | -------------------- |
| **Camera**                         | 7.6 m south, 1.6 m up | 12.4 m south, 2.9 m up | 19 m south, 5.2 m up |
| **Star, wide**                     | 50%, 54%              | 51%, 66%               | 50%, 76%             |
| **Star, phone**                    | 50%, 51%              | 52%, 64%               | 51%, 73%             |
| **Scale of the view**              | 1.00 to 0.69          | 1.44 to 0.76           | 1.32 to 1.00         |
| **Painted wider than its frame**   | 1.55 times            | 1.42 times             | None                 |
| **File width, against the screen** | 1.3 times             | 1.7 times              | 1.15 times           |
| **Star size, wide 1080 picture**   | 76 pixels             | 48                     | 46                   |

|                     |                                                                                                                             |
| ------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| **Total**           | 3.62 times, 5.4 s, `travel`, from 0.8 s                                                                                     |
| **Dissolves**       | 0.7 s each, centred at about 2.7 s and 4.5 s                                                                                |
| **Control**         | One progress value sets all three scales. A dissolve can then never drift out of step                                       |
| **Subject**         | The star. Its own layer, above all three views, following a smooth line between the positions above                         |
| **Purpose**         | One person's kindness becomes one of many                                                                                   |
| **With the words**  | Comes to rest just after "alone"                                                                                            |
| **Reduced motion**  | Three stills                                                                                                                |
| **Simpler version** | The three stills. Each eases back by 6% and dissolves into the next over 0.8 s. Two files, not three, only if time is short |

**Two warnings.**

- Views 1 and 2 need larger files than the limit of 1.2 in the [environment recommendation](ENVIRONMENT_TECHNICAL_RECOMMENDATION.md). At double density that is about 9 MB of memory for view 2 on a phone and 24 MB on a wide screen. It should be safe, but it has not been measured. People and star are separate, sharp layers.
- The camera rises as it goes back, which flat pictures cannot show. The dissolves have to hide it, and only a test will tell whether they do.

## Still shots

The other 20 shots have no camera movement on any screen.

| Why                                | Shots                                    |
| ---------------------------------- | ---------------------------------------- |
| Someone is feeling something       | 3.3, 5.2, 5.3, 5.4, 5.5, 6.3             |
| Must match another picture exactly | 1.3 with 5.6, 3.4 with 4.1, 4.3 with 5.1 |
| People move through it             | 1.4, 2.2, 2.4, 3.1, 5.1                  |
| The composition is the point       | 3.2, 4.2, 6.1, 6.2, 6.5                  |

## All transitions

**The rule for all of them:** a transition **between beats** happens when the visitor presses Continue. One **inside a beat** happens by itself. Playing straight through presses nothing but follows the same path.

"Words go on" means the voice carries across. "Sound carries" means ambience or music does.

| No. | From, to                     | What we see                                                                                         | Length | Speed  | Words go on?                                             | Sound carries?                     | Press needed? |
| --- | ---------------------------- | --------------------------------------------------------------------------------------------------- | ------ | ------ | -------------------------------------------------------- | ---------------------------------- | ------------- |
| 1   | Opening to 1.1               | Fades up from paper. A visitor from a message keeps their light, which becomes the first lit window | 0.9 s  | `fade` | No                                                       | Wind fades in over 1.5 s           | Begin         |
| 2   | 1.1 to 1.2                   | Dissolve, tree on tree                                                                              | 1.0 s  | `fade` | No                                                       | Yes                                | **Yes**       |
| 3   | 1.2 to 1.3                   | Cut                                                                                                 | None   |        | Yes, one sentence across two shots                       | Wind drops                         | No            |
| 4   | 1.3 to 1.4                   | Cut from yellow lights to yellow bus windows                                                        | None   |        | No                                                       | Engine starts 0.3 s before the cut | **Yes**       |
| 5   | 1.4 to 2.1                   | Cut to what he is looking at                                                                        | None   |        | No                                                       | Lane to window, 0.4 s              | **Yes**       |
| 6   | 2.1 to 2.2                   | Cut. Clara is already outside                                                                       | None   |        | No                                                       | Door bell hides the step in time   | **Yes**       |
| 7   | 2.2 to 2.3                   | Cut on her gesture                                                                                  | None   |        | No                                                       | Yes                                | **Yes**       |
| 8   | 2.3 to 2.4                   | Cut to Mia                                                                                          | None   |        | No                                                       | Yes                                | No            |
| 9   | 2.4 to 3.1                   | Cut on her look                                                                                     | None   |        | No                                                       | Bakery fades, tree rises, 0.8 s    | **Yes**       |
| 10  | 3.1 to 3.2                   | Cut closer                                                                                          | None   |        | No                                                       | Yes                                | No            |
| 11  | 3.2 to 3.3                   | Cut on his stillness                                                                                | None   |        | No                                                       | Yes                                | **Yes**       |
| 12  | 3.3 to 3.4                   | Dissolve wider                                                                                      | 0.4 s  | `fade` | No                                                       | Already thinning                   | No            |
| 13  | **3.4 to 4.1**               | **Into the memory**                                                                                 | 1.2 s  | `fade` | No                                                       | Held note                          | **Yes**       |
| 14  | 4.1 to 4.2                   | Through bare paper                                                                                  | 0.6 s  | `fade` | No                                                       | Held note                          | **Yes**       |
| 15  | 4.2 to 4.3                   | Cut in to the branch she shows                                                                      | None   |        | No                                                       | Held note                          | **Yes**       |
| 16  | **4.3 to 5.1**               | **Out of the memory**                                                                               | 1.2 s  | `fade` | Played through: yes, under "for others". Visitor-led: no | Note lets go                       | **Yes**       |
| 17  | 5.1 to 5.2                   | Cut to the two of them                                                                              | None   |        | No                                                       | Yes                                | No            |
| 18  | 5.2 to 5.3                   | Cut to what he sees                                                                                 | None   |        | No                                                       | Thins                              | **Yes**       |
| 19  | 5.3 to 5.4                   | Cut back to his face                                                                                | None   |        | No                                                       | Yes                                | **Yes**       |
| 20  | 5.4 to 5.5                   | No change. The picture carries on                                                                   | None   |        | No                                                       | Yes                                | **Yes**       |
| 21  | 5.5 to 5.6                   | Cut in. The swing carries across                                                                    | None   |        | No                                                       | Piano note                         | No            |
| 22  | 5.6 to 6.1                   | Cut to someone else who is watching                                                                 | None   |        | No                                                       | Piano, with wind                   | **Yes**       |
| 23  | 6.1 to 6.2                   | Cut                                                                                                 | None   |        | New sentence                                             | Piano                              | No            |
| 24  | 6.2 to 6.3                   | Cut                                                                                                 | None   |        | New sentence                                             | Piano pauses                       | **Yes**       |
| 25  | 6.3 to 6.4                   | Cut back to the group                                                                               | None   |        | New sentence                                             | Whole phrase                       | **Yes**       |
| 26  | 6.4 to 6.5                   | No change                                                                                           | None   |        | No                                                       | Into wind                          | **Yes**       |
| 27  | 6.5 to the final environment | The same picture. Labels fade up                                                                    | 1.5 s  | `fade` | No                                                       | Wind                               | **Yes**       |

That is 18 presses between beats and one at the end: **19 presses of Continue**. The very first press, on the opening page, is Begin.

**On a phone** all 27 are the same, with their own pictures. Words change in their own area below.

**With reduced motion** every cut and dissolve becomes one 0.5 s fade. Numbers 20 and 26 stay as no change.

**How they are made**

| Kind                   | Technique                                                                                                                    |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Cut                    | Both pictures are already decoded and stacked. One frame hides one and shows the other                                       |
| Dissolve               | The new picture fades in over the old one, which stays fully visible beneath. Fading both at once would show the page behind |
| Into and out of memory | Three stacked pictures, described below                                                                                      |
| No change              | Nothing is swapped. The next beat uses the same layers                                                                       |

## The memory: one idea in two directions

**In (3.4 to 4.1): the world lets go from the outside.**

| Seconds    | Picture                                                            | Sound                                                   |
| ---------- | ------------------------------------------------------------------ | ------------------------------------------------------- |
| 0.0        | Arthur and Mia look at the branch. Night. Nothing moves            | Nearly silent                                           |
| 0.0 to 0.6 | Paper and brown ink close in from the edges                        | One held note begins. Wind goes as if a door had closed |
| 0.1 to 0.5 | Arthur and Mia fade where they stand                               |                                                         |
| 0.4 to 1.2 | The centre follows. Lights become paper, the tree its younger self |                                                         |
| 1.2        | The same roofs, long ago. Held for a second before anything moves  | Soft and close                                          |

**Out (4.3 to 5.1): the world comes back from the inside.**

| Seconds    | Picture                                                              | Sound                   |
| ---------- | -------------------------------------------------------------------- | ----------------------- |
| 0.0        | A bare branch and empty snow, on paper                               | Held note               |
| 0.0 to 0.8 | Colour opens from the middle. **Mia is standing in the empty space** | The note lets go        |
| 0.4 to 1.2 | Edges follow                                                         | Wind, then small sounds |
| 1.2        | Now. She has not looked up                                           | A fold of paper         |

**Why the directions differ.** Remembering is losing sight of what surrounds you. Coming back begins with the person in front of you.

**How.** A picture with painted soft edges sits between the two times: the memory with a clear centre (O-06), and the present with clear edges (O-07). Only opacity changes. There is no live mask, filter or blur.

**What must match.** In 3.4 and 4.1: the hall clock, bakery roof and tree trunk. In 4.3 and 5.1: the branch and its tip. Within 2 pixels at full size, checked by flicking between the exported files, wide and phone.

**If it does not match,** go through plain paper: 0.4 s out, 0.2 s of bare paper, 0.6 s in. It loses "same place" but keeps "another time".

**Not used:** ripples, sepia sliding over the picture, a white flash, page curls, or June appearing first.

## The star is revealed three times

| Where | How                                               | Why                           |
| ----- | ------------------------------------------------- | ----------------------------- |
| 5.1   | Small, in her hands. No emphasis                  | She has just finished it      |
| 5.3   | A cut to fill the picture, words readable at once | Nothing may delay them        |
| 5.6   | A cut to the framing of 1.3                       | The empty branch is not empty |

No zoom, shine or sound announces it.

## The last picture and the invitation

The pull-back slows to nothing and the same picture stays. The visitor has not been moved anywhere. When they press Continue the narration's caption leaves, there is a moment of plain town and sky, and the question appears. The final press does not change the picture either. The place opens around them.

The last two presses leave the camera exactly where it was. That is deliberate: **the last thing the story does is stop moving and make room.**
