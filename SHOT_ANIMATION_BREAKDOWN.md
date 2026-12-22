# Shot animation breakdown

All 26 shots, second by second. **If any other motion document gives a different time, this one wins.**

**Status:** 20 December 2026. Approved by the owner ([C33](PRODUCT_DECISIONS.md#confirmed)). The shots, their order, and words come from the approved storyboard and are unchanged. So are the lengths, except 3.3, which is 0.8 seconds longer.

## How to read it

- **Times** are seconds from the start of the shot, in an uninterrupted run. The visitor can stay at any rest for as long as they like.
- **Beat** is the stretch between two presses of Continue. Shots in the same beat follow each other without a press.
- **Words** are quoted exactly. Voice times assume 2.4 words a second. When real recordings exist, shots stretch to fit them and never cut them.
- **Rest** is the picture the beat stops on.
- **Codes** such as V-04 or T-6 are in the [asset register](ANIMATION_ASSET_REGISTER.md). Names such as `travel` are in the [Motion Bible](MOTION_BIBLE.md#named-speeds).
- Percentages are measured from the left and the top of the picture.
- **Every shot:** the press of Continue, Back and Pause work as in the [interaction specification](INTERACTION_SPEC.md). Only exceptions are written below.

### Technique classes

| Class | Means                      | Shots                                      |
| ----- | -------------------------- | ------------------------------------------ |
| **A** | Static composition         | 3.2, 5.3, 6.1, 6.2, 6.5                    |
| **B** | Small independent movement | 1.3, 5.6, 6.3                              |
| **C** | Layered animation          | 1.1, 3.4, 4.1, 4.3, 6.4                    |
| **D** | Pose-based                 | 2.2, 2.4, 3.1, 3.3, 4.2, 5.1, 5.2, 5.4     |
| **E** | Hybrid                     | 1.4, 2.1, 2.3, 5.5                         |
| **F** | Camera only                | 1.2                                        |
| **G** | Audio led                  | None. Sound may never carry a moment alone |

### Priorities

**Every shot's still picture comes first.** The tier is about adding movement afterwards.

- **Tier 1, essential:** the story is clearly weaker without it.
- **Tier 2, emotionally valuable:** add it if it is good.
- **Tier 3, decoration:** only when everything else is finished.

| Shot                                             | Title                                  | Beat | Length | Class | Tier | Feeling, of 5 | Effort | Risk   | Works as a still? | Can it wait?                                            |
| ------------------------------------------------ | -------------------------------------- | ---- | ------ | ----- | ---- | ------------- | ------ | ------ | ----------------- | ------------------------------------------------------- |
| [1.1](#11-the-town-arrives-at-evening)           | The town arrives at evening            | 1A   | 7.5 s  | C     | 2    | 4             | Medium | Low    | Yes               | Yes                                                     |
| [1.2](#12-the-old-tree)                          | The old tree                           | 1B   | 5.5 s  | F     | 3    | 3             | Small  | Low    | Yes               | Yes                                                     |
| [1.3](#13-one-empty-branch)                      | One empty branch                       | 1B   | 2.5 s  | B     | 2    | 5             | Small  | Low    | Yes               | Yes                                                     |
| [1.4](#14-the-last-bus)                          | The last bus                           | 1C   | 4.5 s  | E     | 2    | 3             | Medium | Medium | Yes               | Yes                                                     |
| [2.1](#21-outside-the-window)                    | Outside the window                     | 2A   | 3.5 s  | E     | 2    | 4             | Medium | Medium | Yes               | Yes                                                     |
| [2.2](#22-here-its-cold-out)                     | Here. It's cold out.                   | 2B   | 5 s    | D     | 2    | 5             | Large  | High   | Yes               | Yes                                                     |
| [2.3](#23-the-trees-just-there)                  | The tree's just there                  | 2C   | 3.5 s  | E     | 3    | 3             | Small  | Low    | Yes               | Yes                                                     |
| [2.4](#24-the-first-fold)                        | The first fold                         | 2C   | 2.5 s  | D     | 2    | 4             | Small  | Medium | Yes               | Yes                                                     |
| [3.1](#31-arthur-and-his-tree)                   | Arthur and his tree                    | 3A   | 2 s    | D     | 3    | 2             | Medium | Medium | Yes               | Yes                                                     |
| [3.2](#32-why-does-that-one-have-nothing-on-it)  | Why does that one have nothing on it?  | 3A   | 4 s    | A     | 3    | 4             | Small  | Low    | Yes               | Yes                                                     |
| [3.3](#33-it-was-junes-idea)                     | It was June's idea                     | 3B   | 4.3 s  | D     | 1    | 5             | Large  | High   | Yes               | No                                                      |
| [3.4](#34-the-square-turns-to-paper)             | The square turns to paper              | 3B   | 1.5 s  | C     | 1    | 5             | Medium | Medium | Yes               | No                                                      |
| [4.1](#41-someone-had-made-room-for-them)        | Someone had made room for them         | 4A   | 8 s    | C     | 2    | 4             | Large  | Medium | Yes               | Yes                                                     |
| [4.2](#42-leave-a-little-room)                   | Leave a little room                    | 4B   | 5.5 s  | D     | 2    | 5             | Medium | Medium | Yes               | Yes                                                     |
| [4.3](#43-the-same-for-others)                   | The same for others                    | 4C   | 4.5 s  | C     | 1    | 5             | Medium | Medium | Yes               | No                                                      |
| [5.1](#51-someone-is-coming)                     | Someone is coming                      | 5A   | 3 s    | D     | 2    | 3             | Medium | Medium | Yes               | Yes                                                     |
| [5.2](#52-for-you)                               | For you                                | 5A   | 2.5 s  | D     | 2    | 5             | Medium | High   | Yes               | Yes                                                     |
| [5.3](#53-theres-room-for-you)                   | There's room for you                   | 5B   | 2.5 s  | A     | 3    | 5             | Small  | Medium | Yes               | Yes                                                     |
| [5.4](#54-a-nod)                                 | A nod                                  | 5C   | 3 s    | D     | 1    | 5             | Medium | High   | Yes               | No                                                      |
| [5.5](#55-together)                              | Together                               | 5D   | 4 s    | E     | 1    | 5             | Large  | High   | Yes               | No                                                      |
| [5.6](#56-it-stays)                              | It stays                               | 5D   | 2 s    | B     | 1    | 5             | Small  | Low    | Yes               | No                                                      |
| [6.1](#61-from-the-doorway)                      | From the doorway                       | 6A   | 4 s    | A     | 3    | 4             | Small  | Low    | Yes               | Yes                                                     |
| [6.2](#62-off-the-clock)                         | Off the clock                          | 6A   | 2 s    | A     | 3    | 3             | Small  | Low    | Yes               | Yes                                                     |
| [6.3](#63-make-room)                             | Make room                              | 6B   | 2 s    | B     | 3    | 5             | Small  | Low    | Yes               | Yes                                                     |
| [6.4](#64-the-light-we-leave-on)                 | The light we leave on                  | 6C   | 7 s    | C     | 1    | 5             | Large  | High   | Yes               | Partly: three stills that dissolve, each easing back 6% |
| [6.5](#65-who-could-use-a-little-light-from-you) | Who could use a little light from you? | 6D   | 4 s    | A     | 3    | 5             | Small  | Low    | Yes               | No: it is only text and a still                         |

**Tier 1 is 7 shots:** 3.3, 3.4, 4.3, 5.4, 5.5, 5.6, 6.4. **Tier 2 is 10:** 1.1, 1.3, 1.4, 2.1, 2.2, 2.4, 4.1, 4.2, 5.1, 5.2. **Tier 3 is 9:** 1.2, 2.3, 3.1, 3.2, 5.3, 6.1, 6.2, 6.3, 6.5.

Effort compares shots with each other. It is not an estimate of days.

## Scene 1: A little town on Christmas Eve

### 1.1 The town arrives at evening

[Wide](assets/storyboard/scene-1/1.1b.jpg) · [phone](assets/storyboard/scene-1/1.1b-phone.jpg) · beat 1A · 7.5 s · EWS · class C · tier 2

| Seconds                 | What happens                                                                                              |
| ----------------------- | --------------------------------------------------------------------------------------------------------- |
| 0.0                     | Already faded up from paper. Dusk. Push in begins                                                         |
| 0.5                     | Narration begins                                                                                          |
| 0.8 to 5.5              | Dusk becomes night, one even crossfade                                                                    |
| 1.2, 1.9, 2.5, 3.4, 4.3 | One group of windows comes on at each time, 0.5 s each                                                    |
| 4.5                     | The bus's lights appear on the far road, upper left, and creep towards the lane: 4% of the width in 2.5 s |
| 7.0                     | Camera rests                                                                                              |
| 7.2                     | Narration ends                                                                                            |

- **Purpose:** Shows the whole world, and where everything stands in it, before any person.
- **The visitor sees:** A snowy town from above, losing the last of the day. Windows come on, house by house.
- **Moves:** The camera, the light, five groups of windows, a tiny lit bus on the far road, snow.
- **Stays still:** Every building, the tree, the snow on the ground.
- **People:** None. Nobody is close enough to see.
- **Surroundings:** Snow (valuable). Window groups and night (valuable). Two smoke columns (decoration).
- **Camera:** Push in from 1.00 to 1.14 in 7 s, `travel`, towards 50% across and 71% down. Near roofs reach 1.17, hills 1.10.
- **Words:** Narrator: "Christmas Eve had arrived in a little town where every window seemed to hold a story."
- **Sound:** Wind, very low. A far engine from 4.5 s. Two or three low piano notes.
- **Leads on:** Dissolve down to the square, centred on the tree, so the tree stays where the eye already is.
- **Rest:** Night, all windows on, narration complete.
- **Phone:** Own taller view. Push to 1.12 towards 50%, 62%. Tree on the centre line, bakery above it. The bus lights are at 25% across and very small: keep them only if they can be seen on a real phone.
- **Keep clear:** Keep the lower 25% plain on wide. Tree, bakery and lane never cropped.
- **Reduced motion:** Night picture. Fades up from paper.
- **How:** Dusk and night as two stacked pictures. Window groups as five small transparent pictures over the dusk, gone under the night. Near roofs as one layer above. Sky in CSS.
- **Why this technique:** The change of light is the point, and it needs separate pictures stacked up.
- **Needs:** V-01, V-02, O-03, O-04, F-1, F-2
- **It works if:** Does a newcomer mention the windows coming on, without being asked?

### 1.2 The old tree

[Wide](assets/storyboard/scene-1/1.2a.jpg) · [phone](assets/storyboard/scene-1/1.2a-phone.jpg) · beat 1B · 5.5 s · WS · class F · tier 3

| Seconds    | What happens                                         |
| ---------- | ---------------------------------------------------- |
| 0.0        | Arrives from 1.1 by dissolve, tree in the same place |
| 0.0 to 5.0 | Push in                                              |
| 0.4        | Narration begins                                     |
| 5.4        | Narration ends on the pause                          |
| 5.5        | Cut to 1.3                                           |

- **Purpose:** Puts us on the ground in the square and makes the tree the oldest thing here.
- **The visitor sees:** The whole tree, taller than every roof, across empty snow.
- **Moves:** The camera. Snow.
- **Stays still:** Everything in the town. The tree does not sway: it is eleven metres tall and the night is calm.
- **People:** None.
- **Surroundings:** Snow (valuable). One smoke column (decoration).
- **Camera:** Push in from 1.00 to 1.15 in 5 s, `travel`, towards 59% across and 82% down. This point is near the foot of the tree, so the tree does not slide on its snow. **The panel's dashed frame shows a much longer push (1.52). The owner chose 15%.**
- **Words:** Narrator: "Somewhere in the middle of it all stood an old Christmas tree..."
- **Sound:** A few glass ornaments touch, once.
- **Leads on:** Cut in, on the pause before "with one empty branch".
- **Rest:** None of its own. It runs on into 1.3 within the same beat.
- **Phone:** Push to 1.12 towards 66%, 75%, where the branch is.
- **Keep clear:** Lower 22% is plain snow for words on wide. Keep the tree top in the picture at the start.
- **Reduced motion:** The opening picture, still.
- **How:** Three layers: houses with ground, tree, near benches. Scales 1.13, 1.15 and 1.17.
- **Why this technique:** Only the camera moves. The tree is strong enough alone.
- **Needs:** V-03, F-1, F-2
- **It works if:** Does the tree feel planted, with no sliding at its stone ring?

### 1.3 One empty branch

[Wide](assets/storyboard/scene-1/1.3a.jpg) · [phone](assets/storyboard/scene-1/1.3a-phone.jpg) · beat 1B · 2.5 s · CU · class B · tier 2

| Seconds    | What happens                                                     |
| ---------- | ---------------------------------------------------------------- |
| 0.0        | Cut. Branch still for a moment                                   |
| 0.3 to 2.0 | "with one empty branch."                                         |
| 0.5 to 3.7 | One slow sway down and back, `fade`. It finishes during the rest |
| 2.5        | Beat rests                                                       |

- **Purpose:** The branch must be understood before anyone asks about it. This is the story's main image.
- **The visitor sees:** One bare, brushed branch reaching into open air.
- **Moves:** The branch only: 1 degree in all.
- **Stays still:** The camera, the decorated boughs, the hall.
- **People:** None.
- **Surroundings:** Branch (valuable). Snow, falling behind the branch.
- **Camera:** Still. Exactly the framing of 5.6.
- **Words:** Narrator: "with one empty branch."
- **Sound:** The wind drops to nothing under the words.
- **Leads on:** Cut to the same warm yellow in the bus windows. Light leads us to the arrival.
- **Rest:** The branch, still. Words: the whole sentence from 1.2 and 1.3.
- **Phone:** Own framing. Branch enters left and ends past the centre.
- **Keep clear:** The tip (58% across wide, 67% phone) and the space under it stay clear.
- **Reduced motion:** The same picture, still.
- **How:** Branch as its own layer, turning about a point just outside the left edge. Same files as 5.6.
- **Why this technique:** One small movement in a still picture makes the bare branch noticeable.
- **Needs:** V-04, B-01, F-1
- **It works if:** Asked what is different about this branch, does someone say it is empty?

### 1.4 The last bus

[Wide](assets/storyboard/scene-1/1.4c.jpg) · [phone](assets/storyboard/scene-1/1.4c-phone.jpg) · beat 1C · 4.5 s · WS to MWS · class E · tier 2

| Seconds    | What happens                                                                                                                   |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------ |
| 0.0 to 1.6 | Bus rolls in from the left and stops, `settle`                                                                                 |
| 1.9        | Door opens, one swap. Warm light reaches the snow over 0.3 s. Samuel is in the doorway. Elian is on the step, hand on the rail |
| 2.4        | Elian has both feet on the snow, looking at them                                                                               |
| 2.8 to 3.4 | He comes clear of the bus: 6 drawings                                                                                          |
| 3.4        | Hold. He looks up the lane, past us                                                                                            |
| 3.8 to 4.4 | Samuel's small nod                                                                                                             |
| 4.5        | Beat rests                                                                                                                     |

- **Purpose:** Brings the stranger in. Samuel's work is seen, not explained.
- **The visitor sees:** The last bus pulls in. The door folds open and a young person with a bag steps down.
- **Moves:** The bus, then its door, then Elian, then Samuel's head. One after another.
- **Stays still:** Camera, houses, sign, shelter.
- **People:** **Elian:** weight down, then eyes up. Hand stays on the bag strap. **Samuel:** hands folded, one nod of 6 degrees. He stays with the bus.
- **Surroundings:** The bus (valuable). Snow. Warm patch at the door.
- **Camera:** Still.
- **Words:** None. The picture speaks.
- **Sound:** Brakes and tyres on snow, engine stops, door folds (its bell), one step.
- **Leads on:** He looks past us. Cut to what he is looking at: the bakery window.
- **Rest:** Panel c: Elian looking towards us, Samuel behind.
- **Phone:** The bus enters less far: it starts at 29% across and stops at 47%. Door, Samuel and Elian only.
- **Keep clear:** Elian's face (71% across, upper half) and the snow in front of him.
- **Reduced motion:** Panel c.
- **How:** The finished bus picture slides in from 24% of the width to the left, 1.03 to 1.00 in size, so it always ends exactly right. Its wheel hubs are plain discs, so turning them should not be needed. Door is two pictures.
- **Why this technique:** A sliding layer for the bus and held drawings for two people.
- **Needs:** V-05, O-01, O-02, C-E1, C-E2, C-E3, C-S1, R-1, R-2, F-1
- **It works if:** Is it clear that he arrived on the bus and the driver did not?

## Scene 2: A little warmth

### 2.1 Outside the window

[Wide](assets/storyboard/scene-2/2.1b.jpg) · [phone](assets/storyboard/scene-2/2.1b-phone.jpg) · beat 2A · 3.5 s · MS · class E · tier 2

| Seconds    | What happens                                                  |
| ---------- | ------------------------------------------------------------- |
| 0.0 to 2.0 | Push in, across two painted views                             |
| 0.8 to 1.3 | Dissolve from the far view to the near one                    |
| 2.1        | Clara's eyes lift                                             |
| 2.2 to 2.7 | Her head follows, then her hand goes to her chest: 6 drawings |
| 2.7        | They see each other. Hold                                     |
| 3.5        | Beat rests                                                    |

- **Purpose:** He stops because it is warm in there. She looks up because he has stopped.
- **The visitor sees:** Elian's back against an orange window. Inside, a baker looks up and sees him.
- **Moves:** The camera for 2 seconds. Then Clara. Elian only breathes.
- **Stays still:** The bread, the shop, Elian's head.
- **People:** **Clara:** busy, then attentive. Half a smile comes last. **Elian:** weight on one leg, one slow breath. He does not turn.
- **Surroundings:** A few flakes in front of the glass, none inside.
- **Camera:** Wide: the window grows 1.5 times and Elian 1.8, shared equally between the two views. Phone: 1.2 times, one view.
- **Words:** None. The picture speaks.
- **Sound:** A tray, a hum of voices behind glass. The sound never becomes clear in this shot.
- **Leads on:** Cut as she turns towards the door.
- **Rest:** Panel b, Clara looking straight at him.
- **Phone:** One view only, scaled 1.00 to 1.17. Elian lower left, Clara upper right.
- **Keep clear:** Clara's face clear of the window bars (62% across wide, 81% phone).
- **Reduced motion:** Panel b.
- **How:** Far view: shop, window wall, Elian. Near view: shop, Clara, window wall, Elian. Each view covers half the move.
- **Why this technique:** The only camera move made from two pictures plus acting. They are kept apart in time.
- **Needs:** V-06, V-07, C-E4, C-C1, C-C2, R-3, F-1
- **It works if:** Can someone say who noticed whom?

### 2.2 Here. It's cold out.

[Wide](assets/storyboard/scene-2/2.2a.jpg) · [phone](assets/storyboard/scene-2/2.2a-phone.jpg) · beat 2B · 5 s · MWS · class D · tier 2

| Seconds    | What happens                                            |
| ---------- | ------------------------------------------------------- |
| 0.0        | Cut. Clara's arms are already out                       |
| 0.4 to 2.1 | "Here. It's cold out."                                  |
| 1.4 to 1.8 | Elian's hands come the last few centimetres             |
| 1.8 to 2.1 | **Both hold it.** The picture stops here for a moment   |
| 2.1 to 2.5 | Clara's hands leave and fold                            |
| 2.4 to 4.5 | "Thank you. That's very kind." His brows lift on "very" |
| 5.0        | Beat rests                                              |

- **Purpose:** The kindness itself, small and practical, with the witness in the same picture.
- **The visitor sees:** Clara on the step, holding a warm pastry out. Elian takes it. Mia watches.
- **Moves:** Two pairs of hands and one pastry. Then Elian's face.
- **Stays still:** Camera, Mia, the shop, both people's feet.
- **People:** **Clara:** looks at his face, never at the pastry. **Elian:** surprised, then grateful. He looks at her before he speaks. **Mia:** quite still, from behind.
- **Surroundings:** Nothing but snow, in front of the shop and behind Mia.
- **Camera:** Still.
- **Words:** Clara: "Here. It's cold out." Elian: "Thank you. That's very kind."
- **Sound:** The shop is clear now the door is open. Paper round the pastry at 1.8.
- **Leads on:** Cut as Clara lifts her arm.
- **Rest:** Panel b. Both lines of dialogue stay on screen.
- **Phone:** Mia at lower left, the two of them beyond her. The pastry is small, so the hands need to read by shape.
- **Keep clear:** The pastry (58% across wide) and both faces. Words below the step.
- **Reduced motion:** Panel a, then panel b.
- **How:** The two people are one drawing, so the hands really meet. Three holds and two short runs. Mia is one hold.
- **Why this technique:** A thing passes between two pairs of hands. Only real drawings can show that.
- **Needs:** V-08, C-M1, T-1, T-2, T-3, R-4, P-4, P-6, F-1
- **It works if:** With the sound off, is it clear that it was offered, not asked for?

### 2.3 The tree's just there

[Wide](assets/storyboard/scene-2/2.3a.jpg) · [phone](assets/storyboard/scene-2/2.3a-phone.jpg) · beat 2C · 3.5 s · WS · class E · tier 3

| Seconds    | What happens                                        |
| ---------- | --------------------------------------------------- |
| 0.0 to 0.3 | Her arm opens the last few degrees: a swap          |
| 0.3 to 3.2 | "The tree's just there, in the square."             |
| 0.5 to 2.8 | Pan towards the tree                                |
| 1.0 to 1.5 | Elian's head turns from her to the tree: 5 drawings |
| 3.5        | Cut to 2.4                                          |

- **Purpose:** Gives Elian a direction and joins the two halves of the town. Mia is already standing between him and the tree.
- **The visitor sees:** Clara's open hand leads along the lane to the tree. Small, between them and it, stands Mia.
- **Moves:** Clara's arm arrives, the camera follows it, Elian's head turns.
- **Stays still:** Mia. Clara's body, still turned to him.
- **People:** **Clara:** right arm, open palm, never a finger. **Elian:** seen from behind, so only the turn of his head shows. **Mia:** looks at them.
- **Surroundings:** Snow. Smoke from one chimney (decoration).
- **Camera:** Pan left by 6% of the width in 2.3 s, `travel`. Near corner moves 9.6%, people 7.5%, tree 6%, far houses 5%.
- **Words:** Clara: "The tree's just there, in the square."
- **Sound:** The door's bell, once. The wind opens up.
- **Leads on:** Cut to Mia, whom the eye has just passed.
- **Rest:** Runs on into 2.4.
- **Phone:** Pan 4%, and the tree is above them, so the eye goes up.
- **Keep clear:** Clara's hand, the whole tree, Mia.
- **Reduced motion:** The panel, still.
- **How:** Four layers, each painted 10% wider than the picture.
- **Why this technique:** A short pan and one turn of the head. The gesture itself works as a still.
- **Needs:** V-09, C-C3, C-E5, C-M2, R-5, P-6, F-1, F-2
- **It works if:** Does the eye pass from hand to tree and land on Mia?

### 2.4 The first fold

[Wide](assets/storyboard/scene-2/2.4a.jpg) · [phone](assets/storyboard/scene-2/2.4a-phone.jpg) · beat 2C · 2.5 s · MS · class D · tier 2

| Seconds    | What happens                                                              |
| ---------- | ------------------------------------------------------------------------- |
| 0.0        | Cut. She looks down at the sheet                                          |
| 0.7 to 0.9 | One fold: two drawings, with its sound                                    |
| 1.2 to 1.6 | **Soft fade to her next pose.** Half the points are made. Time has passed |
| 1.6        | She is looking up and left, towards the tree                              |
| 2.5        | Beat rests                                                                |

- **Purpose:** Cause and effect. She saw it, so she begins.
- **The visitor sees:** Mia looks at her plain sheet and folds it. Then she looks up at the tree.
- **Moves:** Her hands once, then her head.
- **Stays still:** Camera, tree, her feet.
- **People:** **Mia:** mouth closed, concentrating. An idea, not yet a plan. One blink in the rest.
- **Surroundings:** Snow.
- **Camera:** Still. Her eye level.
- **Words:** None. The picture speaks.
- **Sound:** One crisp fold, the loudest sound in the scene.
- **Leads on:** Her look carries us. Cut to the tree and Arthur.
- **Rest:** Panel b. Clara's line stays readable.
- **Phone:** Mia lower centre with the tree above her.
- **Keep clear:** Hands, paper, her eyes.
- **Reduced motion:** Panel a, then panel b.
- **How:** Two holds and one extra hand drawing. The only fade on a person in the story, because the fold is untested and must not look like a lesson.
- **Why this technique:** Two held drawings with time passing between them.
- **Needs:** V-10, C-M3, C-M4, P-4, F-1
- **It works if:** Does someone connect her folding with what she just saw?

## Scene 3: The question

### 3.1 Arthur and his tree

[Wide](assets/storyboard/scene-3/3.1a.jpg) · [phone](assets/storyboard/scene-3/3.1a-phone.jpg) · beat 3A · 2 s · WS · class D · tier 3

| Seconds    | What happens                                               |
| ---------- | ---------------------------------------------------------- |
| 0.0 to 1.2 | Mia walks 1.5 m: three held steps, one each 0.4 s          |
| 0.5 to 1.1 | The ornament in Arthur's fingers turns 8 degrees and stops |
| 1.2        | Mia stops. Hold                                            |
| 2.0        | Cut to 3.2                                                 |

- **Purpose:** Shows he has done this many times, before anyone speaks to him.
- **The visitor sees:** Arthur straightens one ornament among hundreds. A red coat is crossing the snow.
- **Moves:** Mia, then one ornament.
- **Stays still:** Camera, tree, the bare branch behind Arthur.
- **People:** **Arthur:** content, hands only. He does not look at the bare branch. **Mia:** looks past him, up at it.
- **Surroundings:** Snow. One ornament (decoration).
- **Camera:** Still.
- **Words:** None. The picture speaks.
- **Sound:** Glass on glass. Three small steps.
- **Leads on:** Cut closer as she arrives.
- **Rest:** Runs on into 3.2.
- **Phone:** **Mia is missing from the phone panel:** she stands just outside the right edge. Place her about 4.1 m east and 2.5 m south of the tree so she is at 84% across.
- **Keep clear:** Arthur's hands (wide 33% across), the red coat.
- **Reduced motion:** The panel, still.
- **How:** Mia's drawing moves one step at a time with each new drawing, feet planted. Never a smooth slide.
- **Why this technique:** A few held steps. Decoration apart from saying where Mia has come from.
- **Needs:** V-11, C-A1, C-M5, F-1
- **It works if:** Do her feet stay where they land?

### 3.2 Why does that one have nothing on it?

[Wide](assets/storyboard/scene-3/3.2a.jpg) · [phone](assets/storyboard/scene-3/3.2a-phone.jpg) · beat 3A · 4 s · MWS · class A · tier 3

| Seconds    | What happens                                                       |
| ---------- | ------------------------------------------------------------------ |
| 0.0        | Cut. Her arm is already up                                         |
| 0.3 to 3.6 | "Why does that one have nothing on it?"                            |
| 0.5        | Her brows rise: one swap                                           |
| 1.0 to 1.6 | Arthur bends towards her, ready for an easy question: optional run |
| 4.0        | Beat rests                                                         |

- **Purpose:** The question the visitor already has, asked aloud.
- **The visitor sees:** Mia points straight at the bare branch and asks. Arthur bends to listen.
- **Moves:** Arthur's head, a little. Mia's brows.
- **Stays still:** Mia's arm, the branch, the camera.
- **People:** **Mia:** far arm points, so her face is clear. She is the only person who points. **Arthur:** hands together, half a smile.
- **Surroundings:** Snow.
- **Camera:** Still. Below her eye level.
- **Words:** Mia: "Why does that one have nothing on it?"
- **Sound:** Her voice only.
- **Leads on:** Cut on Arthur's stillness.
- **Rest:** The panel.
- **Phone:** Two whole figures with the branch across the top.
- **Keep clear:** Branch tip and finger (about 53% to 60% across wide), both faces. Words below the knee.
- **Reduced motion:** The panel, still.
- **How:** Two holds and two small face pictures. Arthur's bend can be left out.
- **Why this technique:** The composition does the work: finger, branch, face.
- **Needs:** V-12, C-A2, C-M6, F-1
- **It works if:** Is the question about the branch before any word is heard?

### 3.3 It was June's idea

[Wide](assets/storyboard/scene-3/3.3a.jpg) · [phone](assets/storyboard/scene-3/3.3a-phone.jpg) · beat 3B · 4.3 s · MCU · class D · tier 1

| Seconds    | What happens                                                   |
| ---------- | -------------------------------------------------------------- |
| 0.0        | Cut. He is looking down at her, hands together                 |
| 0.2 to 0.4 | Brows lift. Mouth opens a little                               |
| 0.6 to 2.3 | "It was June's idea." Said plainly                             |
| 2.3        | His eyes leave her: one swap                                   |
| 2.4 to 3.0 | His head turns and lifts along the branch: 7 drawings          |
| 2.6 to 3.2 | His hand rises to the scarf, in the same drawings              |
| 3.2 to 4.3 | Still. Nearly a smile. The most important silence in the story |

- **Purpose:** The turn of the story happens in his eyes.
- **The visitor sees:** Arthur, caught by a simple question. Then he is somewhere else.
- **Moves:** His eyes. His head. One hand. In that order.
- **Stays still:** Camera, branch, lights, his body, snow on the tree.
- **People:** **Arthur:** surprised by the thought, not hurt by it. He does not look sad. He looks as if he can hear her.
- **Surroundings:** Snow far behind him only. None crosses his face.
- **Camera:** Still. His eye level.
- **Words:** Arthur: "It was June's idea."
- **Sound:** After his last word the town thins out over 1 s until nothing is left.
- **Leads on:** Hold for a full second after the line. Then dissolve wider.
- **Rest:** Runs on into 3.4. The last hold is 1.1 s. The storyboard had 0.3 s; the owner approved the longer one ([C33](PRODUCT_DECISIONS.md#confirmed)).
- **Phone:** Face in the upper half, scarf and hand below, branch crossing right.
- **Keep clear:** His eyes (about 30% across, 35% down) and everything to the right of him.
- **Reduced motion:** Panel a with the line, then panel b.
- **How:** One run of the upper body, 7 drawings. Scarf and cap are part of it, so no joins show. One blink in the rest if it stops here.
- **Why this technique:** The turn of the whole story happens in one face. Build and test this shot first.
- **Needs:** V-13, C-A3, C-A4, R-6
- **It works if:** With no sound, can someone tell that he remembered somebody?

### 3.4 The square turns to paper

[Wide](assets/storyboard/scene-3/3.4a.jpg) · [phone](assets/storyboard/scene-3/3.4a-phone.jpg) · beat 3B · 1.5 s · WS · class C · tier 1

| Seconds     | What happens                                                                     |
| ----------- | -------------------------------------------------------------------------------- |
| -0.4 to 0.0 | Dissolve in from 3.3                                                             |
| 0.0 to 0.3  | Hold. **In the visitor-led story the beat rests here, for as long as they like** |
| 0.3 to 0.9  | Paper closes in from the edges                                                   |
| 0.4 to 0.8  | Arthur and Mia fade                                                              |
| 0.7 to 1.5  | The whole picture becomes the memory. The tree is its younger self               |

- **Purpose:** Says "same place" before it says "another time".
- **The visitor sees:** Two small figures, looking at the branch. Then the night drains into brown ink and warm paper around them. The roofs have not moved.
- **Moves:** Only light and colour.
- **Stays still:** Every roof, the clock, the ground line. Arthur and Mia do not move.
- **People:** **Arthur and Mia:** one still drawing each, looking at the branch together.
- **Surroundings:** Snow thins to half and turns cream.
- **Camera:** Still. Identical to the start of 4.1.
- **Words:** None. The picture speaks.
- **Sound:** One held note begins at 0.3. The wind goes as if a door had closed.
- **Leads on:** Match dissolve on place, 1.2 s.
- **Rest:** Panel a, at night, before the change.
- **Phone:** Same idea in the tall framing. Both tall pictures come from one camera.
- **Keep clear:** Clock, bakery roof, trunk: these three must line up to within 2 pixels.
- **Reduced motion:** Panel a, then a 0.5 s fade to 4.1.
- **How:** Three stacked pictures: night, memory edges only, full memory. Opacity only. No live filter or moving mask.
- **Why this technique:** A change of time, made of matched pictures.
- **Needs:** V-14, V-15, O-06, C-A5, C-M7
- **It works if:** Do people say "the same place, long ago"?

## Scene 4: A memory

### 4.1 Someone had made room for them

[Wide](assets/storyboard/scene-4/4.1b.jpg) · [phone](assets/storyboard/scene-4/4.1b-phone.jpg) · beat 4A · 8 s · WS to MWS · class C · tier 2

| Seconds    | What happens                                                                      |
| ---------- | --------------------------------------------------------------------------------- |
| 0.0 to 1.0 | Hold. Let the place be recognised                                                 |
| 0.4 to 5.0 | "Arthur remembered how June had once been a stranger here, too."                  |
| 1.0 to 6.4 | Push in, across two views                                                         |
| 1.4        | June's eyes move from the tree to the resident: one swap                          |
| 3.4 to 4.0 | Dissolve from the far view to the near one. The resident now reaches for the case |
| 5.2 to 7.7 | "Someone had made room for them."                                                 |
| 5.4 to 5.8 | June's smile arrives on "made room": 4 face drawings                              |
| 8.0        | Beat rests                                                                        |

- **Purpose:** Arthur and June were once where Elian is now. The spot is the same spot.
- **The visitor sees:** The same square, younger, on paper. Someone walks up to two newcomers and puts out a hand.
- **Moves:** The camera, after a pause. Then June's face.
- **Stays still:** Buildings, and everyone's feet.
- **People:** **June:** unsure, then welcomed. **Young Arthur:** stiff and polite, one softening of the mouth. **The resident:** still. A sketch, never a character.
- **Surroundings:** Half the snow, cream.
- **Camera:** Push in 1.71 times (phone 1.46), shared between two views, `travel`.
- **Words:** Narrator: "Arthur remembered how June had once been a stranger here, too." Narrator: "Someone had made room for them."
- **Sound:** The held note, and voices with no words. **Leave out the "case set down" in the storyboard notes: the case stays in his hand.**
- **Leads on:** Dissolve through bare paper, 0.6 s, as if a page were turned.
- **Rest:** Panel b. Both sentences readable.
- **Phone:** Starts closer. The three people fill the width at the end.
- **Keep clear:** The open hand, the case, June's face.
- **Reduced motion:** Panel a, then panel b.
- **How:** Two views, each covering half the move. **June and young Arthur swap sides between the panels.** Keep June to the right of him in both, or she will jump during the dissolve.
- **Why this technique:** A slow move made of two pictures, with people who barely stir.
- **Needs:** V-15, V-16, C-R1, C-Y1, C-J1, T-8, C-J2, P-8
- **It works if:** Is June recognised as a newcomer, like Elian?

### 4.2 Leave a little room

[Wide](assets/storyboard/scene-4/4.2b.jpg) · [phone](assets/storyboard/scene-4/4.2b-phone.jpg) · beat 4B · 5.5 s · MS · class D · tier 2

| Seconds     | What happens                                       |
| ----------- | -------------------------------------------------- |
| -0.6 to 0.0 | Arrives through bare paper                         |
| 0.0         | She is looking at the branch, hand open beneath it |
| 0.6 to 2.2  | "Leave a little room." Said to the branch          |
| 2.2 to 2.8  | She turns to him: 6 drawings                       |
| 2.6 to 5.2  | "You never know who might need it." Said to him    |
| 5.5         | Beat rests                                         |

- **Purpose:** June gives the branch its meaning in her own words.
- **The visitor sees:** June shows young Arthur a bare branch as if it were a seat at a table.
- **Moves:** June turns to him, once.
- **Stays still:** **Her hand at the branch.** Young Arthur, camera, tree.
- **People:** **June:** light, certain, close to laughing. **Young Arthur:** his head moves a few degrees from the branch to her, at 3.0.
- **Surroundings:** A few cream flakes.
- **Camera:** Still.
- **Words:** June: "Leave a little room. You never know who might need it."
- **Sound:** Her voice, close. The held note underneath.
- **Leads on:** Cut in to the branch she is showing.
- **Rest:** Panel b.
- **Phone:** June left of centre, whole figure. Arthur behind her at the right.
- **Keep clear:** Her hand and the branch tip (about 32% to 42% across), her face.
- **Reduced motion:** Panel a, then panel b.
- **How:** **In the panels she changes arms as she turns.** In the final drawings she keeps the same left arm out and looks back over that shoulder, so the hand can stay.
- **Why this technique:** One turn of the head gives the line to a person, not to the air.
- **Needs:** V-17, C-J3, C-J4, C-Y3, R-7
- **It works if:** Does the hand stay exactly where it was?

### 4.3 The same for others

[Wide](assets/storyboard/scene-4/4.3a.jpg) · [phone](assets/storyboard/scene-4/4.3a-phone.jpg) · beat 4C · 4.5 s · MWS · class C · tier 1

| Seconds    | What happens                                                                                 |
| ---------- | -------------------------------------------------------------------------------------------- |
| 0.0        | Cut from June's hand                                                                         |
| 0.2 to 4.4 | "She wanted the tree to do the same for others."                                             |
| 3.3 to 4.1 | **Played straight through:** colour returns from the middle, with Mia in it, on "for others" |
| 3.7 to 4.5 | The edges follow. The memory is gone                                                         |
| 4.5        | Continues as 5.1                                                                             |

- **Purpose:** Leaves the memory through the branch itself. An empty place, waiting.
- **The visitor sees:** A bare branch and empty snow, on paper. Then colour comes back, and someone is standing there.
- **Moves:** Only light and colour.
- **Stays still:** The branch. It is the one thing both times share.
- **People:** None in the memory. Mia is already in the picture that arrives.
- **Surroundings:** Snow returns to white and to its full amount.
- **Camera:** Still. Identical branch position to 5.1.
- **Words:** Narrator: "She wanted the tree to do the same for others."
- **Sound:** The held note lets go. The wind comes back first, then the small sounds.
- **Leads on:** Match dissolve on the branch, 1.2 s.
- **Rest:** **Visitor-led:** rests on the empty memory, then Continue brings the colour back.
- **Phone:** Same register in the tall framing.
- **Keep clear:** Branch tip at 46% across wide, 26% phone. The space below it.
- **Reduced motion:** The memory picture, then a 0.5 s fade to 5.1.
- **How:** Three stacked pictures: memory, present with transparent edges, full present. Opacity only. The branch must match to within 2 pixels.
- **Why this technique:** The return. The mirror of 3.4.
- **Needs:** V-18, V-19, O-07
- **It works if:** Does the empty space feel filled when Mia appears?

## Scene 5: The little star

### 5.1 Someone is coming

[Wide](assets/storyboard/scene-5/5.1b.jpg) · [phone](assets/storyboard/scene-5/5.1b-phone.jpg) · beat 5A · 3 s · MWS · class D · tier 2

| Seconds    | What happens                                                  |
| ---------- | ------------------------------------------------------------- |
| 0.0 to 0.7 | Two quick folds: two hand drawings                            |
| 0.7        | The star is whole: one swap                                   |
| 0.6 to 1.8 | Elian walks in from the right edge: three held steps of 0.4 s |
| 1.8        | He stops and looks up at the tree. His steps stop             |
| 2.0 to 2.3 | Mia hears it. Head up, then brows: 4 drawings                 |
| 3.0        | Cut to 5.2                                                    |

- **Purpose:** Mia finishes as Elian arrives. The two threads meet under the branch.
- **The visitor sees:** Mia makes the last fold. She looks up. Elian has come.
- **Moves:** Her hands, then Elian's steps, then her head.
- **Stays still:** Branch, camera, bakery.
- **People:** **Mia:** busy, then alert. **Elian:** hand on the strap, looking up, has not seen her.
- **Surroundings:** Snow.
- **Camera:** Still.
- **Words:** None. The picture speaks.
- **Sound:** Two folds. Steps that stop.
- **Leads on:** Cut to the two of them.
- **Rest:** Runs on into 5.2.
- **Phone:** He enters just inside the right edge and stops at 77% across.
- **Keep clear:** The star in her hands, Elian clear of the lamp post.
- **Reduced motion:** Panel b.
- **How:** Fallback: Elian is there from the start, still. Do not fade him in: a person who fades in is a ghost.
- **Why this technique:** Two people's actions meet in one picture.
- **Needs:** V-19, C-M8, C-M9, C-E6, C-E7, R-8, P-4, P-2, F-1
- **It works if:** Do we know he walked here by himself?

### 5.2 For you

[Wide](assets/storyboard/scene-5/5.2a.jpg) · [phone](assets/storyboard/scene-5/5.2a-phone.jpg) · beat 5A · 2.5 s · MS · class D · tier 2

| Seconds    | What happens                                                               |
| ---------- | -------------------------------------------------------------------------- |
| 0.0        | Cut. Mia's arms are out. Elian has bent down, hands open, not yet touching |
| 0.5 to 0.9 | His hands arrive under the star: 4 drawings                                |
| 0.9        | **Four hands. Everything stops**                                           |
| 0.9 to 2.5 | Held                                                                       |
| 2.5        | Beat rests. The hold goes on                                               |

- **Purpose:** The giving, with nothing else in the way.
- **The visitor sees:** Mia holds the star up. Elian bends and puts his hands under hers.
- **Moves:** Elian's hands, the last 8 cm. Nothing else.
- **Stays still:** Mia's arms, both faces, the bag on the snow, the camera.
- **People:** **Mia:** looks at his face to see if he likes it. **Elian:** surprised, looks at the star, says nothing.
- **Surroundings:** Snow.
- **Camera:** Still.
- **Words:** None. The picture speaks.
- **Sound:** Nothing but the snow.
- **Leads on:** Cut to what he sees.
- **Rest:** The panel.
- **Phone:** Both upright, hands in the centre.
- **Keep clear:** The star and four hands (about 50% across, 55% down), both faces.
- **Reduced motion:** The panel, still.
- **How:** Two holds of both people in one drawing, and one short run. Without the run, use the panel from the first frame.
- **Why this technique:** Four hands on one star. It has to be one drawing.
- **Needs:** V-20, T-4, T-5, R-13, P-1, P-7, F-1
- **It works if:** Can you see that she does not let go until he has it?

### 5.3 There's room for you

[Wide](assets/storyboard/scene-5/5.3a.jpg) · [phone](assets/storyboard/scene-5/5.3a-phone.jpg) · beat 5B · 2.5 s · ECU · class A · tier 3

| Seconds    | What happens                                                |
| ---------- | ----------------------------------------------------------- |
| 0.0        | Cut on his look. Words are readable from the first frame    |
| 1.3 to 1.6 | His thumb moves a few millimetres along the edge (optional) |
| 2.5        | Beat rests                                                  |

- **Purpose:** The words must be read, so they get a picture of their own.
- **The visitor sees:** His own hands, and four words in a child's writing.
- **Moves:** One thumb, once. Optional.
- **Stays still:** Everything else. No snow.
- **People:** **Elian:** hands only, holding it as if it might tear.
- **Surroundings:** None.
- **Camera:** Still. His own view.
- **Words:** On the star: "There's room for you."
- **Sound:** One breath, his.
- **Leads on:** Cut back to his face.
- **Rest:** The panel.
- **Phone:** The star fills the width.
- **Keep clear:** Every word. Nothing may cover the star.
- **Reduced motion:** The panel, still.
- **How:** The handwriting is a drawing. The same words are real text for screen readers and in the caption. The wool lies loosely over his fingers, not straight up.
- **Why this technique:** It is there to be read.
- **Needs:** V-22, C-E8, P-1, P-5
- **It works if:** Can it be read in one look on a 320-pixel phone?

### 5.4 A nod

[Wide](assets/storyboard/scene-5/5.4b.jpg) · [phone](assets/storyboard/scene-5/5.4b-phone.jpg) · beat 5C · 3 s · MS · class D · tier 1

| Seconds    | What happens                                                                                              |
| ---------- | --------------------------------------------------------------------------------------------------------- |
| 0.0 to 0.4 | Elian still looks at the star                                                                             |
| 0.4 to 0.8 | His eyes, then head, go up to the branch                                                                  |
| 1.1 to 1.5 | He turns to Arthur. Brows ask                                                                             |
| 1.5 to 1.7 | Nobody moves. Arthur has understood                                                                       |
| 1.7 to 2.3 | **The nod:** 8 degrees down in 0.25 s, up in 0.35 s. His hand opens under the branch in the same drawings |
| 2.3 to 3.0 | Held. Silence                                                                                             |
| 3.0        | Beat rests                                                                                                |

- **Purpose:** He looks at the branch, then for permission. Arthur opens the tradition for the first time since June.
- **The visitor sees:** Elian looks from the star to the bare branch, then to Arthur. Arthur nods, and his hand opens under the branch.
- **Moves:** Elian's eyes and head. Then Arthur's head and hand.
- **Stays still:** The star at Elian's chest, the branch, the camera.
- **People:** **Elian:** asks if it is really for him. **Arthur:** gives what June gave, with the same open palm. No smile until the nod is over.
- **Surroundings:** One ornament turns (decoration). Snow.
- **Camera:** Still.
- **Words:** None. The picture speaks.
- **Sound:** Near silence. If anything, one ornament.
- **Leads on:** No cut: the same framing carries on into 5.5.
- **Rest:** Panel b.
- **Phone:** One step further back, both men whole.
- **Keep clear:** Branch tip (51% across wide, 46% phone), both faces, Arthur's hand.
- **Reduced motion:** Panel a, then panel b.
- **How:** Elian: two short head runs. Arthur: one run of 7 of head and arm. Never both at once.
- **Why this technique:** A question and an answer without words.
- **Needs:** V-21, B-02, C-A6, C-A7, C-E9, R-9, R-10, P-2, P-7, F-1
- **It works if:** Can someone say what Elian asked and what Arthur answered?

### 5.5 Together

[Wide](assets/storyboard/scene-5/5.5b.jpg) · [phone](assets/storyboard/scene-5/5.5b-phone.jpg) · beat 5D · 4 s · MS · class E · tier 1

| Seconds    | What happens                                                                                                 |
| ---------- | ------------------------------------------------------------------------------------------------------------ |
| 0.0 to 0.5 | **1 Star ready, 2 Arthur steadies.** His hand closes on the branch and draws it 2 degrees down, within reach |
| 0.5 to 1.1 | **3 Star is raised.** Elian's far hand goes up with the thread, near hand under the star                     |
| 1.1 to 2.0 | **4 Thread goes over.** Fingers among the needles: two drawings, slow                                        |
| 2.0 to 2.3 | **5 He lets go.** Near hand first, then the thread. First piano note at 2.3                                  |
| 2.3 to 2.8 | Arthur's hand leaves. The branch returns once                                                                |
| 2.1 to 2.7 | The star becomes slightly paler as it takes the tree's light                                                 |
| 2.3 to 4.0 | **6 It swings and begins to settle**                                                                         |
| 4.0        | Cut to 5.6: **7 Pause**                                                                                      |

- **Purpose:** The central action. It has to be physically true: he ties it, Arthur steadies.
- **The visitor sees:** Arthur steadies the branch. Elian lifts the star, passes the thread over, and lets go.
- **Moves:** One action at a time, in seven stages.
- **Stays still:** Camera, feet, Arthur's eyes on the branch.
- **People:** **Elian:** slow, careful. After letting go his hand stays open in the air, then comes down a little. **Arthur:** helps and does not take over. Looks at the star, not at him.
- **Surroundings:** The branch and star (essential). Snow.
- **Camera:** Still. The camera does not help them.
- **Words:** None. The picture speaks.
- **Sound:** Thread over needles at 1.2. One piano note at 2.3. No other music.
- **Leads on:** Cut in.
- **Rest:** Runs on into 5.6.
- **Phone:** Star in the centre, both men whole.
- **Keep clear:** Thread, star, both men's hands, Elian's face.
- **Reduced motion:** Panels a, b and c in turn.
- **How:** Until 2.3 the men, thread, star and branch tip are one drawing. At 2.3 the tip and star become the live layers, in exactly the same place. In panel b Elian's fingers are beside the thread: in the final drawing they hold it.
- **Why this technique:** Held drawings for the two men, then a live branch and star from the moment they let go.
- **Needs:** V-21, B-02, T-6, T-7, C-A8, C-E10, R-11, R-12, P-2, P-5, P-7, F-1, F-4
- **It works if:** Is it plain that Elian hung it and Arthur helped?

### 5.6 It stays

[Wide](assets/storyboard/scene-5/5.6a.jpg) · [phone](assets/storyboard/scene-5/5.6a-phone.jpg) · beat 5D · 2 s · CU · class B · tier 1

| Seconds   | What happens                                                      |
| --------- | ----------------------------------------------------------------- |
| 0.0       | Cut. The swing carries on from 5.5 without a jump, under 1 degree |
| about 1.8 | It is still                                                       |
| 2.0       | Beat rests                                                        |

- **Purpose:** The same picture as 1.3. Only the star is new.
- **The visitor sees:** The same picture as 1.3. Now there is a star.
- **Moves:** The star, less and less.
- **Stays still:** Everything. Then the star too.
- **People:** None.
- **Surroundings:** Star (essential). Snow falls behind.
- **Camera:** Still. Identical to 1.3.
- **Words:** None. The picture speaks.
- **Sound:** The piano note rings out. Then nothing.
- **Leads on:** Cut to someone else who is watching.
- **Rest:** The star, perfectly still.
- **Phone:** Same framing as 1.3 on the phone.
- **Keep clear:** The star against the dark door.
- **Reduced motion:** The panel, still.
- **How:** The same files as 1.3 plus the star layer. One clock carries the swing across the cut.
- **Why this technique:** One small thing stops moving.
- **Needs:** V-04, B-01, P-2, F-1
- **It works if:** Does anyone say, unprompted, that it is the branch from the beginning?

## Scene 6: The light we leave on

### 6.1 From the doorway

[Wide](assets/storyboard/scene-6/6.1a.jpg) · [phone](assets/storyboard/scene-6/6.1a-phone.jpg) · beat 6A · 4 s · WS · class A · tier 3

| Seconds    | What happens                                      |
| ---------- | ------------------------------------------------- |
| 0.0        | Cut                                               |
| 0.4 to 3.7 | "You never really know what someone is carrying." |
| 1.0 to 3.2 | Her shoulders rise and fall once                  |
| 4.0        | Cut to 6.2                                        |

- **Purpose:** Clara sees where her small kindness went.
- **The visitor sees:** Clara from behind, in her doorway. Across the snow, three people at the tree.
- **Moves:** Clara breathes once. Snow outside.
- **Stays still:** Everyone else.
- **People:** **Clara:** hands together. She has stopped work. **The three:** one small still drawing.
- **Surroundings:** Snow outside only, behind Clara and the door.
- **Camera:** Still.
- **Words:** Narrator: "You never really know what someone is carrying."
- **Sound:** The shop, quiet. The piano goes on from 5.5's note.
- **Leads on:** Cut.
- **Rest:** Runs on into 6.2.
- **Phone:** Clara cropped at lower left, tree above, the group between.
- **Keep clear:** The group and star (about 43% across). Words at lower right.
- **Reduced motion:** The panel, still.
- **How:** Door edge and Clara above the snow canvas. **Draw Elian's bag by the group:** it was set down in 5.2 and is missing here.
- **Why this technique:** Looking is the action.
- **Needs:** V-23, C-C4, C-A10, C-M10, C-E11, P-3, P-7, F-1
- **It works if:** Is Clara a witness, not a person left out?

### 6.2 Off the clock

[Wide](assets/storyboard/scene-6/6.2a.jpg) · [phone](assets/storyboard/scene-6/6.2a-phone.jpg) · beat 6A · 2 s · MWS · class A · tier 3

| Seconds    | What happens                                       |
| ---------- | -------------------------------------------------- |
| 0.0        | Cut                                                |
| 0.3 to 1.6 | "So be gentle."                                    |
| 0.5 to 1.7 | One pale breath drifts 3% of the width and is gone |
| 2.0        | Beat rests                                         |

- **Purpose:** The man who brought him is still here. The bus is going nowhere.
- **The visitor sees:** Samuel beside his bus, looking down the lane. The bus is going nowhere.
- **Moves:** One breath in the cold air.
- **Stays still:** The bus. Always.
- **People:** **Samuel:** settled, hands folded, a private smile.
- **Surroundings:** Breath (decoration). Snow.
- **Camera:** Still.
- **Words:** Narrator: "So be gentle."
- **Sound:** Metal ticking as it cools, twice.
- **Leads on:** Cut.
- **Rest:** The panel. Both lines readable.
- **Phone:** Samuel central, bus cropped.
- **Keep clear:** His face. The closed door.
- **Reduced motion:** The panel, still.
- **How:** One picture, one breath shape with opacity and position.
- **Why this technique:** A short portrait.
- **Needs:** V-24, C-S2, F-1, F-3
- **It works if:** Does he look content to be there?

### 6.3 Make room

[Wide](assets/storyboard/scene-6/6.3a.jpg) · [phone](assets/storyboard/scene-6/6.3a-phone.jpg) · beat 6B · 2 s · MCU · class B · tier 3

| Seconds    | What happens                                                    |
| ---------- | --------------------------------------------------------------- |
| 0.0        | Cut                                                             |
| 0.5 to 1.3 | "Make room."                                                    |
| 1.3 to 1.9 | His shoulders come down: 0.5% of the picture's height, `settle` |
| 2.0        | Beat rests                                                      |

- **Purpose:** Arthur and the star. June is remembered and not shown.
- **The visitor sees:** Arthur and the star, level with each other.
- **Moves:** His shoulders, down by a few millimetres.
- **Stays still:** The star, his eyes, the camera.
- **People:** **Arthur:** half-closed eyes, a small smile. He still misses her, and it is all right.
- **Surroundings:** Far snow only.
- **Camera:** Still.
- **Words:** Narrator: "Make room."
- **Sound:** The music leaves a gap for the two words.
- **Leads on:** Cut back to the group: the pull-back starts from the star.
- **Rest:** The panel. One slow blink after 3 s.
- **Phone:** Arthur lower left, star upper right.
- **Keep clear:** The space between his face and the star.
- **Reduced motion:** The panel, still.
- **How:** His upper body moves as one layer behind the scarf line. If any join shows, leave it out.
- **Why this technique:** Almost a photograph. One release of the shoulders.
- **Needs:** V-25, C-A9, P-2, F-1
- **It works if:** Is the space between them the subject?

### 6.4 The light we leave on

[Wide](assets/storyboard/scene-6/6.4c.jpg) · [phone](assets/storyboard/scene-6/6.4c-phone.jpg) · beat 6C · 7 s · MWS to EWS · class C · tier 1

| Seconds          | What happens                                                       |
| ---------------- | ------------------------------------------------------------------ |
| 0.0 to 0.8       | Hold on the group                                                  |
| 0.6 to 6.0       | "And if you can, be the reason someone feels a little less alone." |
| 0.8 to 6.2       | Pull back, one unbroken move                                       |
| about 2.4 to 3.1 | Dissolve, group to square                                          |
| about 4.2 to 4.9 | Dissolve, square to town                                           |
| 4.8, 5.3, 5.9    | Far windows come on, 0.5 s each                                    |
| 6.2 to 7.0       | Rest. Only snow                                                    |

- **Purpose:** Gives the moment back to the town. Everyone in those windows is carrying something too.
- **The visitor sees:** Three people and a star. Then the square. Then the town, with all its lit windows.
- **Moves:** The camera only. Three groups of far windows come on near the end.
- **Stays still:** The people. The star, never out of the picture.
- **People:** **Everyone:** still. Mia near Arthur, Elian looking at the star. Clara, tiny, in her doorway from the second view.
- **Surroundings:** Snow. Far windows (valuable). Two smoke columns (decoration).
- **Camera:** The star's surroundings shrink 3.6 times in all: 2.1, then 1.75. One progress value drives all three views, `travel`.
- **Words:** Narrator: "And if you can, be the reason someone feels a little less alone."
- **Sound:** The piano's whole phrase, ending with the words. Then wind.
- **Leads on:** The pull-back slows to nothing. No cut.
- **Rest:** Panel c.
- **Phone:** Same line, taller. Star stays within 50% to 52% across.
- **Keep clear:** The star (50% across; 54%, 66%, then 76% down). Sky right of the tree for words.
- **Reduced motion:** Panels a, b and c in turn.
- **How:** Each view is painted wider than its frame: the group 1.55 times, the square 1.42. The star is one separate layer on top of everything. **Add Elian's bag.**
- **Why this technique:** One slow pull-back built from three painted views.
- **Needs:** V-26, V-27, V-28, O-05, C-A10, C-M10, C-E11, C-C5, P-3, P-7, F-1, F-2
- **It works if:** Can you find the star without searching, in every frame?

### 6.5 Who could use a little light from you?

[Wide](assets/storyboard/scene-6/6.5a.jpg) · [phone](assets/storyboard/scene-6/6.5a-phone.jpg) · beat 6D · 4 s · EWS · class A · tier 3

| Seconds    | What happens                                                     |
| ---------- | ---------------------------------------------------------------- |
| 0.0 to 1.0 | Nothing. Quiet                                                   |
| 0.4 to 0.9 | The narration's caption fades away. It belonged to the last beat |
| 1.0 to 2.2 | "Who could use a little light from you?" fades up                |
| 4.0        | Beat rests. **Never moves on by itself**                         |

- **Purpose:** Turns from their evening to the visitor's, and then is quiet.
- **The visitor sees:** The town. Then a question in the sky.
- **Moves:** The words fade up once. Snow.
- **Stays still:** Everything, for as long as the visitor wants.
- **People:** **Everyone:** small, still there, still together.
- **Surroundings:** Snow. Smoke if it was running.
- **Camera:** Still.
- **Words:** On screen: "Who could use a little light from you?"
- **Sound:** Wind, then nothing new. The line is not spoken.
- **Leads on:** None. A quiet Continue, then the same picture opens into the final environment.
- **Rest:** The panel.
- **Phone:** Words are below the picture, as everywhere else. Sky takes the top third.
- **Keep clear:** Sky right of the treetop, 47% to 97% across and 10% to 25% down.
- **Reduced motion:** The panel. Words fade in 0.5 s.
- **How:** The last view of 6.4, unchanged. The words are real text. The same picture becomes the final environment.
- **Why this technique:** Words, a town and quiet.
- **Needs:** V-28, C-A10, C-M10, C-E11, C-C5, P-3, P-7, F-1, F-2
- **It works if:** Does someone sit with it for a moment before pressing anything?

## Totals

26 shots, 19 beats, 100.3 seconds without pauses. Playing straight through adds about 12 seconds of rests ([details](INTERACTION_SPEC.md#playing-straight-through)), which is inside the two-minute limit.
