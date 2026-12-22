# Storyboard: technical review

Can these 26 shots be built the way [ENVIRONMENT_TECHNICAL_RECOMMENDATION.md](ENVIRONMENT_TECHNICAL_RECOMMENDATION.md) proposes? Yes, with the limits below. A table of layers and movement for every shot is in [SHOT_LIST.md](SHOT_LIST.md#layers-and-movement).

**Status:** 19 December 2026, awaiting the owner's approval. Nothing here has been built for the website.

## What the panels prove, and what they do not

**Proved**

- Every framing is a real camera in the measured town. No building was moved.
- Hands can reach where the story needs them. In 5.5 the thread hand is placed on the real tip of the branch.
- The branch lines up between 4.3 and 5.1, and the square between 3.4 and 4.1.
- Every shot has a working tall framing.

**Not proved**

- Movement. Panels are stills, and no shot has been animated.
- Speed with characters on a page, or on any real phone.
- The drafts as finished drawings.
- Caption contrast on final artwork.

## Moves

| Shot     | Move                 | Verdict                                                                                                                |
| -------- | -------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| 1.1, 1.2 | Push in, 14 and 15%  | Fine. One set of layers, painted about 1.2 times the screen                                                            |
| 1.4      | Bus slides in        | Fine. One layer moves. Its wheels need to turn, or be hidden by snow spray                                             |
| 2.1      | Push past a shoulder | Too long for one view: the inside of the shop would show gaps. Use two views and a half-second dissolve                |
| 2.3      | Short pan            | Fine at 6%                                                                                                             |
| 3.4, 4.3 | Match dissolves      | Fine. Both pictures must come from the same export settings. Paint the paper edge into a mask image, not a live filter |
| 4.1      | Push in              | Two views, as 2.1                                                                                                      |
| 6.4      | Pull back            | The size changes about 3.6 times, less than first planned. Three views in turn, with only two held in memory           |

Everything else is a still camera. That is a story choice, and it is also what makes the plan affordable.

## Characters

This is the main risk. A full redraw of a character is too slow to repeat every frame ([U14](PRODUCT_DECISIONS.md#unresolved)).

- **Plan:** held poses, drawn in advance and flattened to images, with short fades or quick swaps between them, and small parts moving on top: a blink, a breath, a head tilt, a hand.
- **Most shots need one to three poses per person.** Nobody turns right round, and nobody runs.
- **Walking** appears once, small, in 3.1. Two or three held steps are enough. Elsewhere people have already arrived.
- **Risk:** swapping poses can look like a slide show. Test 3.3 first, because it depends most on subtle acting. If eyes, brows and head can be separate layers there, the method works everywhere.
- **Fallback:** the chosen stills with soft fades. The story reads in stills, which is how the reduced-motion version works.

## Weight

These are estimates from the earlier layer test: four layers were 237 KB wide and 227 KB on a phone.

| Item                     | Estimate                                                                                                                |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------- |
| Different painted views  | About 20. Several shots share one                                                                                       |
| Town layers, whole story | Roughly 4 to 5 MB if every view had four layers                                                                         |
| How to bring it down     | Still shots need only two or three layers: a flat background, the branch or a near layer, and people. Aim for 2 to 3 MB |
| At any one moment        | The current view and the next. Drop views two shots back                                                                |
| People                   | Not measured. Flattened poses may add 30 to 80 KB each                                                                  |

Only the first view counts towards the first-load budget. The rest load one ahead.

## Shot by shot risks

| Shot     | Risk                                                   | Simpler version that keeps the feeling                                |
| -------- | ------------------------------------------------------ | --------------------------------------------------------------------- |
| 1.1      | Windows coming on one by one                           | Crossfade dusk to night in one go                                     |
| 2.1      | Two views                                              | Hold the closer view only and let Clara look up                       |
| 3.3      | Needs the finest acting                                | Two stills and a slow fade                                            |
| 3.4, 4.3 | Misalignment shows at once                             | Dissolve through plain paper                                          |
| 5.3      | Words must be read at every size and by screen readers | Live text, with the same words as a caption                           |
| 5.5      | Thread, star, two people and the branch all touch      | One flat drawing per moment, three in all, branch included            |
| 6.4      | Largest change of size, most images                    | Two stages instead of three                                           |
| 6.4, 6.5 | The branch hides the star from above                   | Solved: the camera stops at roof height and the star is its own layer |

## Accessibility

- Each shot's description can come from its "Starts", "Ends" and character notes.
- No meaning depends on sound: every spoken line has a caption and every event is visible.
- Stills are chosen for all shots.
- Nothing flickers. The only change in brightness is slow.

## Before production begins

1. **One test on a real mid-range Android and an older iPhone:** shot 3.3 with the 3.4 dissolve. It covers layered acting and the heaviest transition together.
2. Measure caption contrast on the final export of 1.1, 2.2 and 4.2.
3. Draw the final star at its three sizes. The design is chosen.

**Time.** Christmas is six days away. This storyboard asks for about 45 held poses and 20 views. If that does not fit, build the stills version first: it is complete, moving and already designed. Then add movement in the order 3.3, 5.5, 6.4 and 1.1.
