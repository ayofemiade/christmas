# Animation asset register

Everything that must be drawn, exported or recorded for the story, with one code each. It starts from [STORYBOARD_ASSET_REQUIREMENTS.md](STORYBOARD_ASSET_REQUIREMENTS.md) and goes down to the level of files.

**Status:** 20 December 2026. Approved by the owner ([C33](PRODUCT_DECISIONS.md#confirmed)). **The still pictures are made:** 44 pictures, wide and phone, in `assets/final/stills`. They wait for the owner's look. The tables below describe the separate pieces needed for movement, and their "state now" is from before the stills were drawn. See [what the stills changed](#what-the-stills-changed).

## Columns and codes

**Priority**

|             | Means                                                                            |
| ----------- | -------------------------------------------------------------------------------- |
| **S**       | Needed for the still-picture version. Made first                                 |
| **1, 2, 3** | Needed only for movement, in that [tier](SHOT_ANIMATION_BREAKDOWN.md#priorities) |

**State now**

|                     | Means                                                                                    |
| ------------------- | ---------------------------------------------------------------------------------------- |
| **Ready to export** | Approved design. The rig can paint it today                                              |
| **Draft**           | Staged for the storyboard from an approved character. Needs a final drawing and approval |
| **Approved pose**   | On an approved character sheet. Needs placing in the shot                                |
| **New**             | Does not exist in any form                                                               |

**Approval.** Nothing in this register is approved as final artwork. "Who decides" is the owner throughout. Places need one look as a set. **People, the star and drawings with two people are shown one by one, inside their shot.**

**Standard sizes**

|                         | Wide                                                     | Phone      |
| ----------------------- | -------------------------------------------------------- | ---------- |
| Shape of the picture    | 16 to 9                                                  | 39 to 50   |
| Still shot              | 1920 × 1080                                              | 936 × 1200 |
| Shot with a camera move | 2304 × 1296                                              | 936 × 1200 |
| Format                  | WebP, quality 80. Flat stills in AVIF                    | The same   |
| People                  | Cut out, transparent, at their size in the picture × 1.2 | The same   |

Exceptions are in the tables. Each is made **wide and phone**, as two separate exports, unless it says "One".

## Places

All painted by the town model. Depends on: nothing but the rig, unless stated.

| Code | What                             | Shots    | Layers for movement                      | Size, if not standard                               | Shared with               | State now                               | Priority |
| ---- | -------------------------------- | -------- | ---------------------------------------- | --------------------------------------------------- | ------------------------- | --------------------------------------- | -------- |
| V-01 | Town from above, dusk            | 1.1      | Whole, near roofs                        |                                                     | Same camera as V-02       | Ready to export, with window groups off | 2        |
| V-02 | Town from above, night           | 1.1      | Whole, near roofs                        |                                                     | The opening page          | Ready to export                         | S        |
| V-03 | Square from the south            | 1.2      | Houses with ground, tree, near benches   |                                                     |                           | Ready to export                         | S        |
| V-04 | The branch                       | 1.3, 5.6 | Back, branch                             |                                                     | **Two shots**             | Ready to export                         | S        |
| V-05 | Bus stop from the lane           | 1.4      | Street, bus                              |                                                     |                           | Ready to export                         | S        |
| V-06 | Bakery window, far               | 2.1      | Shop, window wall                        | Phone does not need it                              |                           | Ready to export                         | 2        |
| V-07 | Bakery window, near              | 2.1      | Shop, window wall                        | Painted 1.25 times wider                            |                           | Ready to export                         | S        |
| V-08 | Bakery corner, door open         | 2.2      | Back, step in front                      |                                                     |                           | Ready to export                         | S        |
| V-09 | Lane mouth to the square         | 2.3      | Far houses, tree and ground, near corner | Painted 10% wider                                   |                           | Ready to export                         | S        |
| V-10 | Square from the bakery step      | 2.4      | Whole                                    |                                                     |                           | Ready to export                         | S        |
| V-11 | South-east of the tree           | 3.1      | Whole, one ornament                      |                                                     |                           | Ready to export                         | S        |
| V-12 | The same, lower                  | 3.2      | Whole                                    |                                                     |                           | Ready to export                         | S        |
| V-13 | Branch from the east             | 3.3      | Whole                                    |                                                     |                           | Ready to export                         | S        |
| V-14 | Wide square, now                 | 3.4      | Whole                                    |                                                     | **Pair** with V-15        | Ready to export                         | S        |
| V-15 | Wide square, remembered          | 3.4, 4.1 | Whole                                    | 2304 wide                                           | **Pair** with V-14        | Ready to export                         | S        |
| V-16 | Remembered square, near          | 4.1      | Whole                                    | Painted 1.32 times wider                            |                           | Ready to export                         | S        |
| V-17 | Younger tree from the south-west | 4.2      | Whole                                    |                                                     |                           | Ready to export                         | S        |
| V-18 | Under the branch, remembered     | 4.3      | Whole                                    |                                                     | **Pair** with V-19        | Ready to export                         | S        |
| V-19 | Under the branch, now            | 4.3, 5.1 | Whole                                    |                                                     | **Pair** with V-18        | Ready to export                         | S        |
| V-20 | Level with Mia                   | 5.2      | Whole                                    |                                                     |                           | Ready to export                         | S        |
| V-21 | Two at the branch                | 5.4, 5.5 | Back, branch                             |                                                     | **Two shots**             | Ready to export                         | S        |
| V-22 | Snow from above                  | 5.3      | Whole                                    | 1280 × 720 is enough                                |                           | Ready to export                         | S        |
| V-23 | From the bakery door, late       | 6.1      | Square, door edge                        |                                                     |                           | Ready to export, later clock            | S        |
| V-24 | Bus stop, late                   | 6.2      | Whole, bus included                      |                                                     |                           | Ready to export                         | S        |
| V-25 | Branch from the east, late       | 6.3      | Whole                                    |                                                     |                           | Ready to export                         | S        |
| V-26 | Pull-back 1, the group           | 6.4      | Whole                                    | Painted 1.55 times wider, file 1.3 times the screen |                           | Ready to export, later clock            | S        |
| V-27 | Pull-back 2, the square          | 6.4      | Whole                                    | Painted 1.42 times wider, file 1.7 times the screen |                           | Ready to export, later clock            | S        |
| V-28 | Pull-back 3, the town            | 6.4, 6.5 | Whole                                    | File 1.15 times the screen                          | **The final environment** | Ready to export, later clock            | S        |

**28 views, 56 exports.** For the still-picture version each is flattened with its people into one file.

## Separate pieces of places

| Code | What                                       | Shots    | Format            | Shared with | State now                                    | Depends on | Priority |
| ---- | ------------------------------------------ | -------- | ----------------- | ----------- | -------------------------------------------- | ---------- | -------- |
| B-01 | The empty branch, close                    | 1.3, 5.6 | WebP, transparent | Two shots   | Ready to export                              | V-04       | 2        |
| B-02 | The empty branch, with two people          | 5.4, 5.5 | WebP, transparent | Two shots   | Ready to export                              | V-21       | 1        |
| O-01 | Bus, door shut                             | 1.4      | WebP, transparent |             | Ready to export                              | V-05       | 2        |
| O-02 | Bus, door open, with its light on the snow | 1.4      | WebP, transparent |             | Ready to export                              | V-05       | 2        |
| O-03 | The bus's lights, tiny                     | 1.1      | WebP              |             | Ready to export                              | V-01       | 2        |
| O-04 | Five groups of lit windows                 | 1.1      | 5 WebP            |             | **New.** The model needs windows that switch | V-01       | 2        |
| O-05 | Three groups of far windows                | 6.4      | 3 WebP            |             | **New.** As above                            | V-28       | 2        |
| O-06 | Memory with a clear centre                 | 3.4      | WebP, transparent |             | **New**, made from V-15                      | V-15       | 1        |
| O-07 | Present with clear edges                   | 4.3      | WebP, transparent |             | **New**, made from V-19 with Mia             | V-19, C-M8 | 1        |

**Left out on purpose:** a separate branch for 1.2. The storyboard asks for one, but the branch does not move there.

## People: holds

| Code  | Who and what                              | Shots         | State now                             | Priority                         |
| ----- | ----------------------------------------- | ------------- | ------------------------------------- | -------------------------------- |
| C-A1  | Arthur straightens an ornament            | 3.1           | Draft                                 | S                                |
| C-A2  | Arthur bends to listen                    | 3.2           | Draft                                 | S                                |
| C-A3  | Arthur, caught by the question            | 3.3           | Approved expression, draft pose       | S                                |
| C-A4  | Arthur, remembering June                  | 3.3           | Approved pose                         | S                                |
| C-A5  | Arthur looks at the branch, small         | 3.4           | Draft                                 | S                                |
| C-A6  | Arthur watches Elian                      | 5.4           | Draft                                 | S                                |
| C-A7  | Arthur nods, hand open                    | 5.4           | Draft                                 | S                                |
| C-A8  | Arthur after letting go                   | 5.5           | Draft                                 | S                                |
| C-A9  | Arthur, quiet at the star                 | 6.3           | Approved pose                         | S                                |
| C-A10 | Arthur at the tree, from behind           | 6.1, 6.4, 6.5 | Draft                                 | S                                |
| C-M1  | Mia from behind, flat sheet               | 2.2           | Draft                                 | S                                |
| C-M2  | Mia small, watching                       | 2.3           | Draft                                 | S                                |
| C-M3  | Mia looks at the sheet, then one fold     | 2.4           | Draft. One extra hand drawing is new  | S                                |
| C-M4  | Mia looks to the tree                     | 2.4           | Draft                                 | S                                |
| C-M5  | Mia walking, three steps                  | 3.1           | Last step is a draft. Two are new     | S for the last, 3 for the others |
| C-M6  | Mia points                                | 3.2           | Draft                                 | S                                |
| C-M7  | Mia waits, small                          | 3.4           | Draft                                 | S                                |
| C-M8  | Mia makes the last fold                   | 5.1           | Draft                                 | S                                |
| C-M9  | Mia looks up, star finished               | 5.1           | Draft                                 | S                                |
| C-M10 | Mia at the tree, from behind              | 6.1, 6.4, 6.5 | Draft                                 | S                                |
| C-C1  | Clara busy                                | 2.1           | Approved pose                         | 2                                |
| C-C2  | Clara notices him                         | 2.1           | Approved pose                         | S                                |
| C-C3  | Clara's open hand to the square           | 2.3           | Draft                                 | S                                |
| C-C4  | Clara from behind                         | 6.1           | Draft                                 | S                                |
| C-C5  | Clara tiny, in her doorway                | 6.4, 6.5      | Draft                                 | S                                |
| C-E1  | Elian on the bus step                     | 1.4           | **New**                               | 2                                |
| C-E2  | Elian with both feet down                 | 1.4           | Draft                                 | 2                                |
| C-E3  | Elian looks up the lane                   | 1.4           | Approved pose                         | S                                |
| C-E4  | Elian at the window, from behind          | 2.1           | Draft                                 | S                                |
| C-E5  | Elian with the pastry, from behind        | 2.3           | Draft                                 | S                                |
| C-E6  | Elian walking with his bag, four drawings | 5.1           | **New**                               | 2                                |
| C-E7  | Elian stops and looks at the tree         | 5.1           | Approved pose                         | S                                |
| C-E8  | Elian's own hands                         | 5.3           | Draft                                 | S                                |
| C-E9  | Elian with the star at his chest          | 5.4           | Draft                                 | S                                |
| C-E10 | Elian after letting go                    | 5.5           | Draft                                 | S                                |
| C-E11 | Elian at the tree, small                  | 6.1, 6.4, 6.5 | Draft                                 | S                                |
| C-S1  | Samuel in the bus doorway                 | 1.4           | Draft                                 | S                                |
| C-S2  | Samuel beside his bus                     | 6.2           | Approved pose                         | S                                |
| C-J1  | June, newly arrived                       | 4.1           | Approved pose                         | S                                |
| C-J2  | June, welcomed                            | 4.1           | Approved pose                         | S                                |
| C-J3  | June's hand at the branch                 | 4.2           | Draft                                 | S                                |
| C-J4  | June turned to Arthur, same arm           | 4.2           | **New.** The draft uses the other arm | S                                |
| C-Y1  | Young Arthur with the case, far           | 4.1           | Draft                                 | S                                |
| C-Y3  | Young Arthur listens, from behind         | 4.2           | Draft                                 | S                                |
| C-R1  | The resident, far                         | 4.1           | Sketch                                | S                                |

## People: two in one drawing

The hardest and most important. One file each, so that hands truly meet.

| Code | What                                                       | Shot | Needs          | State now                           | Priority |
| ---- | ---------------------------------------------------------- | ---- | -------------- | ----------------------------------- | -------- |
| T-1  | Clara offers, Elian's hands half raised                    | 2.2  | P-6            | Draft                               | S        |
| T-2  | Both hold the pastry                                       | 2.2  | P-6            | **New**                             | S        |
| T-3  | Elian has it, Clara's hands folded                         | 2.2  | P-6            | Draft                               | S        |
| T-4  | Mia offers, his hands not yet there                        | 5.2  | P-1            | **New**                             | 2        |
| T-5  | Four hands on the star                                     | 5.2  | P-1            | Draft                               | S        |
| T-6  | Arthur steadies, Elian lifts the star, with the branch tip | 5.5  | P-2, P-5, B-02 | Draft                               | S        |
| T-7  | The thread goes over, with the branch tip                  | 5.5  | P-2, P-5, B-02 | Draft. Fingers must hold the thread | S        |
| T-8  | The resident reaches for young Arthur's case, near         | 4.1  | P-8            | Draft. Hand and case must meet      | S        |

## People: runs

Drawn by the rig between two approved holds. **No run starts before both its holds are approved.**

| Code | Between                     | Shot | Drawings | Part drawn                  | Priority |
| ---- | --------------------------- | ---- | -------- | --------------------------- | -------- |
| R-1  | C-E2 and C-E3               | 1.4  | 6        | Whole, small                | 2        |
| R-2  | Samuel's nod                | 1.4  | 4        | Head                        | 3        |
| R-3  | C-C1 and C-C2               | 2.1  | 6        | Upper body                  | 2        |
| R-4  | T-1, T-2 and T-3            | 2.2  | 5 and 5  | Upper bodies                | 2        |
| R-5  | Elian turns to the tree     | 2.3  | 5        | Head                        | 3        |
| R-6  | C-A3 and C-A4               | 3.3  | 7        | Upper body                  | **1**    |
| R-7  | C-J3 and C-J4               | 4.2  | 6        | Upper body                  | 2        |
| R-8  | C-M8 and C-M9               | 5.1  | 4        | Upper body                  | 2        |
| R-9  | Elian: star, branch, Arthur | 5.4  | 4 and 5  | Head                        | **1**    |
| R-10 | C-A6 and C-A7               | 5.4  | 7        | Upper body                  | **1**    |
| R-11 | T-6 and T-7                 | 5.5  | 5        | Upper bodies and branch tip | **1**    |
| R-12 | T-7 to C-A8 and C-E10       | 5.5  | 5        | Upper bodies                | **1**    |
| R-13 | T-4 and T-5                 | 5.2  | 4        | Elian's arms                | 2        |

**Small face pictures,** cut from the same hold with another expression: Mia's brows (3.2), Arthur's brows and mouth (3.3), June's eyes and her smile, 4 drawings (4.1), and blinks for Mia (2.4) and Arthur (3.3, 6.3). All priority 2 or 3, except Arthur's brows in 3.3, which are 1.

## Props and the star

| Code    | What                                                                                    | Shots                        | Format                           | Size                           | State now                                           | Priority |
| ------- | --------------------------------------------------------------------------------------- | ---------------------------- | -------------------------------- | ------------------------------ | --------------------------------------------------- | -------- |
| **P-1** | Star in the hand, with the words                                                        | 5.2, 5.3                     | SVG artwork, exported as WebP    | 1200 × 1200, one file for both | Design chosen. **Final drawing needed**             | S        |
| **P-2** | Star on the branch, with its thread                                                     | 5.1, 5.4, 5.5, 5.6, 6.3      | SVG or WebP                      | 400 × 600                      | As above                                            | S        |
| **P-3** | Star far away, soft pale edge                                                           | 6.1, 6.4, 6.5                | WebP                             | 200 × 200                      | As above                                            | S        |
| P-4     | Paper: sheet, first fold, half made, one point left. It stays in her hand in 3.1 to 3.4 | 2.2, 2.4, 5.1                | Drawn into the people            |                                | Draft                                               | S        |
| P-5     | Red wool: loose over his hands, held up, hanging                                        | 5.3, 5.5                     | Drawn with P-1, T-6, T-7 and P-2 |                                | Draft. Loose version is **new**                     | S        |
| P-6     | Pastry in paper                                                                         | 2.2, 2.3                     | Drawn into the people            |                                | Stand-in                                            | S        |
| P-7     | Elian's bag on the snow                                                                 | 5.2, 5.4, 5.5, 6.1, 6.4, 6.5 | Drawn into the place             |                                | Draft. **Missing from the 6.1, 6.4 and 6.5 panels** | S        |
| P-8     | The small travelling case                                                               | 4.1                          | Drawn into T-8                   |                                | Placeholder                                         | S        |

## Air and light

| Code | What                         | Shots                   | Made as                        | State now            | Priority |
| ---- | ---------------------------- | ----------------------- | ------------------------------ | -------------------- | -------- |
| F-1  | Falling snow                 | All outdoors but 5.3    | Canvas 2D code                 | Still version exists | 2        |
| F-2  | Smoke, two columns           | 1.1, 1.2, 2.3, 6.4, 6.5 | One soft WebP, moved and faded | Still version exists | 3        |
| F-3  | Samuel's breath              | 6.2                     | One soft WebP                  | New                  | 3        |
| F-4  | The star in the tree's light | 5.5                     | A second, paler P-2            | New                  | 1        |

## Sound

Described in [AUDIO_DIRECTION.md](AUDIO_DIRECTION.md). All are **new**, and none has a source.

| Code | What                                                 | Files    | Priority                    |
| ---- | ---------------------------------------------------- | -------- | --------------------------- |
| A-1  | Narration                                            | 10       | 2. Captions work without it |
| A-2  | Dialogue                                             | 6        | 3                           |
| A-3  | Piano: opening notes, held note, single note, phrase | 4        | 2                           |
| A-4  | Ambience                                             | 4        | 2                           |
| A-5  | Single sounds                                        | Up to 12 | 3                           |

## Words and type

| Code | What                                                   | State now                         | Priority |
| ---- | ------------------------------------------------------ | --------------------------------- | -------- |
| W-1  | Typeface for captions and the invitation, under 100 KB | **New.** Panels use a system font | S        |
| W-2  | One written description for each of 19 beats           | **New**                           | S        |
| W-3  | Caption contrast, measured on the final pictures       | Not measured                      | S        |

## Changes to the town model

Small, and needed before export: a clock hand that moves (later in scene 6), windows that switch in groups, Elian's bag as a placed object.

## What the stills changed

Made on 20 December with `assets/final/rig`. Everything marked **S** that can be seen in a picture now exists, flattened into its still. For movement the same drawings must be exported again as separate pieces.

|                                 |                                                                                                                                                                                                                                                                                 |
| ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Star** (P-1, P-2, P-3, P-5)   | Final drawing. The same star at every size, with longer and shorter points, three creases on one point, a corner that would not stay tucked, a clumsy knot and loose wool                                                                                                       |
| **The eight corrections** (U26) | All made. June keeps her arm out. She stays to the right of young Arthur. The case is handed over. The wool lies over Elian's fingers, and he holds it as he ties. His bag stays with him. The clock says twenty-five past seven in scene 6. Mia is in the phone picture of 3.1 |
| **New, T-2**                    | Clara and Elian both hold the pastry, in 2.2                                                                                                                                                                                                                                    |
| **Found while drawing**         | Young Arthur had no face in 4.2, and Elian no eye in 2.2 and 5.5. Both heads now turn a little towards us. The bag was also outside the phone pictures of 5.4, 5.5 and 6.4, so on phones it stands just behind him                                                              |
| **The far star**                | Its soft edge is weaker than in the storyboard, so it stays paper and does not look like a lamp                                                                                                                                                                                 |
| **The resident** (C-R1, T-8)    | Still the simple figure from the storyboard. No design was ever made or approved for them                                                                                                                                                                                       |

## Making less

| Reuse                                                                                                             | Saves                                 |
| ----------------------------------------------------------------------------------------------------------------- | ------------------------------------- |
| V-04 and B-01 serve 1.3 and 5.6                                                                                   | One view. The repeat **is** the story |
| V-21 and B-02 serve 5.4 and 5.5                                                                                   | One view                              |
| V-28 is the last shot, the invitation and the final environment                                                   | Two views                             |
| V-02 is the opening page as well                                                                                  | One view                              |
| V-15 and V-19 each serve both sides of a dissolve                                                                 | Two views                             |
| C-A10, C-M10, C-E11: one drawing of the group, painted at three sizes                                             | Two drawings                          |
| Runs are calculated, not drawn by hand                                                                            | The most work of all                  |
| P-2 serves five shots                                                                                             |                                       |
| Wide and phone people are the same drawing, at two sizes, when the two cameras see them from nearly the same side | To be checked shot by shot            |

**Cannot be reused:** 1.4 and 6.2 look alike but use different cameras and light. So do 3.3 and 6.3.

## In numbers

|                           | Count                |
| ------------------------- | -------------------- |
| Painted views             | 28, as 56 exports    |
| Separate pieces of places | 9 rows, 15 files     |
| Single holds              | 45                   |
| Drawings with two people  | 8                    |
| Runs                      | 13, with 78 drawings |
| Star drawings             | 3                    |
| Sound files               | Up to 36             |

The storyboard estimated about 45 held poses. Single holds and shared drawings together come to 53. The extra ones are mostly the bus step, the exchange of the pastry and the distant versions.

## In what order

1. **The star** (P-1, P-2, P-3)
2. **5.5** (T-6, T-7, C-A8, C-E10)
3. **3.3** (C-A3, C-A4)
4. The two pairs: V-14 with V-15, V-18 with V-19
5. 5.4 and 5.2
6. Everything else marked **S**, by scene: 2, 4, 1, 6
7. Runs and pieces marked **1**, then 2, then 3
