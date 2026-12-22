# Character motion guide

How each person moves, gesture by gesture, and why.

**Status:** 20 December 2026. Approved by the owner ([C33](PRODUCT_DECISIONS.md#confirmed)). Designs, roles and words are approved and unchanged. No final poses have been drawn.

Read with the [Motion Bible](MOTION_BIBLE.md) for named speeds, and the [shot breakdown](SHOT_ANIMATION_BREAKDOWN.md) for when each gesture happens. Drawing codes are in the [asset register](ANIMATION_ASSET_REGISTER.md).

## How a person is made to move

| Method                                   | Good for                                | Not for                           |
| ---------------------------------------- | --------------------------------------- | --------------------------------- |
| **Hold**                                 | Most of the story                       |                                   |
| **Swap**, one picture for the next       | Eyes, brows, one small hand change      | Anything that travels             |
| **Run** of 4 to 8 real drawings          | Head turns, arms, two people touching   | Walking more than three steps     |
| **Small layer** moving on a held drawing | Breath, shoulders, an ornament, a thumb | Arms and heads: joints would show |

**Why runs.** The rig stores every pose as numbers, so it can draw the steps between two poses itself. This was tried on 20 December with the draft poses of 3.3, 5.4 and 5.5:

| Measured                                  | Result                                                             |
| ----------------------------------------- | ------------------------------------------------------------------ |
| Time to prepare one drawing               | 0.15 to 0.26 s on this computer. It is done once, before launch    |
| One whole figure, 1,100 pixels tall, WebP | 27 to 34 KB                                                        |
| Head and shoulders only, same size        | 14 to 17 KB                                                        |
| Do the in-betweens hold together?         | Yes for these three. No broken elbows or jumping fingers were seen |

**Not proved:** playback in a browser, larger close-up sizes, two people in one drawing, walking, and any real phone. Nothing from the test was kept in the project.

**Rules**

1. Draw only the part that changes. If just the upper body moves, the legs are a separate held layer, joined under a coat hem or belt line.
2. Two people who touch are always **one drawing**.
3. Every run begins and ends on the exact hold it connects. No jump on the first or last drawing.
4. Feet that stand do not move by a single pixel.
5. Use `grip`, `pinch` and `cradle` in the rig for every hand. Never place one by eye.
6. Faces start from the approved expression sheets.

## Mia

**Quick, then still.** Mia moves in short bursts because an idea has arrived. When something interests her she stops completely. Her feet are planted while her hands are busy.

- Her head turn takes 0.3 s, half of Arthur's.
- Her brows move before her head. A question is visible before it is spoken.
- She gives as Clara gave: two hands, held out, looking at the person.
- Never: hopping, tilting her head to look sweet, a knowing smile, looking at the visitor.

### Mia: makes the first fold

|                                |                                                                                            |
| ------------------------------ | ------------------------------------------------------------------------------------------ |
| **Shot**                       | [2.4](SHOT_ANIMATION_BREAKDOWN.md#scene-2-a-little-warmth)                                 |
| **Starts**                     | Looking down at a flat sheet held in both hands                                            |
| **Ends**                       | The same, one crease made                                                                  |
| **Body**                       | Still, weight even                                                                         |
| **Head**                       | Down 20 degrees, does not move                                                             |
| **Eyes**                       | On the paper                                                                               |
| **Hands and arms**             | Near thumb presses along the crease and lifts                                              |
| **Expression**                 | Mouth closed, a little frown                                                               |
| **What it means**              | A thought is turning into something to do                                                  |
| **How long**                   | 0.2 s, at 0.7 s                                                                            |
| **Why this timing**            | One quick, confident press. A long fold would look like a lesson, and the fold is untested |
| **Easing**                     | Swap                                                                                       |
| **Drawings**                   | C-M3, P-4                                                                                  |
| **Can parts move separately?** | Yes: hands and paper only                                                                  |
| **New drawing needed?**        | Yes, one extra hand drawing                                                                |
| **Importance**                 | Valuable                                                                                   |

### Mia: looks up at the tree

|                                |                                                                           |
| ------------------------------ | ------------------------------------------------------------------------- |
| **Shot**                       | [2.4](SHOT_ANIMATION_BREAKDOWN.md#scene-2-a-little-warmth)                |
| **Starts**                     | Looking down, folding                                                     |
| **Ends**                       | Turned left, looking up past us, half-made star in her hands              |
| **Body**                       | Turns a quarter to the left                                               |
| **Head**                       | Up and left                                                               |
| **Eyes**                       | At the tree                                                               |
| **Hands and arms**             | Hold the paper at her chest                                               |
| **Expression**                 | Brows up, mouth closed                                                    |
| **What it means**              | She has seen who it might be for, without knowing it yet                  |
| **How long**                   | 0.4 s fade, at 1.2 s                                                      |
| **Why this timing**            | A fade, because several folds happen in it. The only one used on a person |
| **Easing**                     | `fade`                                                                    |
| **Drawings**                   | C-M4                                                                      |
| **Can parts move separately?** | No                                                                        |
| **New drawing needed?**        | Yes: draft exists                                                         |
| **Importance**                 | Valuable                                                                  |

### Mia: walks to Arthur

|                                |                                                                     |
| ------------------------------ | ------------------------------------------------------------------- |
| **Shot**                       | [3.1](SHOT_ANIMATION_BREAKDOWN.md#scene-3-the-question)             |
| **Starts**                     | Mid-step, 1.5 m away                                                |
| **Ends**                       | Standing, weight on both feet                                       |
| **Body**                       | Small leaning forward                                               |
| **Head**                       | Up                                                                  |
| **Eyes**                       | At the bare branch, past Arthur                                     |
| **Hands and arms**             | Star held, half folded                                              |
| **Expression**                 | Curious                                                             |
| **What it means**              | Going to find out                                                   |
| **How long**                   | 1.2 s: three steps of 0.4 s                                         |
| **Why this timing**            | A child's short steps. Each foot lands and stays, so nothing slides |
| **Easing**                     | Held steps, no easing                                               |
| **Drawings**                   | C-M5, 3 drawings                                                    |
| **Can parts move separately?** | No                                                                  |
| **New drawing needed?**        | Yes                                                                 |
| **Importance**                 | Decoration                                                          |

### Mia: points and asks

|                                |                                                               |
| ------------------------------ | ------------------------------------------------------------- |
| **Shot**                       | [3.2](SHOT_ANIMATION_BREAKDOWN.md#scene-3-the-question)       |
| **Starts**                     | Arm already up, pointing at the branch tip                    |
| **Ends**                       | The same                                                      |
| **Body**                       | Up on her toes by a little, still                             |
| **Head**                       | Back 10 degrees                                               |
| **Eyes**                       | Branch tip first, then Arthur at the last word                |
| **Hands and arms**             | Far arm points, near hand keeps the paper                     |
| **Expression**                 | Brows lift on "why"                                           |
| **What it means**              | Pure curiosity. She has no idea that it matters               |
| **How long**                   | Held for 3.3 s. Brows 0.15 s                                  |
| **Why this timing**            | The stillness of the arm makes the line from finger to branch |
| **Easing**                     | Swap                                                          |
| **Drawings**                   | C-M6, two face pictures                                       |
| **Can parts move separately?** | Yes: eyes and brows                                           |
| **New drawing needed?**        | Draft exists                                                  |
| **Importance**                 | Pose essential, brows decoration                              |

### Mia: finishes and looks up

|                                |                                                               |
| ------------------------------ | ------------------------------------------------------------- |
| **Shot**                       | [5.1](SHOT_ANIMATION_BREAKDOWN.md#scene-5-the-little-star)    |
| **Starts**                     | Head down, last point half folded                             |
| **Ends**                       | Star whole in her hands, looking at Elian                     |
| **Body**                       | Turns slightly right                                          |
| **Head**                       | Up and right, 35 degrees                                      |
| **Eyes**                       | Paper, then Elian                                             |
| **Hands and arms**             | Two quick folds, then still                                   |
| **Expression**                 | Busy, then open. Brows last                                   |
| **What it means**              | The star is ready at the moment the person arrives            |
| **How long**                   | Folds 0.7 s. Head 0.3 s                                       |
| **Why this timing**            | Her hands are faster than in 2.4, because she has learned how |
| **Easing**                     | `look`                                                        |
| **Drawings**                   | C-M8, C-M9, R-8, 4 drawings                                   |
| **Can parts move separately?** | Hands and head                                                |
| **New drawing needed?**        | Draft exists                                                  |
| **Importance**                 | Valuable                                                      |

### Mia: gives the star

|                                |                                                                                    |
| ------------------------------ | ---------------------------------------------------------------------------------- |
| **Shot**                       | [5.2](SHOT_ANIMATION_BREAKDOWN.md#scene-5-the-little-star)                         |
| **Starts**                     | Arms straight out, star in both hands                                              |
| **Ends**                       | The same, with his hands under hers                                                |
| **Body**                       | Leaning in by 2 degrees, still                                                     |
| **Head**                       | Up                                                                                 |
| **Eyes**                       | **On his face, not on the star**                                                   |
| **Hands and arms**             | Do not move. She lets him come to it                                               |
| **Expression**                 | Hopeful, a little shy                                                              |
| **What it means**              | "Is this all right?"                                                               |
| **How long**                   | Still throughout                                                                   |
| **Why this timing**            | She offers and waits. Pushing it at him would make it a present, not an invitation |
| **Easing**                     | None                                                                               |
| **Drawings**                   | T-4, T-5                                                                           |
| **Can parts move separately?** | No: one drawing of both                                                            |
| **New drawing needed?**        | Draft exists, must be redrawn together                                             |
| **Importance**                 | Essential pose                                                                     |

## Arthur

**Careful, never frail.** Arthur has done this work for decades. He moves one thing at a time and finishes it. His face is half hidden by a beard, so his eyes, brows and hands do the acting.

- His range is half of Mia's. If a movement is noticeable, it is probably too large.
- His hands are steady. A tremble would make him a symbol of age.
- Grief shows as **stopping**, not as sadness. Never a tear, a sigh, a bowed head or a hand over the eyes.
- He leans forward a little, even at rest.

### Arthur: straightens an ornament

|                                |                                                         |
| ------------------------------ | ------------------------------------------------------- |
| **Shot**                       | [3.1](SHOT_ANIMATION_BREAKDOWN.md#scene-3-the-question) |
| **Starts**                     | Both hands on one hanging ornament                      |
| **Ends**                       | The same, ornament turned                               |
| **Body**                       | Leaning in 3 degrees                                    |
| **Head**                       | Level, in profile                                       |
| **Eyes**                       | On the ornament                                         |
| **Hands and arms**             | Two fingers turn it 8 degrees                           |
| **Expression**                 | Content                                                 |
| **What it means**              | Ordinary care, done many times                          |
| **How long**                   | 0.6 s                                                   |
| **Why this timing**            | Slow enough to be care, short enough to be habit        |
| **Easing**                     | `settle`                                                |
| **Drawings**                   | C-A1, ornament layer                                    |
| **Can parts move separately?** | Yes: the ornament only                                  |
| **New drawing needed?**        | Draft exists                                            |
| **Importance**                 | Decoration                                              |

### Arthur: bends to listen

|                                |                                                                |
| ------------------------------ | -------------------------------------------------------------- |
| **Shot**                       | [3.2](SHOT_ANIMATION_BREAKDOWN.md#scene-3-the-question)        |
| **Starts**                     | Upright, half turned to the tree                               |
| **Ends**                       | Bent 5 degrees towards Mia, hands together                     |
| **Body**                       | Bends from the hips                                            |
| **Head**                       | Down 8 degrees                                                 |
| **Eyes**                       | From tree to Mia's face                                        |
| **Hands and arms**             | Leave the ornament and meet in front                           |
| **Expression**                 | Friendly, ready for an easy question                           |
| **What it means**              | She has his full attention                                     |
| **How long**                   | 0.6 s, from 1.0 s                                              |
| **Why this timing**            | Begins after her third word: he hears a voice, then a question |
| **Easing**                     | `look`                                                         |
| **Drawings**                   | C-A2, optional run                                             |
| **Can parts move separately?** | Upper body                                                     |
| **New drawing needed?**        | Draft exists                                                   |
| **Importance**                 | Decoration                                                     |

### Arthur: is caught by the question

|                                |                                                                                                 |
| ------------------------------ | ----------------------------------------------------------------------------------------------- |
| **Shot**                       | [3.3](SHOT_ANIMATION_BREAKDOWN.md#scene-3-the-question)                                         |
| **Starts**                     | Looking down at Mia                                                                             |
| **Ends**                       | The same, brows up                                                                              |
| **Body**                       | Still                                                                                           |
| **Head**                       | Still                                                                                           |
| **Eyes**                       | On Mia                                                                                          |
| **Hands and arms**             | Together, still                                                                                 |
| **Expression**                 | Brows lift, mouth opens a little                                                                |
| **What it means**              | Nobody has asked him this since June died                                                       |
| **How long**                   | 0.2 s, then held for the line                                                                   |
| **Why this timing**            | He is surprised before he is moved. The answer comes out plainly because he has not prepared it |
| **Easing**                     | Swap                                                                                            |
| **Drawings**                   | C-A3, one face picture                                                                          |
| **Can parts move separately?** | Yes: face                                                                                       |
| **New drawing needed?**        | Approved expression exists                                                                      |
| **Importance**                 | **Essential**                                                                                   |

### Arthur: remembers June

|                                |                                                                                                        |
| ------------------------------ | ------------------------------------------------------------------------------------------------------ |
| **Shot**                       | [3.3](SHOT_ANIMATION_BREAKDOWN.md#scene-3-the-question)                                                |
| **Starts**                     | Looking down at Mia                                                                                    |
| **Ends**                       | Looking up along the branch, one hand on the scarf                                                     |
| **Body**                       | Unfolds by 1 degree                                                                                    |
| **Head**                       | Turns 45 degrees and lifts, over 0.6 s                                                                 |
| **Eyes**                       | Leave first, 0.1 s before the head                                                                     |
| **Hands and arms**             | One hand rises to the scarf, 0.2 s after the head starts, and rests                                    |
| **Expression**                 | Eyes soften. Nearly a smile                                                                            |
| **What it means**              | Love, still here. Not loss                                                                             |
| **How long**                   | 0.9 s in all, from 2.3 s                                                                               |
| **Why this timing**            | Eyes go at once: memory is sudden. The head follows slowly, and the hand last, as if it went by itself |
| **Easing**                     | `look`                                                                                                 |
| **Drawings**                   | C-A3, C-A4, R-6, 7 drawings                                                                            |
| **Can parts move separately?** | No: one run of the upper body                                                                          |
| **New drawing needed?**        | End pose approved. In-betweens drawn by the rig                                                        |
| **Importance**                 | **Essential**                                                                                          |

### Arthur: nods

|                                |                                                                                                                 |
| ------------------------------ | --------------------------------------------------------------------------------------------------------------- |
| **Shot**                       | [5.4](SHOT_ANIMATION_BREAKDOWN.md#scene-5-the-little-star)                                                      |
| **Starts**                     | Watching Elian, hands low                                                                                       |
| **Ends**                       | The same, one hand open under the branch                                                                        |
| **Body**                       | Still                                                                                                           |
| **Head**                       | Down 8 degrees and up                                                                                           |
| **Eyes**                       | On Elian throughout                                                                                             |
| **Hands and arms**             | Far hand rises, palm open, towards the branch                                                                   |
| **Expression**                 | Serious until the nod is over, then warm                                                                        |
| **What it means**              | Permission, and an invitation. He passes on what June gave                                                      |
| **How long**                   | 0.6 s, from 1.7 s                                                                                               |
| **Why this timing**            | 0.2 s of nothing comes first: he has understood. Down 0.25 s, up 0.35 s, because the slow return is the welcome |
| **Easing**                     | `look`                                                                                                          |
| **Drawings**                   | C-A6, C-A7, R-10, 7 drawings                                                                                    |
| **Can parts move separately?** | No                                                                                                              |
| **New drawing needed?**        | Draft exists                                                                                                    |
| **Importance**                 | **Essential**                                                                                                   |

### Arthur: steadies the branch

|                                |                                                                  |
| ------------------------------ | ---------------------------------------------------------------- |
| **Shot**                       | [5.5](SHOT_ANIMATION_BREAKDOWN.md#scene-5-the-little-star)       |
| **Starts**                     | Hand open under the branch                                       |
| **Ends**                       | Hand closed round it from behind                                 |
| **Body**                       | Leans 2 degrees                                                  |
| **Head**                       | Up                                                               |
| **Eyes**                       | On the branch, not on Elian                                      |
| **Hands and arms**             | Closes on the branch and draws it down 2 degrees                 |
| **Expression**                 | Concentrating, kind                                              |
| **What it means**              | He makes it easy for someone else to do                          |
| **How long**                   | 0.5 s                                                            |
| **Why this timing**            | Finished before Elian lifts the star, so the help is ready first |
| **Easing**                     | `look`                                                           |
| **Drawings**                   | T-6                                                              |
| **Can parts move separately?** | No: one drawing with Elian                                       |
| **New drawing needed?**        | Draft exists, must be redrawn together                           |
| **Importance**                 | **Essential**                                                    |

### Arthur: lets go

|                                |                                                            |
| ------------------------------ | ---------------------------------------------------------- |
| **Shot**                       | [5.5](SHOT_ANIMATION_BREAKDOWN.md#scene-5-the-little-star) |
| **Starts**                     | Hand on the branch                                         |
| **Ends**                       | Both hands low and quiet                                   |
| **Body**                       | Upright                                                    |
| **Head**                       | Follows the star                                           |
| **Eyes**                       | On the star                                                |
| **Hands and arms**             | Opens, lowers                                              |
| **Expression**                 | A small smile                                              |
| **What it means**              | It is done, and he did not do it                           |
| **How long**                   | 0.5 s, from 2.3 s                                          |
| **Why this timing**            | After Elian lets go, never before                          |
| **Easing**                     | `look`                                                     |
| **Drawings**                   | C-A8, R-12                                                 |
| **Can parts move separately?** | No                                                         |
| **New drawing needed?**        | Draft exists                                               |
| **Importance**                 | **Essential**                                              |

### Arthur: makes room

|                                |                                                                  |
| ------------------------------ | ---------------------------------------------------------------- |
| **Shot**                       | [6.3](SHOT_ANIMATION_BREAKDOWN.md#scene-6-the-light-we-leave-on) |
| **Starts**                     | Looking at the star                                              |
| **Ends**                       | The same, shoulders lower                                        |
| **Body**                       | Upper body down 0.5% of the picture                              |
| **Head**                       | Still                                                            |
| **Eyes**                       | Half closed, steady                                              |
| **Hands and arms**             | Still                                                            |
| **Expression**                 | A small smile                                                    |
| **What it means**              | He can hold the memory and the evening together                  |
| **How long**                   | 0.6 s, from 1.3 s                                                |
| **Why this timing**            | After the words, as an answer to them                            |
| **Easing**                     | `settle`                                                         |
| **Drawings**                   | C-A9                                                             |
| **Can parts move separately?** | Yes: upper body behind the scarf line                            |
| **New drawing needed?**        | Approved expression exists                                       |
| **Importance**                 | Decoration                                                       |

## Clara

**Practical.** Clara always has something in her hands. When she gives attention she stops working first, and that stop is how we see that she cares.

- She looks at faces, not at what she is giving.
- She keeps a polite distance and never touches Elian.
- Never: hands clasped in delight, head on one side, a glance to see who is watching.

### Clara: notices him

|                                |                                                                                                                       |
| ------------------------------ | --------------------------------------------------------------------------------------------------------------------- |
| **Shot**                       | [2.1](SHOT_ANIMATION_BREAKDOWN.md#scene-2-a-little-warmth)                                                            |
| **Starts**                     | Wiping her hands, eyes down                                                                                           |
| **Ends**                       | Looking at Elian, one hand at her chest                                                                               |
| **Body**                       | Straightens slightly                                                                                                  |
| **Head**                       | Up 15 degrees and round                                                                                               |
| **Eyes**                       | Up first                                                                                                              |
| **Hands and arms**             | One stops wiping and rises                                                                                            |
| **Expression**                 | Brows up, then half a smile                                                                                           |
| **What it means**              | There is somebody out there in the cold                                                                               |
| **How long**                   | 0.6 s, from 2.1 s                                                                                                     |
| **Why this timing**            | The camera has already stopped, so the visitor sees her see him. The smile comes last: she notices before she decides |
| **Easing**                     | `look`                                                                                                                |
| **Drawings**                   | C-C1, C-C2, R-3, 6 drawings                                                                                           |
| **Can parts move separately?** | No                                                                                                                    |
| **New drawing needed?**        | Both poses approved                                                                                                   |
| **Importance**                 | Valuable                                                                                                              |

### Clara: gives the pastry

|                                |                                                                |
| ------------------------------ | -------------------------------------------------------------- |
| **Shot**                       | [2.2](SHOT_ANIMATION_BREAKDOWN.md#scene-2-a-little-warmth)     |
| **Starts**                     | Arms out, pastry in both hands                                 |
| **Ends**                       | Hands empty, folded                                            |
| **Body**                       | Leaning out 3 degrees, then upright                            |
| **Head**                       | Still                                                          |
| **Eyes**                       | On his face throughout                                         |
| **Hands and arms**             | Hold until his hands are round it, 0.3 s together, then leave  |
| **Expression**                 | Easy smile                                                     |
| **What it means**              | "Take it. It's only a pastry."                                 |
| **How long**                   | 0.4 s to let go, after 0.3 s shared                            |
| **Why this timing**            | She lets go second. If she let go first it would be a delivery |
| **Easing**                     | `look`                                                         |
| **Drawings**                   | T-1, T-2, T-3, R-4                                             |
| **Can parts move separately?** | No: one drawing of both                                        |
| **New drawing needed?**        | First and last drafts exist. **Middle one is new**             |
| **Importance**                 | Valuable                                                       |

### Clara: shows him the tree

|                                |                                                                            |
| ------------------------------ | -------------------------------------------------------------------------- |
| **Shot**                       | [2.3](SHOT_ANIMATION_BREAKDOWN.md#scene-2-a-little-warmth)                 |
| **Starts**                     | Right arm nearly out                                                       |
| **Ends**                       | Right arm out, palm open                                                   |
| **Body**                       | Turned to him, arm away from him                                           |
| **Head**                       | Towards him                                                                |
| **Eyes**                       | On him, not on the tree                                                    |
| **Hands and arms**             | Opens from the wrist                                                       |
| **Expression**                 | Warm, practical                                                            |
| **What it means**              | An invitation, not an order                                                |
| **How long**                   | 0.3 s, then held                                                           |
| **Why this timing**            | The cut has done most of the gesture. Her arm stays out for the whole line |
| **Easing**                     | Swap                                                                       |
| **Drawings**                   | C-C3                                                                       |
| **Can parts move separately?** | Yes: forearm                                                               |
| **New drawing needed?**        | Draft exists                                                               |
| **Importance**                 | Decoration                                                                 |

### Clara: watches from her door

|                                |                                                                  |
| ------------------------------ | ---------------------------------------------------------------- |
| **Shot**                       | [6.1](SHOT_ANIMATION_BREAKDOWN.md#scene-6-the-light-we-leave-on) |
| **Starts**                     | Hands together, back to us                                       |
| **Ends**                       | The same                                                         |
| **Body**                       | One breath                                                       |
| **Head**                       | Still                                                            |
| **Eyes**                       | To the tree                                                      |
| **Hands and arms**             | Still                                                            |
| **Expression**                 | Not seen                                                         |
| **What it means**              | She sees where it went, and is glad                              |
| **How long**                   | 2.2 s                                                            |
| **Why this timing**            | One slow breath, so she is a person and not a frame              |
| **Easing**                     | `travel`                                                         |
| **Drawings**                   | C-C4                                                             |
| **Can parts move separately?** | Yes: whole figure, 0.4%                                          |
| **New drawing needed?**        | Draft exists                                                     |
| **Importance**                 | Decoration                                                       |

## Elian

**He takes up more room as the story goes on.** This is his whole arc, and it is told by his elbows. In scene 1 they are tight to his sides. In 2.2 his hands open. In 5.5 one arm is above his head.

- He looks before he moves, every time. He does not know the rules here yet.
- The bag leaves his shoulder between 5.1 and 5.2 and is never worn again.
- Never: shivering, hunched misery, tears, a wide grin, looking at the visitor.

### Elian: steps down

|                                |                                                                           |
| ------------------------------ | ------------------------------------------------------------------------- |
| **Shot**                       | [1.4](SHOT_ANIMATION_BREAKDOWN.md#scene-1-a-little-town-on-christmas-eve) |
| **Starts**                     | One foot on the step, hand on the rail, looking at his feet               |
| **Ends**                       | Both feet on the snow, then clear of the bus, looking up                  |
| **Body**                       | Careful, then upright                                                     |
| **Head**                       | Down, then up                                                             |
| **Eyes**                       | Feet, snow, then the town                                                 |
| **Hands and arms**             | Rail, then bag strap                                                      |
| **Expression**                 | Open face, unsure mouth, shoulders a little high                          |
| **What it means**              | Arrived. Now what?                                                        |
| **How long**                   | 1.5 s, from 1.9 s                                                         |
| **Why this timing**            | Feet first, because the ground is new. He looks up only when he is safe   |
| **Easing**                     | `look`                                                                    |
| **Drawings**                   | C-E1, C-E2, C-E3, R-1, 6 drawings                                         |
| **Can parts move separately?** | No                                                                        |
| **New drawing needed?**        | **First drawing is new.** The others are drafts                           |
| **Importance**                 | Valuable                                                                  |

### Elian: stops at the window

|                                |                                                            |
| ------------------------------ | ---------------------------------------------------------- |
| **Shot**                       | [2.1](SHOT_ANIMATION_BREAKDOWN.md#scene-2-a-little-warmth) |
| **Starts**                     | Standing, back to us                                       |
| **Ends**                       | The same                                                   |
| **Body**                       | Weight on one leg, one breath                              |
| **Head**                       | Still                                                      |
| **Eyes**                       | On the bread                                               |
| **Hands and arms**             | Still                                                      |
| **Expression**                 | Not seen                                                   |
| **What it means**              | Warmth he does not expect to be for him                    |
| **How long**                   | Held                                                       |
| **Why this timing**            | His stillness is what makes her look up                    |
| **Easing**                     | `travel`                                                   |
| **Drawings**                   | C-E4                                                       |
| **Can parts move separately?** | Yes: breath                                                |
| **New drawing needed?**        | Draft exists                                               |
| **Importance**                 | Pose essential                                             |

### Elian: takes the pastry

|                                |                                                                                                 |
| ------------------------------ | ----------------------------------------------------------------------------------------------- |
| **Shot**                       | [2.2](SHOT_ANIMATION_BREAKDOWN.md#scene-2-a-little-warmth)                                      |
| **Starts**                     | Hands half raised, palms up                                                                     |
| **Ends**                       | Pastry held close in both hands                                                                 |
| **Body**                       | Still, then straightens                                                                         |
| **Head**                       | Down to it, then up to her                                                                      |
| **Eyes**                       | Pastry, then Clara, before he speaks                                                            |
| **Hands and arms**             | Close the last few centimetres and hold                                                         |
| **Expression**                 | Surprise, then thanks. Brows lift on "very"                                                     |
| **What it means**              | He did not ask, and she did not ask why                                                         |
| **How long**                   | 0.4 s to reach, 0.3 s shared, 0.4 s back                                                        |
| **Why this timing**            | The reach waits until she has finished speaking two words, because he is not sure it is for him |
| **Easing**                     | `look`                                                                                          |
| **Drawings**                   | T-1, T-2, T-3, R-4                                                                              |
| **Can parts move separately?** | Face may be separate                                                                            |
| **New drawing needed?**        | **Middle one is new**                                                                           |
| **Importance**                 | Valuable                                                                                        |

### Elian: turns to the tree

|                                |                                                            |
| ------------------------------ | ---------------------------------------------------------- |
| **Shot**                       | [2.3](SHOT_ANIMATION_BREAKDOWN.md#scene-2-a-little-warmth) |
| **Starts**                     | Facing Clara                                               |
| **Ends**                       | Facing the tree                                            |
| **Body**                       | Still                                                      |
| **Head**                       | Turns 60 degrees                                           |
| **Eyes**                       | Follow her hand                                            |
| **Hands and arms**             | Hold the pastry                                            |
| **Expression**                 | Not seen                                                   |
| **What it means**              | There is somewhere to go                                   |
| **How long**                   | 0.5 s, from 1.0 s                                          |
| **Why this timing**            | After "tree's just there": he follows the words            |
| **Easing**                     | `look`                                                     |
| **Drawings**                   | C-E5, R-5, 5 drawings                                      |
| **Can parts move separately?** | Yes: head                                                  |
| **New drawing needed?**        | Draft exists                                               |
| **Importance**                 | Decoration                                                 |

### Elian: arrives at the tree

|                                |                                                            |
| ------------------------------ | ---------------------------------------------------------- |
| **Shot**                       | [5.1](SHOT_ANIMATION_BREAKDOWN.md#scene-5-the-little-star) |
| **Starts**                     | Walking in, bag on his shoulder                            |
| **Ends**                       | Stopped, looking up                                        |
| **Body**                       | Upright                                                    |
| **Head**                       | Back 20 degrees at the end                                 |
| **Eyes**                       | The tree top, not the people                               |
| **Hands and arms**             | One on the strap                                           |
| **Expression**                 | Quiet wonder                                               |
| **What it means**              | He came by himself                                         |
| **How long**                   | 1.2 s: three steps of 0.4 s                                |
| **Why this timing**            | Adult steps, but slowing: the last is the shortest         |
| **Easing**                     | Held steps                                                 |
| **Drawings**                   | C-E6, 4 drawings, C-E7                                     |
| **Can parts move separately?** | No                                                         |
| **New drawing needed?**        | **Walk is new.** Standing pose approved                    |
| **Importance**                 | Valuable                                                   |

### Elian: receives the star

|                                |                                                             |
| ------------------------------ | ----------------------------------------------------------- |
| **Shot**                       | [5.2](SHOT_ANIMATION_BREAKDOWN.md#scene-5-the-little-star)  |
| **Starts**                     | Bent to her height, hands open beneath                      |
| **Ends**                       | Hands under hers, star held by both                         |
| **Body**                       | Bent 9 degrees, still                                       |
| **Head**                       | Down                                                        |
| **Eyes**                       | On the star                                                 |
| **Hands and arms**             | Rise 8 cm and stop                                          |
| **Expression**                 | Surprise, brows up. No smile yet                            |
| **What it means**              | Somebody made something for him                             |
| **How long**                   | 0.4 s, then at least 1.2 s of nothing                       |
| **Why this timing**            | Short, then long. He needs time to understand, and so do we |
| **Easing**                     | `look`                                                      |
| **Drawings**                   | T-4, T-5, R-13, 4 drawings                                  |
| **Can parts move separately?** | No: one drawing of both                                     |
| **New drawing needed?**        | Draft exists, must be redrawn together                      |
| **Importance**                 | Essential pose                                              |

### Elian: reads it

|                                |                                                            |
| ------------------------------ | ---------------------------------------------------------- |
| **Shot**                       | [5.3](SHOT_ANIMATION_BREAKDOWN.md#scene-5-the-little-star) |
| **Starts**                     | Holding the star, seen through his own eyes                |
| **Ends**                       | The same, one thumb moved                                  |
| **Body**                       | Not seen                                                   |
| **Head**                       | Not seen                                                   |
| **Eyes**                       | On the words                                               |
| **Hands and arms**             | One thumb slides a few millimetres                         |
| **Expression**                 | Not seen                                                   |
| **What it means**              | He reads it twice                                          |
| **How long**                   | 0.3 s, optional                                            |
| **Why this timing**            | Long after the words have been read by anyone              |
| **Easing**                     | `settle`                                                   |
| **Drawings**                   | C-E8                                                       |
| **Can parts move separately?** | Yes: thumb                                                 |
| **New drawing needed?**        | Draft exists                                               |
| **Importance**                 | Decoration                                                 |

### Elian: asks without words

|                                |                                                                     |
| ------------------------------ | ------------------------------------------------------------------- |
| **Shot**                       | [5.4](SHOT_ANIMATION_BREAKDOWN.md#scene-5-the-little-star)          |
| **Starts**                     | Looking at the star at his chest                                    |
| **Ends**                       | Looking at Arthur                                                   |
| **Body**                       | Still                                                               |
| **Head**                       | Up to the branch, then across                                       |
| **Eyes**                       | Lead each time by 0.1 s                                             |
| **Hands and arms**             | Stay at his chest, holding it safe                                  |
| **Expression**                 | Brows up, mouth closed                                              |
| **What it means**              | "Really? Me?"                                                       |
| **How long**                   | 0.4 s, a pause of 0.3 s, then 0.4 s                                 |
| **Why this timing**            | Two separate looks. The pause between them is where he works it out |
| **Easing**                     | `look`                                                              |
| **Drawings**                   | C-E9, R-9, 4 and 5 drawings                                         |
| **Can parts move separately?** | Yes: head                                                           |
| **New drawing needed?**        | Draft exists                                                        |
| **Importance**                 | **Essential**                                                       |

### Elian: hangs the star

|                                |                                                                                                      |
| ------------------------------ | ---------------------------------------------------------------------------------------------------- |
| **Shot**                       | [5.5](SHOT_ANIMATION_BREAKDOWN.md#scene-5-the-little-star)                                           |
| **Starts**                     | Star at his chest                                                                                    |
| **Ends**                       | Arm up, thread on the branch, then empty hands                                                       |
| **Body**                       | Half a step in, then reaching                                                                        |
| **Head**                       | Up                                                                                                   |
| **Eyes**                       | Branch, then star                                                                                    |
| **Hands and arms**             | **Far hand: thread. Near hand: star.** Near hand leaves first, then the thread                       |
| **Expression**                 | Careful. Then, after it hangs, a real smile                                                          |
| **What it means**              | He takes the place that was kept                                                                     |
| **How long**                   | 2.3 s, from 0.0 s                                                                                    |
| **Why this timing**            | The slowest action in the story. The thread alone takes 0.9 s, because real fingers among needles do |
| **Easing**                     | `look`                                                                                               |
| **Drawings**                   | T-6, T-7, C-E10, R-11, R-12                                                                          |
| **Can parts move separately?** | No until 2.3 s, then the star and branch are live                                                    |
| **New drawing needed?**        | Drafts exist, must be redrawn together                                                               |
| **Importance**                 | **Essential**                                                                                        |

### Elian: looks at the hanging star

|                                |                                                            |
| ------------------------------ | ---------------------------------------------------------- |
| **Shot**                       | [5.5](SHOT_ANIMATION_BREAKDOWN.md#scene-5-the-little-star) |
| **Starts**                     | Hand still open in the air                                 |
| **Ends**                       | Hand lower, looking                                        |
| **Body**                       | Upright, open                                              |
| **Head**                       | Slightly down                                              |
| **Eyes**                       | On the star only                                           |
| **Hands and arms**             | Stays open a moment, then sinks                            |
| **Expression**                 | A quiet smile                                              |
| **What it means**              | He belongs here for this evening                           |
| **How long**                   | Held from 2.8 s                                            |
| **Why this timing**            | He does nothing at all. The star is the one that moves     |
| **Easing**                     | None                                                       |
| **Drawings**                   | C-E10                                                      |
| **Can parts move separately?** | No                                                         |
| **New drawing needed?**        | Draft exists                                               |
| **Importance**                 | **Essential**                                              |

## Samuel

**He barely moves.** Samuel is settled, like his bus. Two small signs of life are enough.

- He never waves, winks, checks a watch or gets back in to drive.

### Samuel: nods goodnight

|                                |                                                                           |
| ------------------------------ | ------------------------------------------------------------------------- |
| **Shot**                       | [1.4](SHOT_ANIMATION_BREAKDOWN.md#scene-1-a-little-town-on-christmas-eve) |
| **Starts**                     | In the doorway, hands folded                                              |
| **Ends**                       | The same                                                                  |
| **Body**                       | Still                                                                     |
| **Head**                       | Down 6 degrees and up                                                     |
| **Eyes**                       | On Elian's back                                                           |
| **Hands and arms**             | Still                                                                     |
| **Expression**                 | Calm, kind                                                                |
| **What it means**              | "You're here. You'll be all right."                                       |
| **How long**                   | 0.6 s, from 3.8 s                                                         |
| **Why this timing**            | After Elian has turned away. Samuel does not need it to be seen           |
| **Easing**                     | `look`                                                                    |
| **Drawings**                   | C-S1, R-2, 4 drawings                                                     |
| **Can parts move separately?** | Yes: head                                                                 |
| **New drawing needed?**        | Draft exists                                                              |
| **Importance**                 | Decoration                                                                |

### Samuel: stands by his bus

|                                |                                                                  |
| ------------------------------ | ---------------------------------------------------------------- |
| **Shot**                       | [6.2](SHOT_ANIMATION_BREAKDOWN.md#scene-6-the-light-we-leave-on) |
| **Starts**                     | Hands folded, weight settled                                     |
| **Ends**                       | The same                                                         |
| **Body**                       | Still                                                            |
| **Head**                       | Still                                                            |
| **Eyes**                       | Down the lane to the lights                                      |
| **Hands and arms**             | Still                                                            |
| **Expression**                 | A private smile                                                  |
| **What it means**              | Work done. Staying a while                                       |
| **How long**                   | One breath of 1.2 s                                              |
| **Why this timing**            | Cold air shows that he is alive without a gesture                |
| **Easing**                     | `fade`                                                           |
| **Drawings**                   | C-S2, F-3                                                        |
| **Can parts move separately?** | The breath only                                                  |
| **New drawing needed?**        | Approved pose exists                                             |
| **Importance**                 | Decoration                                                       |

## June

**Light, quick to warm, sure.** June is a young woman with a good idea, not a vision. She appears only in scene 4, in two moments, and she arrives and leaves **with her whole picture**. She never fades by herself, which would make her a ghost.

- She moves at normal speed. Slow motion would turn her into a symbol.
- She shows the branch with an **open palm**. The Story Bible says "pointing". The approved storyboard uses the open hand, because only Mia points.

### June: is welcomed

|                                |                                                     |
| ------------------------------ | --------------------------------------------------- |
| **Shot**                       | [4.1](SHOT_ANIMATION_BREAKDOWN.md#scene-4-a-memory) |
| **Starts**                     | Looking round at the tree and roofs                 |
| **Ends**                       | Looking at the resident, hand at her chest, smiling |
| **Body**                       | Shoulders come down                                 |
| **Head**                       | Turns from the tree                                 |
| **Eyes**                       | Tree, then resident                                 |
| **Hands and arms**             | One rises to her chest                              |
| **Expression**                 | Unsure, then relieved                               |
| **What it means**              | Somebody saw us                                     |
| **How long**                   | Eyes at 1.4 s. Smile 0.4 s, from 5.4 s              |
| **Why this timing**            | The smile lands on the words "made room"            |
| **Easing**                     | Swap, then `look`                                   |
| **Drawings**                   | C-J1, C-J2, 4 face drawings                         |
| **Can parts move separately?** | Yes: face                                           |
| **New drawing needed?**        | Approved poses exist                                |
| **Importance**                 | Valuable                                            |

### June: leaves a little room

|                                |                                                                                      |
| ------------------------------ | ------------------------------------------------------------------------------------ |
| **Shot**                       | [4.2](SHOT_ANIMATION_BREAKDOWN.md#scene-4-a-memory)                                  |
| **Starts**                     | Looking at the branch, left hand open beneath it                                     |
| **Ends**                       | Looking back at young Arthur over her left shoulder. **The hand has not moved**      |
| **Body**                       | Upper body turns 35 degrees                                                          |
| **Head**                       | Turns 60 degrees                                                                     |
| **Eyes**                       | Branch, then Arthur                                                                  |
| **Hands and arms**             | Left arm out throughout. Right arm low                                               |
| **Expression**                 | Light, certain, close to laughing                                                    |
| **What it means**              | Kindness as common sense                                                             |
| **How long**                   | 0.6 s, from 2.2 s                                                                    |
| **Why this timing**            | Between her two sentences. The first is about the branch, the second is about people |
| **Easing**                     | `look`                                                                               |
| **Drawings**                   | C-J3, C-J4, R-7, 6 drawings                                                          |
| **Can parts move separately?** | No                                                                                   |
| **New drawing needed?**        | **Needs new drawing.** In the draft she changes arms                                 |
| **Importance**                 | Valuable                                                                             |

## Others

**Young Arthur** (4.1, 4.2) is Arthur at about 30, so he moves like him: careful, one thing at a time, but upright. In 4.1 his mouth softens once, at 5.6 s. In 4.2, seen from behind, his head turns a few degrees from the branch to June at 3.0 s. Both are valuable, not essential.

**The resident** (4.1) is a sketch. One hold in each view and no movement of their own. The outstretched hand is the whole part. Giving them a face or a gesture of their own would add a character.

**The three at the tree** (6.1, 6.4, 6.5) are one held drawing at each size. They stand loosely, not in a row, and do not move at all.

## Totals

32 movements are described here. **Essential:** Arthur 5 (3.3 twice, 5.4, 5.5 twice) and Elian 3 (5.4, 5.5 twice), plus the still poses of 2.1, 3.2 and 5.2. If only these are finished, every person in the story still makes sense.
