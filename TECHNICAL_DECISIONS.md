# Technical decisions

Phase 0, 19 December 2026. Each entry gives the choice, what else was considered, and what it costs. "Deferred" means deliberately not installed yet, with the condition that would change that.

## Summary

| Area              | Decision                                                     | Status                               |
| ----------------- | ------------------------------------------------------------ | ------------------------------------ |
| Framework         | Next.js 16 App Router, React 19                              | Installed                            |
| Language          | TypeScript 6.0, strict                                       | Installed                            |
| Styling           | Tailwind CSS 4                                               | Installed                            |
| Animation         | One `requestAnimationFrame` loop and a canvas; no package    | Built (GSAP removed 20 December)     |
| Illustration      | Live SVG, with the `line-art-animation` library as candidate | Nothing to install                   |
| Particles, crowds | Canvas 2D                                                    | Browser built-in                     |
| WebGL             | Not used                                                     | Deferred, needs a proven case        |
| Audio             | Web Audio API                                                | Browser built-in                     |
| Validation        | Zod 4                                                        | Installed, checks environment values |
| Backend           | Supabase                                                     | Deferred to Phase 7                  |
| Tests             | Vitest, Playwright, axe                                      | Installed                            |

## Framework: Next.js App Router

The story itself could run on a plain Vite site. Next.js is chosen for what surrounds it:

- Each private message needs its own address, with a server deciding whether it exists, has expired or was deleted.
- Shared links need a preview image and title in the HTML, before any JavaScript runs.
- Secret keys and moderation need server code.

**Alternatives:** Vite (simpler and lighter, but we would add a separate server for messages); Astro (good for mostly static pages, weaker for one continuous interactive scene).

**Cost:** the framework's own JavaScript is about 133 KB compressed before we write anything. That comes out of the budget below.

## TypeScript 6.0 and ESLint 9, not the newest versions

TypeScript 7.1 and ESLint 10 exist, but the Next.js lint setup does not support them yet:

- `typescript-eslint` requires TypeScript below 6.1.
- The React, import and accessibility lint plugins stop at ESLint 9.

ESLint 9 is marked as no longer supported, so npm prints a deprecation notice on install. It is a development tool and never reaches visitors. Upgrade both when `eslint-config-next` supports them.

## Package manager: npm

npm is the only one installed on this machine. `.npmrc` saves exact versions so installs are repeatable.

## Animation

> **Replaced, 20 December 2026.** GSAP was removed. The story is a function of the scroll position, drawn by one loop in `src/animation/painter.ts`; see [SCROLL_EXPERIENCE_ARCHITECTURE.md](SCROLL_EXPERIENCE_ARCHITECTURE.md). The notes below are kept for the record.

### GSAP

GSAP gives us timelines that can be paused, reversed and scrubbed, which is what a story advanced beat by beat needs. (Phase 0 assumed scrolling; [decision D5](PRODUCT_DECISIONS.md#structure-and-story) replaced that with a Continue control, so ScrollTrigger may not be needed.) Its plugins cover the line art: DrawSVG (lines drawing themselves), MorphSVG (shape to shape), MotionPath (moving along a path), ScrollTrigger and SplitText.

**Licence:** GSAP uses its own "no charge" licence, not an open-source one. Commercial websites are covered, and the formerly paid plugins are now free. The main restriction is building no-code animation tools that compete with Webflow. The [licence page](https://gsap.com/standard-license) was read on 19 December 2026 (last modified 30 May 2025). Webflow can change the terms, so check again before launch.

Every plugin ships in the same package, so nothing extra is needed. Ten were loaded successfully, including all those named above.

**Alternatives:**

- Motion for React: good for interface states, weaker for long scrubbed sequences. A second animation library would be weight without a need.
- Rive or Lottie: they need artwork made in their own editors, and Lottie files are hard to make interactive.
- anime.js: smaller, but no equivalent to ScrollTrigger and MorphSVG together.

### Architecture rules

1. **One timeline value drives a scene.** A scene is a function of progress from 0 to 1. A Continue button or a test can set that value, so any moment can be frozen and checked.
2. **One owner per element.** CSS, GSAP and hand-written loops never animate the same property of the same element.
3. **React renders the structure; animation code moves it.** Frame-by-frame values stay out of React state.
4. **Use `useGSAP` with a scope**, so animations are cleaned up when a scene unmounts. Register plugins once, in one file in `src/animation`.
5. **Move and fade only** (transform and opacity) wherever possible. Avoid animating size or position properties.
6. **Native scrolling.** No scroll hijacking and no smooth-scroll library.
7. **Stop what cannot be seen.** Off-screen scenes and hidden tabs pause.

## Illustration: SVG first, Canvas for quantity

**SVG** suits the drawn look. It stays sharp at any size, can draw itself line by line, and each part can be animated and labelled.

- Keep live SVG under roughly 4,000 paths on screen. This is a working guide from an earlier project, not a hard limit, and should be measured on our own artwork.
- Size SVGs to the screen and move the camera with `viewBox`. An oversized SVG layer has crashed an iPhone on a previous project.
- Artwork that animates lives in `src/artwork` as code. Static artwork is served from `public`.

**The line-art library:** the installed `line-art-animation` skill includes four small MIT-licensed files for ink lines, walking, springs and day/night colour. It is the strongest starting point for hand-drawn characters. It works directly on the page rather than through React, so each scene would be mounted inside one client component. It should be copied in only after the visual direction is approved.

**Canvas 2D** is for many small things at once, such as snow or a large number of lights. Canvas content is invisible to screen readers, so it only carries decoration, or has an HTML equivalent.

**SVGO** (SVG clean-up) is deferred until there is real artwork. Its default settings can remove the ids that animation depends on, so it needs configuring against real files.

**Painted images:** if the direction uses painted backgrounds, they will be layered WebP or AVIF images, with SVG and Canvas on top. The proposed town does this: [measurements and reasons](ENVIRONMENT_TECHNICAL_RECOMMENDATION.md). Its pictures are painted with WebGL on our own computer, so visitors still download none.

## WebGL: not now

> **Confirmed 19 December 2026.** The owner chose line art with depth, drawn in code, so no 3D engine is needed ([C12](PRODUCT_DECISIONS.md#confirmed)). How drawn figures reach the page quickly is still to be tested (U14).

Nothing in the brief needs it. Storybook depth can come from layered SVG and images. Three.js would add a large download, extra battery use and a second rendering system to keep accessible.

**What would change this:** an approved scene that SVG and Canvas demonstrably cannot deliver at an acceptable frame rate on a mid-range phone, shown with a prototype. If that happens, start with a small 2D WebGL library, and load it for that scene only.

## Audio

**Choice:** the browser's Web Audio API, through one small module in `src/audio` when the sound work begins.

It gives precise timing, crossfades and separate volume for music, ambience and effects. Long music can stream from an ordinary audio element feeding the same mixer.

**Alternatives:** Howler.js is convenient, but its last release was in September 2023. It is the fallback if wrapping Web Audio costs more than expected. Tone.js is for making music in code, which we do not need.

**Rules:**

- Sound is off until the visitor turns it on. Browsers block it before an interaction anyway.
- A mute control is always reachable and the choice is remembered.
- Nothing in the story depends on hearing it. Speech needs captions or a transcript.
- Sound fades out when the tab is hidden.
- Nothing downloads until sound is enabled.
- Every file's source and licence is recorded when it is added.

## Backend: ready for Supabase, not connected

No client package, project, table or schema exists. The planned shape:

- Code goes in `src/server` and runs only on the server. Add the `server-only` package then, so importing it into browser code fails the build.
- Expected packages: `@supabase/supabase-js`, plus `@supabase/ssr` only if visitors sign in. Nothing currently requires accounts.
- Zod validates everything a visitor submits, on the server.

Questions the design must answer in Phases 7 and 8:

| Topic       | Starting position                                                                                                                                               |
| ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Links       | Long random tokens, never sequential ids. Store a hash of the token rather than the token.                                                                      |
| Access      | Row-level security on every table, with no direct public reads of private messages.                                                                             |
| Privacy     | Message pages are never indexed, cached publicly, or given a preview that reveals the message.                                                                  |
| Expiry      | A fixed lifetime with scheduled deletion, plus a way for the sender to delete early.                                                                            |
| Public wall | Nothing appears before moderation. Plain text only, with rate limits and a report option.                                                                       |
| Law         | Visitors from many countries means a privacy notice, minimal data and a deletion route. Decide how to treat children, since a Christmas site will attract them. |

## Performance

Starting budgets for the first view, on a mid-range phone:

| Measure                       | Target                         |
| ----------------------------- | ------------------------------ |
| Largest element visible (LCP) | Under 2.5 s                    |
| Response to input (INP)       | Under 200 ms                   |
| Layout shift (CLS)            | Under 0.1                      |
| JavaScript, compressed        | Under 300 KB                   |
| Fonts                         | Under 100 KB                   |
| Images before scrolling       | Under 500 KB                   |
| Frame rate                    | 60 fps, and never below 30 fps |

JavaScript sizes measured on this install, compressed:

| Part                                                 | Size         |
| ---------------------------------------------------- | ------------ |
| Framework (Next.js and React)                        | about 133 KB |
| GSAP core and ScrollTrigger                          | about 46 KB  |
| DrawSVG, MorphSVG, MotionPath and SplitText together | about 25 KB  |
| **Left for our own code if all are loaded at once**  | about 96 KB  |

Scenes therefore load as the visitor approaches them, and the first frame is complete before any animation code arrives.

## Accessibility

The target is WCAG 2.2 level AA.

- **Reduced motion is a designed version**, not animation switched off. Each scene needs a still composition that tells the same part of the story.
- Story text is real HTML in reading order, never only inside a picture or canvas.
- Everything interactive works by keyboard and touch, with visible focus.
- Meaningful artwork gets a description; decoration is hidden from screen readers.
- No flashing more than three times a second. This matters for twinkling lights.
- Anything that moves on its own for more than five seconds can be paused.
- **International audience:** story text stays in `src/content`, separate from scenes, so translation remains possible. Avoid text baked into artwork. Allow for longer words and right-to-left scripts in layouts.

Automated checks (axe) run in the browser tests. They catch only part of the problem, so keyboard and screen-reader checks by a person are still needed.

## Testing

- **Vitest** checks logic. It runs in plain Node because there are no components to test. Add a simulated browser only if component tests prove useful.
- **Playwright** checks the production build in desktop Chromium, desktop WebKit and an iPhone-sized WebKit. WebKit is the engine behind Safari. This is close to an iPhone, but not a substitute for one.
- **Visual regression** is built into Playwright (`toHaveScreenshot`), so no extra package is needed. Baselines start once there is approved design to protect. Screenshots differ between operating systems, so they must be made on one consistent machine.

## Story pages

- **Typeface:** Alegreya (SIL Open Font License), one 43 KB file kept in `src/app/fonts`, so building and visiting never depend on Google.
- **Pictures:** plain `<picture>` with AVIF and a WebP fallback, instead of `next/image`. They are already made in their final sizes, and phone and computer need different drawings. The folder number (`/pictures/1/`) must go up when pictures change, because browsers keep them for a year.
- **Measured on 20 December 2026, emulated, not on a real phone:** the opening downloads 330 KB on a phone and 381 KB on a computer. The whole story downloads 4.4 MB on a phone and 7.9 MB on a computer, a page or two ahead of the reader.
- **Text contrast, measured on the finished pictures:** at least 4.5 to 1 for every caption and control sampled, in eight window sizes.

## The journey (20 December 2026)

Replaces "Story pages" and "Movement in the story" below, which describe the Continue player.

- **How it works:** one tall page. A sticky stage holds two canvases: the picture and the air (snow, smoke, one breath). A playhead follows the scroll softly; everything drawn is worked out from it. People act on a clock of their own that plays forward on arriving and backwards on going back. Words are real HTML in reading order, faded by the same playhead.
- **Pictures:** `/pictures/3/`. Stations are the approved stills (1920×1080 wide, 828×1800 phone). Travels are 1280×720 and 552×1200 drawings in `t/`. `map.json` says what is where. To remake: `node assets/motion/rig/build.mjs DIR` with `TALL=1` for phone, `python assets/motion/rig/export.py DIR 3 wide|phone`, `node assets/journey/rig/build.mjs DIR/wide wide` (and phone, and `last 6.4c-6.5` for the final picture), then `python assets/journey/rig/export.py DIR wide|phone`.
- **Loading:** about 5.5 screens ahead, four files at a time, every sixth drawing of a travel first. Only pictures near the playhead are unpacked.
- **Sound:** made in the browser (wind, the bus, paper), off until asked for. No sound files.
- **Measured on 20 December 2026 on one Windows computer, headless Chromium with the graphics card on, not on a real phone:** opening ready in 0.3 to 1.3 s, largest paint 0.14 to 0.42 s. First download 3.3 MB on a laptop, 2.0 MB on a phone-sized window. Whole story 41.6 MB wide and 24.1 MB phone, fetched while scrolling. Scrolled steadily through the whole story: 60 frames a second at 1265×598 and 1920×1080 (95% of frames within 16.8 ms), with about 15 pauses of 0.1 to 0.8 s. In a phone-sized window with the processor slowed four times: median 16.8 ms, 95% within 50 ms, longest pause 1.5 s. Without the graphics card, frames take 70 to 150 ms.

## Movement in the story

- **How it works:** React lays a scene out, and one loop (`src/animation/stage.ts`) moves it. `src/animation/scenes.ts` says what moves and when. Acting is real drawings, about 10 to 12 a second. Only the part of the picture that changes is stored, as a sheet of crops, and copied to a canvas over the still. No new packages.
- **Files:** `/pictures/2/` holds the moving version, in AVIF, and in WebP for older iPhones. `/pictures/1/` holds the approved stills with their painted snow. They are used for reduced motion and for any scene whose moving parts fail to load. To remake: `node assets/motion/rig/build.mjs DIR`, then `python assets/motion/rig/export.py DIR 2` (Python with Pillow, numpy and scipy). Raise the folder number when pictures change after launch.
- **Slow devices:** if frames average more than 24 ms, smoke and half the snow go first, then all snow. Above 50 ms after that, the story continues in still pictures.
- **Measured on 20 December 2026, on one Windows computer, not on a real phone:** 60 frames a second with no frame longer than 33 ms in computer windows. In a phone-sized window with the processor slowed four times, 19 ms on average, with a few pauses of 0.1 to 0.4 seconds when a scene is prepared. First scene 0.9 MB (phone size) and 1.3 MB (computer). Whole story 8.6 MB and 14.1 MB, fetched as the reader goes. Played straight through: 1 minute 56 seconds.

Where this differs from the approved motion documents:

- People also blink in 2.2, 2.4, 3.2, 4.2, 5.2, 5.4 and 6.2, not only in 2.4, 3.3 and 6.3. Arthur does not blink in 3.3, because his picture changes there.
- The pushes in 2.1 and 4.1 grow 1.2 times inside the first view, then dissolve to the nearer view, instead of one shared push through both.
- 5.6 begins soon after the star is let go, not at the same moment in its swing, so the swing can be seen from near.
- Elian fades in at the start of his walk in 5.1.
- Played straight through, the story lasts 1 minute 56 seconds instead of about 100 seconds, because acted pictures need longer than still ones.
- The opening has falling snow too, with a button to pause it.

## Depth (21 December 2026)

Stage A of Option 4 in `3D_DEPTH_FEASIBILITY_REPORT.md`, built on the existing canvas and animation loop. No new library, no WebGL on the page.

- **Where the depth comes from.** The offline painter now reads back how far each pixel is from the eye (`assets/environments/rig/stage.mjs`, `depth: true`). Repainting a station this way matches its approved still exactly (0 pixels differ for 1.1b and 2.2a), so the depth fits the picture.
- **The mouse "look".** It runs at two stations: the bakery doorway (2.2a) and the opening town (1.1b). The near layer moves; the rest of the picture, and so the page's paper, stays still.
  - At 2.2a the near layer is Mia. Behind her is the same town painted without her, used only within a few pixels of her edge.
  - At 1.1b the near layer is the nearest roofs. These are the only near things whose base is out of the picture. Anything that stands on the visible ground would slide on it, so it stays in the back layer. The effect here is therefore small.
  - Most it moves: 0.42% of the width at 2.2a (8 px on a 1920 screen, 2 px up and down) and 0.32% at 1.1b.
  - It eases over about 0.3 s and returns to rest when the mouse leaves the page or the window loses focus.
  - It only works with a real mouse or trackpad (`hover: hover` and `pointer: fine`), at rest, before anyone acts, after nightfall, and while the snow is not paused.
  - It is off with reduced motion and on slow devices.
  - Files: `assets/depth/rig/layers.mjs` and `cut.py`. Downloads: 7 to 14 KB per piece, wide pictures only.
- **Snow in depth.** There is a small depth picture for each of 18 stations in both shapes (`public/pictures/3/*/d/`, 207 KB in all).
  - Each flake has a distance within the station's own range. It fades out when something nearer stands where it is, so far flakes pass behind people, the tree and the houses.
  - Far flakes are smaller, slower and dimmer.
  - On wide screens, nine large soft flakes pass very close to the eye. They are off on phones: on a phone with the CPU slowed 4 times, they doubled the median frame time (measured).
  - Depth is not used in the memory (scene 4), on the paper star, or in Arthur's close-up (3.3a).
- **The tree's lights breathe** at 1.2a and 1.1b. A copy of the tree with its lights turned down (`GLOW=0.55`) fades in and out over about 6.8 s, at most 70%. It is used on wide screens only, and is off with reduced motion, on slow devices, and while the snow is paused. Downloads: 91 KB and 64 KB.
- **Fallback.** If any of these files is missing, the approved flat picture and the old snow are shown. A test blocks every one of these files and the story plays as before.
- **Measured** on 21 December: headless Chromium with GPU on this PC, production build. These are not real devices.
  - Moving the mouse for 6 s at 1.1b, 2.2a, 1.2a and 3.2a (1920×1080): median frame 16.7 ms, p99 16.8 ms, no long tasks, JS heap 4.8 to 5.3 MB. With the effects blocked: the same.
  - Whole story at 1265×598@1.5: median 16.7 ms, p95 16.8, 10 frames over 50 ms. The first screen downloads 3.53 MB (3.49 MB with the effects blocked); the whole story 41.9 MB.
  - Whole story at 390×844@3 with the CPU 4× slower: median 16.7 ms, p95 33.4, 49 frames over 50 ms. The old painter, on the same day and machine: median 16.7 ms, 62 and 221 frames over 50 ms in two runs.
