# Motion Bible

How everything moves in **The Light We Leave On**, and why. This is the master document for motion. The others apply it.

**Status:** 20 December 2026. Approved by the owner ([C33](PRODUCT_DECISIONS.md#confirmed)). Nothing here has been animated or built.

| Document                                                             | Read it for                                                                |
| -------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| This one                                                             | Principles, named speeds, the star, the environment, the quality checklist |
| [SHOT_ANIMATION_BREAKDOWN.md](SHOT_ANIMATION_BREAKDOWN.md)           | All 26 shots, second by second. **Its timings win**                        |
| [CHARACTER_MOTION_GUIDE.md](CHARACTER_MOTION_GUIDE.md)               | How each person moves, gesture by gesture                                  |
| [CAMERA_AND_TRANSITION_SPEC.md](CAMERA_AND_TRANSITION_SPEC.md)       | Camera moves and all 27 transitions                                        |
| [INTERACTION_SPEC.md](INTERACTION_SPEC.md)                           | Continue, playing straight through, sound, keyboard, interruptions         |
| [AUDIO_DIRECTION.md](AUDIO_DIRECTION.md)                             | Voice, music, effects, levels                                              |
| [ANIMATION_ASSET_REGISTER.md](ANIMATION_ASSET_REGISTER.md)           | Everything that has to be drawn or recorded                                |
| [MOTION_TECHNICAL_ARCHITECTURE.md](MOTION_TECHNICAL_ARCHITECTURE.md) | How it will be built, limits, testing                                      |
| [MOTION_PRODUCTION_ROADMAP.md](MOTION_PRODUCTION_ROADMAP.md)         | The order of work                                                          |
| [MOTION_REVIEW_REPORT.md](MOTION_REVIEW_REPORT.md)                   | What is ready, what is not, what needs a decision                          |

The story, words, characters, town, 26 shots and their order are approved and are not changed here. Where motion exposed a problem in them, it is listed in the review report.

## 1. Philosophy

**This story is about making room for people. The motion makes room too.**

1. **One thing moves at a time.** When a hand moves, the camera does not. When the camera moves, people do not act. The visitor never has to choose where to look.
2. **Movement ends in stillness.** Every beat comes to rest on a complete picture and can stay there for as long as someone wants. The rest is designed. It is not a paused video.
3. **Feeling happens in the stillness after a movement.** The nod is small. The second after it is the moment.
4. **The visitor sets the pace.** Nothing important happens on a timer that the visitor cannot stop, finish or repeat.
5. **If it would work as a still, it is a still.** Each movement has to earn its place by one of three jobs: showing cause, showing a decision, or showing that the town is alive.

Before adding any movement, ask: _does this help someone feel what it means to make room for another human being?_ If not, leave it out.

### What was considered

| Approach                                                                 | Verdict                                                                                                                        |
| ------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ |
| A short animated film, played as video                                   | No. It takes pace away from the visitor, is heavy, and cannot carry live captions and the star's words as text                 |
| Full movement everywhere                                                 | No. It would weaken the six moments that matter and cannot be finished or run well on phones                                   |
| Stills only                                                              | Complete and moving. It is our foundation and the reduced-motion version, but cause and effect are weaker in scenes 2, 3 and 5 |
| **Held drawings, with a few drawn movements at the moments that matter** | **Chosen**                                                                                                                     |

## 2. The visual language

**Ink drawings that breathe.** People are held drawings, like pages in a picture book. When someone acts, we see a short run of real drawings between two holds. The page never slides, stretches or morphs.

| Word       | Means                                                                                                   |
| ---------- | ------------------------------------------------------------------------------------------------------- |
| **Hold**   | One finished drawing, staying still                                                                     |
| **Run**    | 4 to 8 drawings between two holds, shown at 12 a second. This is the normal way a person moves          |
| **Swap**   | One drawing replaced by the next in one step, no fade. For very small changes, such as an eye direction |
| **Breath** | The upper body rises by 0.4% of its height, 4.5 seconds for in and out                                  |
| **Settle** | The end of a movement, slowing to nothing                                                               |
| **Rest**   | The still picture that ends every beat                                                                  |

**Why 12 drawings a second.** It is the classic pace of hand-drawn animation. It looks made by a hand, suits ink better than perfectly smooth motion, and needs half the pictures of 24 a second. Camera, snow and the star's swing stay smooth, at the screen's own rate, because in life they are not acted.

**Why not fade between two poses.** A fade shows two arms at once. Fades are used only when the place, time or light changes, never for a body. One exception is marked in shot 2.4, where the fade stands for time passing.

**The drawing side has been tried.** On 20 December the character rig drew the steps between existing draft poses for 3.3, 5.4 and 5.5. Arthur's hand travelled to the scarf and his head turned without broken joints. So runs can be drawn by our own code, not by hand. The test was made outside the project, was not played back in a browser, and covered three movements only.

### Named speeds

Use these names. Do not invent others.

| Name     | Curve                                                 | Used for                                                 | Feels like                      |
| -------- | ----------------------------------------------------- | -------------------------------------------------------- | ------------------------------- |
| `look`   | Runs at 12 a second, drawings spaced close at the end | Heads, hands, bodies                                     | Decides quickly, arrives softly |
| `settle` | `cubic-bezier(0.22, 0.61, 0.36, 1)`                   | Small layers coming to rest: shoulders, the bus stopping | Weight                          |
| `travel` | `cubic-bezier(0.37, 0, 0.63, 1)`                      | Camera                                                   | A slow breath                   |
| `fade`   | `cubic-bezier(0.4, 0, 0.6, 1)`                        | Light, dissolves, captions                               | Light changing                  |
| `swing`  | `5° × e^(−t/0.9) × cos(2πt/1.33)`                     | The star on its thread                                   | Paper on wool                   |

**Why the star swings at 1.33 seconds.** It hangs about 44 cm below the branch. A real thread of that length swings once every 1.33 seconds. Any other speed would look wrong without the visitor knowing why. It is under 1° by the cut to shot 5.6, and still about 3.5 seconds after it is let go.

**Never:** bounce, elastic, overshoot, shake, spin, squash and stretch, motion blur, or lines drawing themselves for show.

### How long things take

| Movement                            | Time                   | Why                                                       |
| ----------------------------------- | ---------------------- | --------------------------------------------------------- |
| Eyes                                | 1 swap                 | Real eyes jump                                            |
| Brows                               | 0.15 to 0.25 s         | The face answers before the body                          |
| Head turn, adult                    | 0.45 to 0.6 s          | Slower than life by about a third, so it reads as thought |
| Head turn, Mia                      | 0.3 s                  | She is nine and quick                                     |
| Head turn, Arthur                   | 0.6 to 0.7 s           | Careful, never frail                                      |
| Hand to something                   | 0.5 to 0.7 s           | Slow enough to see the fingers arrive                     |
| Nod                                 | 0.25 s down, 0.35 s up | A quick nod is agreement. A slow return is permission     |
| Stillness after an important action | At least 0.8 s         | Below that the next thing competes with it                |

**Order in every gesture:** eyes, then brows, then head, then hand. Each begins about 0.1 to 0.2 seconds after the last. Show at least two of them.

## 3. The people

Full detail is in the [character guide](CHARACTER_MOTION_GUIDE.md).

| Person | Moves like                                                       | Never                                     |
| ------ | ---------------------------------------------------------------- | ----------------------------------------- |
| Mia    | Quick, then completely still when something interests her        | Wisdom, posing, skipping                  |
| Arthur | Careful, economical. Hands before words                          | Trembling, sighing, tears                 |
| Clara  | Practical. Finishes what she is doing, then gives full attention | Performing kindness                       |
| Elian  | Small and contained at first. By the star his arms have opened   | Wiping eyes, slumping, sudden joy         |
| Samuel | Barely moves. Settled weight                                     | Waving, winking                           |
| June   | Light and sure, as if the thought were obvious                   | Floating, glowing, fading in or out alone |

**Speech.** No lip movement. A speaker's mouth may open a little for the length of the line, as one drawing. Arthur's beard covers most of it anyway.

**Blinks.** One every 5 to 7 seconds, only at rest, and only where the eyes are large in the picture: 2.4, 3.3 and 6.3. Never during an important look.

**Breath.** At most one person breathes visibly in a picture.

## 4. The environment

The town is alive in a quiet way. It never competes with a face.

| Element                              | Where                             | What it does                                                                                                                                                                                       | Needed?                                                | Without it                           |
| ------------------------------------ | --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------ | ------------------------------------ |
| **Falling snow**                     | Outdoors in all scenes except 5.3 | About 160 flakes on a phone, 300 wide. 22 to 60 pixels a second on a 1080 picture, with a slow drift right. One continuous fall that carries on across cuts. Half as much, in cream, in the memory | Emotionally valuable. It makes a rest feel alive       | Snow painted on the ground and roofs |
| **Windows coming on**                | 1.1, 6.4 only                     | Five groups in 1.1 and three in 6.4. Each fades up once over 0.5 s, at uneven times, and then stays                                                                                                | Valuable in 1.1, where the narration speaks of windows | The night picture, already lit       |
| **Dusk to night**                    | 1.1                               | One crossfade, 0.8 to 5.5 s                                                                                                                                                                        | Valuable                                               | The night picture                    |
| **The star's thread**                | 5.5, 5.6                          | Swings once, then stops for good                                                                                                                                                                   | **Essential**                                          | A still star                         |
| **The empty branch**                 | 1.3, 5.5, 5.6                     | In 1.3, sways 1° in all over 3.2 s. In 5.5, held down 2° by Arthur, then returns once when he lets go                                                                                              | Valuable in 1.3, essential on release in 5.5           | Still branch                         |
| **The bus**                          | 1.4 only                          | Rolls in and stops. **Never moves again**                                                                                                                                                          | Valuable                                               | Already at the stop                  |
| **Smoke**                            | 1.1, 1.2, 6.4, 6.5                | Two columns at most, drifting up slowly                                                                                                                                                            | Decoration                                             | Painted smoke                        |
| **Ornaments**                        | 3.1, 5.4                          | One ornament turns 8° and stops                                                                                                                                                                    | Decoration                                             | Still                                |
| **Samuel's breath**                  | 6.2                               | One soft puff                                                                                                                                                                                      | Decoration                                             | None                                 |
| **The bakery**                       | 2.1, 2.2                          | Nothing. Its warmth comes from colour                                                                                                                                                              | Not animated                                           | The same                             |
| **Tree lights, lamps, window light** | All                               | **Nothing.** They do not twinkle, pulse or flicker                                                                                                                                                 | Not animated                                           | The same                             |

Never used: sparkles, dust, light rays, lens effects, shooting stars, birds, passing people, a second snow effect.

## 5. The camera

Detail is in the [camera specification](CAMERA_AND_TRANSITION_SPEC.md).

- **Still is normal.** The camera moves in 6 of 26 shots: 1.1, 1.2, 2.1, 2.3, 4.1 and 6.4.
- It moves to find somebody, or to give the world back. It never moves to decorate a held picture.
- It never moves during 3.3, 5.2, 5.3, 5.4, 5.5, 5.6 or 6.5.
- Near things move a little more than far ones. That is the only depth trick. There is no tilt with the pointer or the phone.

## 6. Transitions

Four kinds, each with one meaning:

| Kind               | Means                                 |
| ------------------ | ------------------------------------- |
| **Cut**            | Someone looked, or something happened |
| **Dissolve**       | The same thing, nearer or later       |
| **Paper dissolve** | Memory                                |
| **No change**      | Stay with them                        |

No slides, wipes, page curls, zooms through objects or loading screens. The way into the memory and the way out are one idea played in two directions: **paper closes in from the edges, and colour returns from the middle.**

## 7. Pacing and feeling

| Scene | Feeling                | Pace                                            | Where it is still        |
| ----- | ---------------------- | ----------------------------------------------- | ------------------------ |
| 1     | Discovery              | Slow and continuous, then one practical arrival | The bare branch          |
| 2     | Kindness               | Short, ordinary actions                         | Elian's "Thank you"      |
| 3     | Curiosity, then memory | Child's pace, then almost stops                 | Arthur, after his answer |
| 4     | Memory                 | Slowest movement, softest edges                 | June, hand at the branch |
| 5     | Connection             | One action per picture, with space after each   | Four nearly silent rests |
| 6     | Belonging              | One long breath out                             | Everything, at the end   |

### The five protected stillnesses

Nothing but snow may move, and no sound may begin, during these.

| Moment                             | Shot     | Lasts at least             |
| ---------------------------------- | -------- | -------------------------- |
| Arthur after "It was June's idea." | 3.3      | 1 s                        |
| Elian with the star in his hands   | 5.2, 5.3 | 1.2 s                      |
| After Arthur's nod                 | 5.4      | 0.8 s                      |
| The star, once it stops swinging   | 5.6      | Until the visitor moves on |
| The invitation                     | 6.5      | Until the visitor moves on |

When Elian looks at the hanging star in 5.5 the star itself is still swinging. He is not. His stillness is the moment.

## 8. The star

It is small, made of paper, and the most important object in the story.

### What is decided

The owner chose the **tucked** star on 19 December ([C30](PRODUCT_DECISIONS.md#confirmed)). The motion brief describes the star as not finalised. That is true of the **artwork**: the final drawings do not exist. The shape is settled, so nothing new is designed here. Squared paper, blue felt pen and red wool were suggested with it and can still be changed.

### Brief for the final drawings

| Must                         | Detail                                                                                                        |
| ---------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Look made by a nine-year-old | Uneven points, tucks that do not quite meet, one fold done twice, a clumsy knot. [Design](MIA_STAR_DESIGN.md) |
| Look like paper              | Matte, slightly bent, thin edge visible, soft shadow. No shine                                                |
| Be readable                  | "There's room for you." in three lines, legible at 5.3 on a 320-pixel phone                                   |
| Hang truthfully              | One thread through the top point, its weight straight below the knot                                          |
| Work at three sizes          | In the hand, on the branch, far away                                                                          |
| Stay one object              | Same point longer, same fold marks, same knot, from 5.1 to 6.5                                                |
| Never be a lesson            | The fold is untested in real paper. Do not show it being folded from start to finish                          |

### How to judge them

Score each from 1 to 5. **The first three must reach 4.**

1. Would you believe a child made it?
2. Can you read the words at 5.3 on a phone, in one look?
3. Do you find it at once in the last picture, and does it still look like paper?
4. Is it the palest thing near it, without glowing?
5. Is it the same star at all three sizes?
6. Does the thread look tied and able to hold it?

Show the owner the three sizes inside 5.3, 5.6 and 6.5, not on a plain background.

### How it moves

| When                | Movement                                                                                                      |
| ------------------- | ------------------------------------------------------------------------------------------------------------- |
| In Mia's hands      | Moves only because her hands do                                                                               |
| Given (5.2)         | Stops the moment four hands hold it                                                                           |
| Read (5.3)          | Still                                                                                                         |
| Raised (5.5)        | Follows Elian's hand. The thread goes slack, then tight                                                       |
| Let go (5.5)        | Swings from 5° with `swing`. The branch gives and returns once                                                |
| Afterwards          | Still, for good. It does not turn, shimmer or react to the pointer                                            |
| Light               | Between 2.1 and 2.7 s of 5.5, it becomes slightly paler as it takes the tree's light. Nothing spreads from it |
| Far away (6.4, 6.5) | A soft pale edge, painted in. It does not pulse                                                               |

**The thread in 5.3:** in storyboard panel 5.3 the wool stands straight up out of the frame with nobody holding it. In the final drawing it should lie loosely over his fingers.

## 9. Responsive motion

- The phone has its own pictures and its own camera. Wide pictures are never cropped for it.
- Same story times on both. Distances are percentages of the picture, so moves feel the same.
- **Phone camera moves are equal or smaller.** In 2.1 the phone needs only one painted view, as its move is about 1.2 times, not 1.5.
- The picture moves. The words, Continue and controls never move with it.
- Safe areas for each shot are in the [breakdown](SHOT_ANIMATION_BREAKDOWN.md).

## 10. Reduced motion

A complete version of its own, not the film switched off.

- Follows the device setting, and can be chosen in the menu as "Calm motion".
- Each beat is one or more finished pictures with a 0.5 s fade between them. No camera, snow, smoke, swing, breath or blink.
- Shots whose meaning is a change show two or three pictures in turn: 3.3, 4.1, 4.2, 5.4, 5.5 and 6.4 from the storyboard, plus 2.2 and 2.4, added here so that giving and folding are both seen. Each stays at least 1.6 s unless the visitor presses Continue.
- The memory still arrives and leaves through paper, as a plain fade.
- Everything else is identical: words, voice, sound, beats, Continue, progress.

**Test:** someone who sees only this version can tell the whole story back, including what happened with the star.

## 11. Accessibility

- Movement lasting more than five seconds can be stopped with Pause, always visible.
- Nothing flashes. The fastest change of light takes 0.5 s.
- No meaning is carried by movement, sound or colour alone.
- Each beat has one written description. Runs, snow and swings are silent to screen readers.
- Captions never move, fade out or time out on their own.

## 12. Technical principles

Details are in the [architecture](MOTION_TECHNICAL_ARCHITECTURE.md).

1. The still picture exists first. Movement is added to a page that already works.
2. Only position, scale, rotation and opacity change.
3. One clock per beat. Everything in the beat is placed on it.
4. Any moment can be jumped to, frozen and tested.
5. Nothing is claimed to work on a phone until it has run on that phone.

## 13. How a shot is judged

Every shot passes all five before it is finished. The [breakdown](SHOT_ANIMATION_BREAKDOWN.md) adds one question for each shot.

|             | Pass only if                                                                                                                                                                  |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Story**   | Someone new to it can say what happened. Nothing happens that the Story Bible does not contain                                                                                |
| **Picture** | Hands touch what they hold. No double limbs, gaps between layers, sliding feet or sudden jumps. The focus stays clear of words. The rest picture matches the approved framing |
| **Timing**  | One movement at a time. Words finish before the beat rests. The protected stillness is kept. Continue, Back and Pause work at any instant                                     |
| **Build**   | Wide, phone and reduced-motion versions are done. No timers left behind. Frame times measured on a named real device and written down                                         |
| **Feeling** | Watch it without sound, then with the movement off. If the moving version is not more moving than the still, ship the still                                                   |

**Who judges.** The owner approves feeling. At least two people who have not seen the story should watch 3.3, 5.5 and 6.4 and say in their own words what happened.
