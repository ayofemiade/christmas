# Character Consistency Guide

How to keep all six people recognisable in every scene. Version 1.0, 19 December 2026. **Status: approved as the base for later stages.** Arthur's scarf was aged afterwards, at the owner's request.

## The rule that matters most

**Never redraw a character by eye.** Every picture comes from the same measurements in [assets/characters/rig/](assets/characters/rig/). Change the pose, the view or the light, and the person stays the same. If a drawing needs something the rig cannot do, extend the rig.

## Measurements

These are read from the rig. If the two ever differ, the rig is right and this table is out of date.

|                           | Mia       | Arthur    | Clara       | Elian       | Samuel      | June      |
| ------------------------- | --------- | --------- | ----------- | ----------- | ----------- | --------- |
| Height to crown, cm       | 128       | 178       | 160         | 178         | 172         | 168       |
| Head height, cm           | 29.7      | 30.3      | 29.2        | 29.7        | 29.7        | 29.2      |
| Heads tall                | 4.3       | 5.9       | 5.5         | 6.0         | 5.8         | 5.8       |
| Hip height, cm            | 58        | 88        | 78          | 90          | 85          | 85        |
| Shoulder width, cm        | 23.0      | 37.0      | 36          | 35.0        | 45.0        | 29.0      |
| Upper arm and forearm, cm | 20 and 18 | 30 and 27 | 26 and 23.5 | 30 and 27.5 | 28.5 and 26 | 27 and 25 |
| Hand size, 1 = average    | 0.84      | 1.04      | 0.98        | 1           | 1.08        | 0.92      |
| Eye width and height, cm  | 5.2 × 4.8 | 4.1 × 2.8 | 4.5 × 3.3   | 4.4 × 3.3   | 4.3 × 3.0   | 4.7 × 3.4 |
| Eye colour                | `#3a2016` | `#5d7686` | `#4f5a34`   | `#4a2c1b`   | `#2c1812`   | `#33190f` |
| Skin                      | `#b67a52` | `#e3b591` | `#cf9a6c`   | `#c78f63`   | `#79492f`   | `#80502f` |
| Hair                      | `#33201c` | `#ece4d6` | `#7d3a22`   | `#2b2224`   | `#6f6763`   | `#3a2722` |
| Main garment              | `#b23a3f` | `#5d6b4c` | `#bb5f3c`   | `#7590a3`   | `#37465f`   | `#8f6079` |
| Jaw, 1 = average          | 1.02      | 1.02      | 1.14        | 0.96        | 1.2         | 0.94      |

Every other colour is on each character's details sheet.

## Constants for everyone

| Item          | Value                                                         |
| ------------- | ------------------------------------------------------------- |
| Ink           | `#2b211d`                                                     |
| Outline       | 0.62 cm at character scale, with small details at 0.25 to 0.5 |
| Paper         | `#f7efe0`                                                     |
| Shadow tint   | `#2a1b33`                                                     |
| Default light | Upper left, in front                                          |
| Camera        | Slightly above eye level, 5 degrees                           |

## What may change and what may not

| Fixed                           | Free                                                      |
| ------------------------------- | --------------------------------------------------------- |
| Height, head size, limb lengths | Pose, lean, head turn                                     |
| Face structure and eye size     | Eyelids, brows, mouth, gaze, within the expression sheets |
| Hair shape and colour           | Small movement in wind                                    |
| Garments, buttons, scarf, caps  | Folds and swing                                           |
| Colour values                   | Light and time of day, applied to the whole scene at once |

## Details that are easy to lose

- **Mia:** three toggles, cream cuffs, curls end at the chin.
- **Arthur:** scarf end hangs on his left side, faded, with one mend near the end and gaps in the fringe, three buttons, cap peak points forward. He leans forward, even at rest.
- **Clara:** no coat, sleeves pushed up, bun at the back and slightly high.
- **Elian:** bag hangs on his left, strap from his right shoulder. He has no bag when hanging the star.
- **Samuel:** six pewter buttons, blank badge.
- **June:** scarf end hangs on her right side, the opposite of Arthur's. It is the same scarf, nearly new. Always in the memory look on screen.

## Expressions

- Every expression has its own body language, listed as `MOODS` in [poses.mjs](assets/characters/rig/poses.mjs). A face never acts alone.
- Start from the named expressions. Blend between them rather than inventing extremes.
- Move brows and eyelids first, then gaze, then mouth.
- Arthur's range is half of Mia's.

## Recreating a drawing

1. From the project folder, run `node assets/characters/rig/build.mjs` for every sheet, or add a name for one, such as `build.mjs mia`.
2. New expressions and poses go in [poses.mjs](assets/characters/rig/poses.mjs). Each character's shape and clothes are in a file with their name.
3. Open [viewer.html](assets/characters/viewer.html) and turn the figure all the way round.
4. Compare it with the turnaround sheet before using it.

## Check before approving any new drawing

- [ ] Recognisable as a plain silhouette
- [ ] Face not covered by the near arm
- [ ] Hands visible and holding what they should: use `grip`, `pinch` or `cradle` in [hands.mjs](assets/characters/rig/hands.mjs), never a position guessed by eye
- [ ] No gold or bright yellow on clothing
- [ ] Right hand and left hand details on the correct side
- [ ] Still the same person at phone size
