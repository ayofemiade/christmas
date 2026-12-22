# Motion technical architecture

> **Replaced in part, 20 December 2026.** The story is now one journey moved by scrolling. Where this document speaks of Continue, Back, progress marks or timed playing, [SCROLL_EXPERIENCE_ARCHITECTURE.md](SCROLL_EXPERIENCE_ARCHITECTURE.md) applies instead. The way people are drawn and animated still stands.

How the story's movement should be built. For the person who will write it.

**Status:** 20 December 2026. Approved by the owner ([C33](PRODUCT_DECISIONS.md#confirmed)). **Nothing here is built.** Before writing any code, read the guides in `node_modules/next/dist/docs/`, as [AGENTS.md](AGENTS.md) requires.

## The answer in short

**Painted pictures stacked in ordinary HTML, moved with position, scale, rotation and opacity by one GSAP timeline for each beat. Snow on one small canvas. Words as real text. No new packages.**

## What is known, and what is not

|                                             |                                                                                                                                                                                                                                                                                                                                                                                                 |
| ------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Verified** by measurement in this project | Four painted layers, a 5 s camera move and 160 snowflakes ran at 60 frames a second in Chromium on this computer, also with the processor slowed four times ([details](ENVIRONMENT_TECHNICAL_RECOMMENDATION.md#what-was-measured)). Four layers weigh 237 KB wide and 227 KB for a phone. The live 3D town is too slow. One figure takes 0.11 to 0.70 s to draw, so people cannot be drawn live |
| **Verified on 20 December**                 | The rig can draw in-between poses for three story movements. A flattened figure 1,100 pixels tall is 27 to 34 KB, a head-and-shoulders crop 14 to 17 KB. GSAP's core is 28 KB compressed                                                                                                                                                                                                        |
| **Proposed**                                | Everything below                                                                                                                                                                                                                                                                                                                                                                                |
| **Not tested**                              | Anything on a real phone. People as moving drawings in a browser. Runs at 12 a second beside smooth layers. The memory dissolve. The three-view pull-back. Sound together with pictures. Memory use                                                                                                                                                                                             |
| **Known limits**                            | The camera cannot turn. Lighting is painted in. People's drawings cannot be relit. New framings need the artist's computer                                                                                                                                                                                                                                                                      |

## Choosing the technique

| Option                                | Verdict                           | Why                                                                                                                                        |
| ------------------------------------- | --------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| HTML pictures with CSS transforms     | **Use, for scenes**               | Measured as fast. Accessible, simple, and the still version is the same markup                                                             |
| Layered WebP                          | **Use, for all painted files**    | Good size, transparent, widely supported. AVIF saved only 3 to 8% on layers. Use it for the flat stills, where one wide picture was 124 KB |
| PNG                                   | Masters only                      | Much larger                                                                                                                                |
| Short runs of drawings, as one strip  | **Use, for people**               | 4 to 8 drawings side by side in one file. The strip moves one step at a time behind a window. No decoding in the middle of a movement      |
| Full image sequences, for whole shots | No                                | 100.3 s at 12 a second would be about 1,200 full pictures                                                                                  |
| One large sprite sheet for everything | No                                | Large textures. Earlier work crashed an iPhone with oversized layers                                                                       |
| SVG for the town or people            | No                                | 770,000 faces in the town. A figure takes up to 0.7 s                                                                                      |
| SVG for small things                  | **Use**                           | Star words, thread, breath                                                                                                                 |
| Canvas 2D                             | **Use, for snow only**            | Many small things at once                                                                                                                  |
| Canvas for whole scenes               | No                                | Same speed as HTML here, and loses accessibility and simplicity                                                                            |
| Web Animations API, CSS animation     | Interface only: buttons, captions | No shared clock that can be paused, jumped and tested                                                                                      |
| GSAP timelines                        | **Use, for every beat**           | Already installed. Pause, jump, finish and reverse are built in                                                                            |
| A custom controller                   | **Use, but small**                | Decides which beat and which state. It contains no animation                                                                               |
| WebGL, 3D, video                      | No                                | Outside the approved direction                                                                                                             |
| Any new package                       | No                                | Nothing needs one                                                                                                                          |

**Only `gsap` and `@gsap/react` are needed.** ScrollTrigger, DrawSVG, MorphSVG and the others are not used in the story and should not be loaded.

## Parts

```text
Story page (server)        words, first picture, works without JavaScript
 └ StoryPlayer (client)    loaded after the first picture is visible
     ├ story machine       which beat, which state. Pure logic, no pictures
     ├ timing list         every beat, event, key picture and voice length, as data
     ├ Stage               current beat and next beat, stacked
     │   ├ layers          painted pictures
     │   ├ runs            strips for people
     │   └ star            its own layer, above the views
     ├ Snow                one canvas, kept alive across beats
     ├ Captions            real text
     ├ Controls            Continue, Back, Play it through, Pause, Sound
     └ Mixer               created only after the visitor chooses sound
```

| Place in `src` | Holds                                                    |
| -------------- | -------------------------------------------------------- |
| `content/`     | Words, descriptions and the timing list                  |
| `scenes/`      | One small file for each beat: which layers, which events |
| `animation/`   | The machine, the timeline builder, named speeds, snow    |
| `audio/`       | The mixer                                                |
| `ui/`          | Controls and captions                                    |

## The story machine

A pure function: state and event in, new state out. It knows nothing about GSAP, sound or React, so every rule in the [interaction specification](INTERACTION_SPEC.md#states) can be tested in Vitest without a browser.

```text
state   beat, phase, paused, playThrough, sound, calm, pendingPress
phase   arriving | playing | finishing | resting | waiting | ended
event   CONTINUE | BACK | PAUSE | RESUME | PLAY_THROUGH | STOP_PLAYING
        ARRIVED | BEAT_DONE | FINISH_DONE | REST_OVER | READY | FAILED
        HIDDEN | SHOWN | SIZE_CHANGED | CALM_CHANGED
```

**Rules that prevent trouble**

1. **Only the machine changes the beat.** A timeline may report that it has finished. It may never start the next one.
2. Every report carries the beat it came from. A report from a beat that has been left is ignored. This is what makes rapid pressing safe.
3. One press can be waiting, never two.
4. The machine is the only place that reads or writes saved progress.

## One clock for each beat

|                                   |                                                                                                                            |
| --------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| **Entering**                      | Build the beat's timeline, paused, at 0. Everything in the beat is placed on it: camera, runs, light, captions, sound cues |
| **Playing**                       | The timeline plays. Nothing else keeps time                                                                                |
| **Finishing**                     | Show the unseen key pictures at 0.3 s each, then set the timeline to its end                                               |
| **Resting**                       | The timeline is at its end and stopped. Snow and a breath may go on                                                        |
| **Pausing**                       | Pause the timeline, snow and sound together                                                                                |
| **Leaving**                       | Play the transition. Then remove the old beat completely                                                                   |
| **Waiting, when playing through** | The rest is the last part of the same timeline, not a separate timer                                                       |

**Never** use `setTimeout` or `setInterval` for anything the visitor sees. Never let CSS and GSAP move the same element.

**Breath, snow and the star's swing** run longer than a beat's own events. Breath and swing are calculated from time, not stored, so they can start at any instant. The swing begins when the thread is let go and uses the same start time in 5.5 and 5.6, which is why it crosses the cut without a jump.

**Runs.** The strip shows drawing number `floor(progress × count)`. Each can be reached directly, so a test can freeze drawing 4 of 7 and compare it.

**Testing hook.** In development, `?beat=5D&t=2.3` shows that exact instant, stopped. This is how every row of the breakdown is checked.

## Sound and picture together

- The beat's timeline is the master. At a cue it asks the mixer to start a file.
- Files are decoded before the beat begins. If one is not ready, the beat starts without it.
- Voice files are under 8 s, so picture and voice cannot drift noticeably.
- The timing list holds each recording's **true length**. A shot's length is the larger of its planned length and "voice start + voice length + 0.3 s".
- Pausing suspends the audio context. It is resumed only after a press.
- Long sounds (wind, the whole phrase) stream. Short ones are decoded.

## Loading

| When                | What                                                                                  |
| ------------------- | ------------------------------------------------------------------------------------- |
| First view          | Words, first picture (the dusk or night view), controls                               |
| After it is visible | Player code, the rest of beat 1A                                                      |
| While a beat plays  | All pictures of the next beat, downloaded **and decoded**                             |
| While it rests      | The beat after that, if the visitor has not asked to save data                        |
| After leaving       | Drop anything two beats old, except views used again: V-04, V-14, V-19, V-21 and V-28 |

- Two framings, chosen by shape with `<picture>`. Never both.
- The next beat is stacked under the current one before it is needed. A transition never waits for a download.
- If it is late: "One moment", as the interaction specification says.
- Image sizes go no higher than double density. Triple adds weight that nobody sees on painted work.

## Weight

|                                       | Phone                                      | Wide        | Basis                                                                                                                                         |
| ------------------------------------- | ------------------------------------------ | ----------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| **Still-picture version**             | 4.6 MB                                     | 8.2 MB      | **Measured** on the 44 finished pictures, as AVIF. A middle one is 107 KB for a phone, 196 KB wide. This replaces an estimate of 3.8 and 5 MB |
| **With movement, pictures of places** | 2 to 3 MB                                  | 2 to 3 MB   | Earlier estimate, 28 views, most with two layers                                                                                              |
| **With movement, people**             | 1 to 1.5 MB                                | 1.5 to 2 MB | **Estimate** from 14 to 34 KB a drawing                                                                                                       |
| **Sound, if chosen**                  | 1.5 to 2 MB                                | The same    | Estimate                                                                                                                                      |
| **First view**                        | Under 500 KB of pictures, 300 KB of script | The same    | Existing budget                                                                                                                               |

The storyboard review counted about 20 painted views. Counting dusk and night, near and far, and late versions separately, there are **28**, each in two framings: **56 exports**. Nothing is added to the story. The first count grouped them.

Spread over 100 seconds this is light. It is never downloaded at once.

## Performance

| Budget                        | Target                                  |
| ----------------------------- | --------------------------------------- |
| Frame rate                    | 60 a second. Never below 30             |
| Moving painted layers at once | 5 or fewer                              |
| Memory for pictures           | Under 120 MB on a phone. To be measured |
| Work in one frame             | Under 8 ms on a mid-range phone         |
| Response to a press           | Under 0.1 s                             |

**Rules.** Animate only transform and opacity. Promote a layer only while it moves. No live blur, shadow or colour filter. Canvas no sharper than double. Stop snow when the page is hidden. No measuring of the page inside a frame.

**Real limits to plan for**

| Risk                                                                | Where         | If it happens                                            |
| ------------------------------------------------------------------- | ------------- | -------------------------------------------------------- |
| Large pictures fill the phone's memory, and Safari reloads the page | 6.4           | Three stills that dissolve, each easing back a little    |
| The first dissolve stutters because a picture is not decoded        | All dissolves | Decode first. Otherwise cut                              |
| A strip is too large a texture on an old phone                      | 3.3, 5.5      | Keep strips under 4,096 pixels. Split, or use 4 drawings |
| 12 a second looks like a fault beside smooth snow                   | 3.3 first     | Try 15, or less snow during runs                         |
| Low power mode limits frames to 30                                  | iPhone        | Fine. Nothing depends on frame count                     |
| Chat apps open pages in their own small browser                     | Everywhere    | Test inside WhatsApp and Instagram                       |

### When a device struggles

Measure the first two seconds of 1.1. If the average frame is over 24 ms, step down, quietly, one at a time:

1. No smoke or ornaments
2. Half the snow
3. No difference between near and far layers
4. No snow
5. Runs become their first and last drawing
6. Still pictures with fades

It never steps back up in the same visit, never asks, and never says that anything is missing.

## Accessibility

- The picture area has one description for each beat. All layers are hidden from screen readers.
- Captions are text in one polite live region, updated once a beat.
- **Calm motion** swaps the timelines for the still version. It does not slow them down.
- The star's words exist as text in the page.
- Focus stays where it is when a beat changes.

## If something is missing

| Missing         | Result                                                    |
| --------------- | --------------------------------------------------------- |
| A layer         | The flat still of that beat                               |
| A run           | Its first and last drawing                                |
| The player code | The first picture, words and a link to the story in words |
| Sound           | Captions                                                  |
| Canvas          | No snow                                                   |

## Repeat visits, size changes, cleaning up

- Files keep the same address while their content is the same, so a second visit downloads little.
- Turning the phone loads the other framing, shows the current beat at rest, then drops the first.
- React's `useGSAP` with a scope removes every timeline when a beat leaves. Listeners for size, visibility and motion settings exist **once**, in the player. In development React mounts twice, so a doubled sound or a double-speed run is the sign of a missing clean-up.
- A test goes through all 19 beats twice and checks that timelines, listeners and canvases return to their starting number.

## Testing on real devices

Emulation is useful but proves nothing about a phone. Until this table has results, nobody may say the story works on phones.

| Device                                       | Why                                 | Needed for        |
| -------------------------------------------- | ----------------------------------- | ----------------- |
| Low-end Android, 3 GB or less                | Memory and frame time               | Finding the limit |
| **Mid-range Android, about three years old** | The main target                     | **Launch**        |
| **iPhone about four or five years old**      | Safari and its memory limit         | **Launch**        |
| Recent iPhone                                | Triple density, 120 frames a second | Launch            |
| Laptop with Chrome, Edge, Firefox            |                                     | Launch            |
| Mac with Safari                              | Sound and dissolves                 | Before any claim  |
| Tablet                                       | Both shapes                         | Good to have      |

On each: upright and sideways, sound on and off, reduced motion, low power mode, inside WhatsApp, ordinary 4G, and after five minutes of use.

**Write down:** device, system version, average and worst frame for 1.1, 3.3 to 4.1, 5.5 and 6.4, whether the page ever reloaded, and what was wrong to the eye. Unknown stays written as "not tested".

### The first test

**Shot 3.3 into 3.4 into 4.1**, wide and phone, with snow and the voice cue as a silent timer. It holds the finest acting, the heaviest dissolve and the beginning of a camera move. If it works on one mid-range Android and one older iPhone, the plan is sound. If it does not, the story ships as stills and nothing has been wasted.

The second is **6.4**, for memory.

## Risks

| Risk                                 | Likelihood     | Effect                          | Answer                                         |
| ------------------------------------ | -------------- | ------------------------------- | ---------------------------------------------- |
| Not enough time before Christmas     | **High**       | Movement missing                | Stills first, complete, then tier by tier      |
| No real phone to test on             | Open           | Nobody can claim it works       | [U30](PRODUCT_DECISIONS.md#unresolved)         |
| Runs look mechanical                 | Medium         | 3.3 and 5.4 lose feeling        | Space drawings by hand. Compare with the still |
| Joined drawings slow to approve      | Medium         | 5.5 is late                     | Draw it first                                  |
| Dissolves not in register            | Medium         | The memory looks like a mistake | Export both from one camera. Paper fallback    |
| Rapid pressing leaves a broken state | Low, by design | Confusion                       | The machine, and its tests                     |

## Not decided here

Where files are hosted, how messages are stored, and how the final environment is built. Those belong to later phases.
