# Scroll experience architecture

How the story becomes one journey through the town. 20 December 2026. **This replaces the Continue-button model** in [INTERACTION_SPEC.md](INTERACTION_SPEC.md), [MOTION_TECHNICAL_ARCHITECTURE.md](MOTION_TECHNICAL_ARCHITECTURE.md) and the [camera specification](CAMERA_AND_TRANSITION_SPEC.md). Story, words, characters, places and the six scenes are unchanged.

## What was wrong

The old player was a state machine over 19 "beats". Each press of Continue swapped one full-screen picture for another.

| Cause                                             | Where it was                | What happens to it                                             |
| ------------------------------------------------- | --------------------------- | -------------------------------------------------------------- |
| Progress was a list index, not a place            | story-machine, story-player | Replaced by scroll position                                    |
| 43 separate pictures, joined by fades             | story-scene                 | Joined by real camera travel between them                      |
| The camera was still in 20 of 26 shots            | scenes.ts                   | It moves between shots, and still rests while people act       |
| Words sat in a caption strip under buttons        | story-player                | Placed in the picture, tied to scroll                          |
| The opening page was a cover in front of a viewer | page.tsx                    | The opening is the first view of the town. Scrolling leaves it |

## The idea

**The town is already one place.** Every approved picture is a camera standing in one measured model ([town.mjs](assets/environments/rig/town.mjs)). So the missing thing was never artwork. It was the way from one picture to the next.

- **Stations** are the approved compositions, at full quality. People act here, in real drawings, and the camera rests.
- **Travels** are new drawings of the same town along the way from one station to the next: over the roofs, up Bakery Lane, round the tree. First and last match the stations exactly, so there is no cut to hide.
- **The last travel** goes back over the roofs to the height where the story began. The windows become points of light; the star, larger and brighter so it can still be seen, stays beside the tree. **This is new and needs the owner's approval:** the approved camera guide stopped the pull-back at roof height.
- **Washes** join present and memory. The colour drains from the branch outwards into paper, and returns the same way.

Travels are painted beforehand with the same pen as the stations. Nothing is drawn in 3D on the visitor's device.

## How scrolling works

1. The page is an ordinary tall document. Nothing catches the wheel, a key or a finger.
2. One picture stage is `position: sticky`. The words are real HTML in reading order.
3. A playhead follows the scroll position softly. Everything visible is worked out from the playhead, so going back is the same as going forward.
4. Acting is the one thing with a clock. Passing a point plays it; going back above the point plays it backwards. Scrolling past finishes it quickly. Nobody waits.
5. Snow, smoke, and blinking go on by themselves. They can be stopped.

| Part     | File                        | Job                                                                             |
| -------- | --------------------------- | ------------------------------------------------------------------------------- |
| Path     | `src/animation/journey.ts`  | The journey as data: stations, travels, acts, words, lengths                    |
| Camera   | `src/animation/camera.ts`   | Where a point in the town is on the picture; fills in between two drawings      |
| Pictures | `src/animation/pictures.ts` | Loads ahead, unpacks near the playhead, lets go of the rest                     |
| Painter  | `src/animation/painter.ts`  | Puts one moment on the canvas                                                   |
| Weather  | `src/animation/weather.ts`  | Snow, smoke (kept)                                                              |
| Page     | `src/ui/journey.tsx`        | Scroll position in, words and canvas out. React does not render while scrolling |

## Shape of the page

Wide screens use the approved wide pictures edge to edge. Phones use the approved phone cameras, with **more painted above and below** so the picture fills a tall screen. Nothing is cropped from a wide picture.

## When something is missing

| Situation               | What the visitor gets                                                                      |
| ----------------------- | ------------------------------------------------------------------------------------------ |
| Less movement asked for | The same scroll, with the stations dissolving into each other. No travel, snow or swinging |
| Slow network            | Every sixth drawing of a travel first, then the ones between                               |
| A travel does not load  | Its two stations dissolve                                                                  |
| No JavaScript           | The opening picture and the whole story in words                                           |
