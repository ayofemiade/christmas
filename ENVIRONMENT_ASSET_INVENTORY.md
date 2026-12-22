# Environment asset inventory

What exists, what is a placeholder, and what still has to be made.

**Status:** 19 December 2026. Creative direction approved by the owner.

## What the words mean

| Word                        | Meaning                                      | Anything here?                           |
| --------------------------- | -------------------------------------------- | ---------------------------------------- |
| **Concept art**             | Shows how a place should feel                | Yes, `concept/` and some of `locations/` |
| **Design reference**        | Fixes size, shape, colour or position        | Yes, `layout/`, `studies/`, `lighting/`  |
| **Production-ready asset**  | Final, at final size, layered, ready to load | **None yet**                             |
| **Implemented environment** | Running on the website                       | **None yet**                             |

"Modelled" below means it exists in the town model and can be painted from any side. It still has to be exported for production.

**Depth:** F foreground, M middle, B background. **Importance:** 1 the story fails without it, 2 the place feels wrong without it, 3 adds life.

## Places

| Asset                             | Purpose             | Scenes     | Depth | Reused | Importance | Made as                  | Exists   | Needs more design                  |
| --------------------------------- | ------------------- | ---------- | ----- | ------ | ---------- | ------------------------ | -------- | ---------------------------------- |
| Square                            | Centre of the story | 1, 3 to 6  | M     | Yes    | 1          | Painted layers           | Modelled | No                                 |
| Bakery outside                    | Warmth, Clara       | 1, 2, 5, 6 | M     | Yes    | 1          | Painted layers           | Modelled | No                                 |
| Bakery inside, through the window | Life, warmth        | 2, 6       | M     | Yes    | 1          | Part of the bakery layer | Modelled | Small: props                       |
| Bakery Lane                       | Elian's walk        | 1, 2, 6    | M     | Yes    | 1          | Painted layers           | Modelled | No                                 |
| Bus stop                          | Arrival             | 1, 6       | M     | Yes    | 1          | Painted layers           | Modelled | No                                 |
| Town from above                   | Opening and ending  | 1, 6       | B     | Yes    | 1          | Painted layers           | Modelled | Framing, in storyboard             |
| Square, remembered                | The memory          | 4          | M     | No     | 1          | Painted, own treatment   | Modelled | Background resident, in storyboard |

## The tree

| Asset                 | Purpose                 | Scenes     | Depth | Reused | Importance | Made as                                  | Exists          | Needs more design           |
| --------------------- | ----------------------- | ---------- | ----- | ------ | ---------- | ---------------------------------------- | --------------- | --------------------------- |
| Town tree             | Emotional centre        | All but 4  | F, M  | Yes    | 1          | Painted layer with clear background      | Modelled        | No                          |
| Empty branch          | Mia's question          | 1, 3, 5, 6 | F, M  | Yes    | 1          | Own layer, so it can move under the star | Modelled        | Export separately           |
| Younger tree          | The memory              | 4          | M     | No     | 1          | Painted layer                            | Modelled        | No                          |
| **Mia's star**        | "There's room for you." | 2, 3, 5, 6 | F     | Yes    | 1          | SVG, with real text                      | **Placeholder** | **Yes, next**               |
| Tree lights           | Life, warmth            | 1, 3, 5, 6 | M     | Yes    | 2          | Painted, a few glowing live              | Modelled        | No                          |
| Ornaments, five kinds | Belonging               | 3, 5       | F, M  | Yes    | 2          | Painted, two or three as SVG that sway   | Modelled        | Closer versions for scene 3 |

## Vehicles, street and houses

| Asset                         | Purpose                  | Scenes    | Depth | Reused | Importance | Made as                      | Exists   | Needs more design                             |
| ----------------------------- | ------------------------ | --------- | ----- | ------ | ---------- | ---------------------------- | -------- | --------------------------------------------- |
| Bus, door closed and open     | Arrival, and staying     | 1, 6      | M     | Yes    | 1          | Own layer, so it can roll in | Modelled | Driver's seat, if Samuel is seen at the wheel |
| Street lamp and lantern       | Light, scale             | All       | F, M  | Yes    | 2          | Painted                      | Modelled | No                                            |
| Houses round the square       | The town                 | All       | M, B  | Yes    | 2          | Painted                      | Modelled | No                                            |
| Town hall and clock           | Landmark in both times   | 1, 3 to 6 | M     | Yes    | 2          | Painted                      | Modelled | No                                            |
| Windows, six kinds            | Lives behind glass       | All       | M, B  | Yes    | 2          | Painted                      | Modelled | No                                            |
| Benches, fence, shelter, sign | Ordinary life            | 1, 3, 6   | F, M  | Yes    | 3          | Painted                      | Modelled | No                                            |
| Mending shop                  | Ordinary life            | 1, 6      | M     | Yes    | 3          | Painted                      | Modelled | No                                            |
| Far houses, firs, hills       | Depth, lights at the end | 1, 6      | B     | Yes    | 2          | One painted layer            | Modelled | No                                            |

## Air and light

| Asset                | Purpose                               | Scenes    | Depth | Reused | Importance | Made as                         | Exists                            | Needs more design             |
| -------------------- | ------------------------------------- | --------- | ----- | ------ | ---------- | ------------------------------- | --------------------------------- | ----------------------------- |
| Night sky            | Calm, space for words, later the Wall | All but 4 | B     | Yes    | 1          | CSS gradient and a few stars    | In the pictures                   | Must fit the Wall             |
| Falling snow         | Weather                               | All       | F     | Yes    | 2          | Canvas 2D                       | Still version                     | Live version                  |
| Window and lamp glow | Warmth                                | All       | M     | Yes    | 2          | Painted, plus a soft live layer | In the pictures                   | No                            |
| Chimney smoke        | Life                                  | 1, 6      | B     | Yes    | 3          | Short SVG loop                  | Still version                     | Live version                  |
| Footprints           | Elian's walk                          | 1, 2      | M     | No     | 3          | Painted                         | No, only supported by the painter | Yes                           |
| Memory treatment     | Another time                          | 4         | All   | Yes    | 1          | Painted in, not a live filter   | Modelled                          | Match to June on final export |

## Order of work

1. Mia's star.
2. The tree and empty branch as separate layers.
3. Square, bakery and lane, wide and tall versions.
4. Bus, in two states.
5. The memory.
6. Town from above, for the opening and ending.
7. Snow, glow, smoke.
8. Close-up ornaments, footprints.

## Files

**Concept art**

- [Town from above](assets/environments/concept/01-the-town-from-above.jpg)
- [Square and tree](assets/environments/concept/02-the-square-and-the-tree.jpg)
- [Bakery](assets/environments/concept/03-the-bakery.jpg) and [its window](assets/environments/concept/04-the-bakery-window.jpg)
- [Where the bus comes in](assets/environments/concept/05-where-the-bus-comes-in.jpg)
- [Bakery Lane](assets/environments/concept/06-bakery-lane-towards-the-tree.jpg)
- [The lights left on](assets/environments/concept/07-the-lights-left-on.jpg)
- [The square remembered](assets/environments/concept/08-the-same-square-remembered.jpg) and [now and then](assets/environments/concept/09-now-and-then.jpg)

**Places with people, for scale**

- [Arrival](assets/environments/locations/arrival-elian-at-the-stop.jpg), [bus stop and shelter](assets/environments/locations/bus-stop-and-shelter.jpg)
- [At the window](assets/environments/locations/bakery-elian-at-the-window.jpg), [Clara steps out](assets/environments/locations/bakery-clara-steps-out.jpg), [view from the doorway](assets/environments/locations/bakery-doorway-sees-the-tree.jpg)
- [Mia asks](assets/environments/locations/tree-mia-asks.jpg), [hanging the star](assets/environments/locations/tree-hanging-the-star.jpg), [June and the branch](assets/environments/locations/memory-june-and-the-branch.jpg), [the general shop](assets/environments/locations/memory-the-general-shop.jpg)
- [Tree near, middle, far](assets/environments/locations/tree-near-middle-far.jpg), [empty branch and placeholder star](assets/environments/locations/empty-branch-and-placeholder-star.jpg)

**Design references**

- Layout: [map](assets/environments/layout/01-town-map.jpg), [in the round](assets/environments/layout/02-town-in-the-round.jpg), [sight lines](assets/environments/layout/03-what-you-can-see-from-where.jpg), [phone and wide](assets/environments/layout/04-phone-and-wide.jpg)
- Studies: [street](assets/environments/studies/street.jpg), [windows and doors](assets/environments/studies/windows-and-doors.jpg), [roofs](assets/environments/studies/roofs-snow-and-chimneys.jpg), [tree and decorations](assets/environments/studies/tree-and-decorations.jpg), [materials](assets/environments/studies/materials.jpg), [colour](assets/environments/studies/colour.jpg), [layers](assets/environments/studies/one-picture-in-layers.jpg)
- Light: [four lights](assets/environments/lighting/evening-in-four-lights.jpg), [light sources](assets/environments/lighting/where-the-light-comes-from.jpg), [characters in the light](assets/environments/lighting/characters-in-the-light.jpg)

Everything was drawn by this project's own code in [assets/environments/rig/](assets/environments/rig/). No image generator, stock picture, outside 3D model or third-party art was used. To repaint: `node assets/environments/rig/build.mjs`.
