# Environment: technical recommendation

For whoever builds the scenes. Nothing here is implemented on the website.

**Status:** 19 December 2026. Creative direction approved by the owner.

## Recommendation

**Paint the town once on our own computer, ship it as a few flat layers, and bring small things to life on top.** This is usually called 2.5D.

| Layer, back to front               | Made as                                                                     |
| ---------------------------------- | --------------------------------------------------------------------------- |
| Sky                                | CSS gradient and a few stars                                                |
| Far town and hills                 | Painted image                                                               |
| Houses                             | Painted image                                                               |
| Tree, bakery or bus                | Painted image. The empty branch is separate                                 |
| Characters                         | Held poses with small moving parts ([U14](PRODUCT_DECISIONS.md#unresolved)) |
| Near things                        | Painted image                                                               |
| Glow, smoke, star, a few ornaments | Small SVG or CSS, animated by opacity and transform                         |
| Falling snow                       | One Canvas 2D                                                               |
| Words and buttons                  | Ordinary HTML                                                               |

It works because the town already exists as a measured model. The painter can export any view in layers, and each layer is **complete behind the one in front**, so sliding them apart leaves no holes. [See one picture taken apart](assets/environments/studies/one-picture-in-layers.jpg).

## How the pictures are made

The rig in [assets/environments/rig/](assets/environments/rig/) holds the town in metres and paints it with a small drawing program we wrote. It runs in Chromium, using WebGL **on the artist's computer only**. Visitors never download it. It adds no package to the project.

This differs from the characters, which are drawn as SVG. The town has about 770,000 small faces, and SVG cannot hold that. Both follow the same ink, paper, colour and light rules, and the characters were placed in the town to check that they match.

## Options compared

| Option                    | Looks                             | Speed on phones                                                                      | Camera                                    | Work                                                  | Verdict                     |
| ------------------------- | --------------------------------- | ------------------------------------------------------------------------------------ | ----------------------------------------- | ----------------------------------------------------- | --------------------------- |
| Layered painted images    | Full quality, exactly as approved | **Very good**, measured below                                                        | Pans, gentle pushes, parallax. No turning | Low: the model exports them                           | **Use, as the base**        |
| SVG scenes                | Crisp, but simpler than this      | Poor at this detail. Our limit is about 4,000 paths on screen                        | Any zoom                                  | High, redrawn by hand                                 | Only for small parts        |
| Canvas 2D                 | Same as images                    | Good                                                                                 | Same as layers                            | Medium                                                | Snow only                   |
| CSS depth (3D transforms) | Same as images                    | Good, but large layers use a lot of memory                                           | Adds slight perspective                   | Low                                                   | Plain 2D movement is enough |
| One flat image per scene  | Full quality                      | Best                                                                                 | None                                      | Lowest                                                | The reduced-motion version  |
| Live lightweight 3D       | Full quality, free camera         | **Too slow.** 32 to 43 ms a frame on this laptop after the first, 129 MB of geometry | Free                                      | High: needs simplifying, testing and an HTML fallback | No                          |
| **Hybrid 2.5D**           | Full quality where it counts      | Very good                                                                            | Everything the story asks for             | Medium                                                | **Recommended**             |

## What was measured

On this computer (Intel Iris Xe, Chromium), with a 5-second camera move, four painted layers and 160 snowflakes:

| Test                                                  | Frames per second | Slowest frame |
| ----------------------------------------------------- | ----------------- | ------------- |
| Wide, 1600 x 900                                      | 60                | 20 ms         |
| Wide, processor slowed 4 times                        | 60                | 17 ms         |
| Phone size, 390 x 500 at 3x, processor slowed 4 times | 60                | 19 ms         |

| File sizes         | Four layers, WebP | Four layers, AVIF | One flat picture, AVIF |
| ------------------ | ----------------- | ----------------- | ---------------------- |
| Wide, 1920 x 1080  | 237 KB            | 229 KB            | 124 KB                 |
| Phone, 1170 x 1500 | 227 KB            | 208 KB            | 96 KB                  |

Both fit the budget of 500 KB of images before scrolling. WebP is enough, as AVIF saves little here.

**What this does not prove.** The processor was slowed but the graphics chip was not. It has not been run on a real phone, and characters were not in the test. A mid-range Android and an older iPhone must be tried before scenes are built.

## Rules for building

1. **At most five image layers per scene**, each no wider than 1.2 times the screen. Very large layers crashed an iPhone in earlier work. Four phone layers use about 28 MB once opened, which is fine.
2. Animate only `transform` and `opacity`. No live blur, and no live colour filter on full layers: paint the memory look into the image.
3. **Two framings per scene**, wide and tall, exported separately and chosen with `<picture>`. Never load both.
4. Load the next scene's layers while the current one plays. Drop layers two scenes back.
5. Snow: about 160 flakes on a phone, 300 on a wide screen. Stop when hidden or off screen. Canvas no sharper than 2x.
6. Drop things in this order on weak devices: smoke, swaying ornaments, half the snow, parallax. The flat picture always remains.
7. Export layers a little overlapped, and make each wider than the frame by the distance it will travel.
8. No words inside images.

## Accessibility and reduced motion

- Each scene is one picture with one written description. Layers, snow and glow are hidden from screen readers.
- **Reduced motion:** the flat picture, with no snow, parallax or camera move. It is designed, not a frozen frame.
- Movement longer than 5 seconds can be paused. Lights never flicker faster than three times a second.
- Words sit on calm sky, plain snow or a panel. Contrast is measured on the final picture, not assumed.

## What we give up

- **The camera cannot turn a corner.** It can pan, push in and pull back. The story asks for nothing more, but a storyboard that wants to circle the tree would need a short pre-made clip.
- **The final pull-back covers a large change of size**, from the branch to the whole town. Plan it as two or three painted views dissolving into each other, not one enormous image.
- **Lighting is painted in.** Changing dusk to night means crossfading two exports.
- **Repainting needs a computer with a graphics chip.** The full set takes about five minutes.
