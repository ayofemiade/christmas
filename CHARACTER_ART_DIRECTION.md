# Character Art Direction

The Light We Leave On. Version 1.0, 19 December 2026. **Status: approved as the base for later stages.** Arthur's scarf was aged afterwards, at the owner's request.

The story comes from [STORY_BIBLE.md](STORY_BIBLE.md). Individual designs are in [CHARACTER_BIBLE.md](CHARACTER_BIBLE.md).

![The cast](assets/characters/cast/cast-lineup.png)

## The idea

**Ink drawings with bodies inside them.** Each person is a solid form, measured in centimetres, and the pen draws that form from wherever we stand. It looks hand-drawn, but it turns, catches light and casts shadow like a real object.

This is how line art gains depth without becoming a 3D render. Nothing is a generated image, and nothing is traced from a photograph or film.

## How it feels real

| What you see | How it is made                                                        | Why                                                                               |
| ------------ | --------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| Outlines     | The true edge of each form, inked slightly heavier on the shadow side | The line changes as the figure turns, as it would for an artist drawing from life |
| Hatching     | Fine strokes that wrap around the body where light does not reach     | This is how engravers show roundness with ink alone                               |
| Soft shading | Two steps of shadow and one of light, from a single lamp              | Gives weight without a glossy, plastic look                                       |
| Cast shadow  | Head onto shoulders, scarf onto coat                                  | Things sit on each other, not beside each other                                   |
| Pen wobble   | A slight irregularity in every line                                   | Reads as a hand, not a machine                                                    |

## Proportion and anatomy

- Adults are about six heads tall and Mia a little over four. Real adults are seven to eight, so faces stay readable on a phone without becoming cartoon heads.
- Hands are about as long as the face from chin to hairline. Each has a wrist, palm pads, a curved knuckle line, three joints in every finger, a thumb that grows from the base of the palm, and nails. The story is told through hands: offering, folding, hanging, steadying.
- Grips are calculated from the object being held, so fingers close around it and wrists never bend further than a real one can.
- Shoulders, elbows, knees and wrists sit where real ones do, so movement can be believable.
- Each person has one shape idea, readable in silhouette.

| Person | Shape                                               | Why                                                                                             |
| ------ | --------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| Mia    | A kite                                              | Small, pointed at the top and wide at the hem, like something about to lift. It echoes her star |
| Arthur | A tall column, leaning forward                      | Upright for years, now bending towards people                                                   |
| Clara  | A round loaf                                        | Warm, solid, generous                                                                           |
| Elian  | A narrow upright, with one round weight at his side | The bag interrupts his outline. When he hangs the star it is gone                               |
| Samuel | A square                                            | Dependable                                                                                      |
| June   | A teardrop                                          | Soft and settled, a shape from another time                                                     |

![Silhouettes](assets/characters/cast/cast-silhouettes.png)

## Faces

- Eyes are natural in shape, a little larger than life, with one warm point of light. Mia's are the largest because she is the one who notices.
- Brows and eyelids do most of the acting, mouths the least. Feelings in this story are small.
- Noses, ears and jaws differ from person to person. Age is drawn with a few light lines, never with caricature.
- Nobody cries, gasps or grins at the viewer.

## Surface and materials

Everything is matte, like ink and watercolour on good paper.

| Material              | Drawn as                                       |
| --------------------- | ---------------------------------------------- |
| Skin                  | Smooth tone with a little warmth in the cheeks |
| Wool                  | Short scattered marks that follow the cloth    |
| Knitting              | Wavering vertical ribs                         |
| Tweed                 | Small slanted flecks and panel seams           |
| Canvas                | Sparse wear marks, a stitched patch            |
| Curls                 | Round coils inked as one mass                  |
| Straight or wavy hair | Long strands or overlapping locks              |

## Colour

- Clothes are muted and warm: berry, moss, terracotta, navy, plum. They are distinct at thumbnail size.
- **Elian wears the only pale, cool colour.** He looks slightly out of season until the town's light reaches him.
- **Nobody wears gold or bright yellow.** It is reserved for light, so a lit window or the tree always wins the eye. Samuel's buttons are pewter for this reason.
- Ink is a warm near-black (`#2b211d`). Paper is warm cream (`#f7efe0`). Shadow leans towards plum, not grey.

## The memory look

June and the young Arthur appear only in memory. The same drawings become paler, browner and slightly soft, like an old illustration. Skin keeps its warmth. They are never transparent or glowing, so they cannot be mistaken for ghosts.

## Relation to the world

The environment is not designed yet. When it is, it should share this ink, paper, shadow colour and single light source. Branches, the star, the pastry, the step and the steering wheel on the pose sheets are **stand-ins** to test hands and scale, not approved designs.

## Moving into animation

- Poses, gaze, blinking, brows, mouth, lean and head turn are already adjustable numbers.
- Clothes do not yet swing, and there is no walk cycle. Both belong to the animation phase, using the gait and spring tools in the `line-art-animation` skill.
- **Speed limit, measured.** Across several runs on this computer, redrawing a whole figure took between 0.11 and 0.70 seconds, so full figures cannot be redrawn every frame. The site would draw held poses ahead of time and move parts of them, such as eyes, hands and heads. This must be proved before scenes are built.
- The same measurements could guide a 3D modeller later, but these files are **not** 3D models and cannot be opened in Blender or a game engine.

## Where this departs from the skill

The skill's house style uses faceless figures and flat colour. This story needs faces, so we kept its ink, paper, wobble and solid-form rules and added faces, volume and shading.

## What to avoid

Glossy skin, oversized heads, identical smiles, button noses on everyone, thick uniform outlines, sparkles, lens effects, and any resemblance to a known film or studio character.
