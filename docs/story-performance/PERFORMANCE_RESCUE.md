# Story performance rescue

23 December 2026. Scope: the scroll story on `/` only. Send a Little Light and the wall were not touched.

## 1. How the story works (what was inspected)

- **One loop.** `createPainter` (`src/animation/painter.ts`) runs one `requestAnimationFrame` loop. Each frame it does five things:
  1. reads the scroll position (`getBoundingClientRect` once);
  2. eases a playhead `s` towards it;
  3. asks for the pictures near `s`;
  4. repaints the picture canvas only when something changed (`dirty`);
  5. always redraws the snow canvas.
- **Pictures.** The town was painted beforehand. Each shape has:
  - full stills: 1920×1080 on wide screens, 828×1800 on phones;
  - 706 travel frames: 1280×720 wide, 552×1200 phone;
  - one sprite sheet per act, 20–47 MB once decoded.

  Everything is stored as AVIF with a WebP fallback in `public/pictures/3/`.

- **Loading.** `src/animation/pictures.ts` fetches files up to 5.5 screens ahead and keeps them packed. It decodes (`createImageBitmap`) only the ones within about half a screen, and closes them again behind the reader.
- **Drawing.** A travel frame is the nearest drawing moved and resized to the exact camera. At rest, acts are drawn as sprite-sheet cells over the still.
- **Weather.** `src/animation/weather.ts` draws on its own canvas: 300 flakes (170 on phones), chimney smoke and Samuel's breath. A small depth map lets flakes pass behind things.
- **Phones** use the phone picture set, no mouse look, no close flakes, and a canvas capped at the pictures' own width.

## 2. How it was measured

- **Server.** A production build (`next build`, `next start`) on its own port.
- **Browser.** Playwright's Chromium, driving the laptop's real GPU (Intel Iris Xe through ANGLE/Direct3D 11, confirmed with `WEBGL_debug_renderer_info`). Network cache off.
- **One run.** Load, then 4 s at rest at the opening, then the whole story:
  - 0.8 of a screen per scroll;
  - a reader's pause of 0.9 s after each one;
  - then a jump back to scene 2.
- **Recorded:**
  - frame gaps from `requestAnimationFrame`;
  - long tasks and long animation frames;
  - main-thread busy time (CDP `Performance.getMetrics`);
  - every unpacked picture and when it is closed again;
  - whether the picture is complete at each pause.
- **Configurations:** desktop 1440×900, 1265×598 @1.5, 2560×1440, and 1440×900 with the CPU slowed 4×. Phone 390×844 @3 with the CPU slowed 4× (mid-range) and 6× (low-end), and 375×667 @2 at 4×.
- **Scrolling.** Desktop runs scroll with synthesized mouse-wheel gestures. Phone runs scroll by script, because synthesized touch did not move this page.
- **Traces.** Chrome traces of single stretches, and of one complete desktop run, were used to find causes.
- **Limits.**
  - All phone numbers are **emulated**: a fast laptop CPU slowed down, with the laptop's GPU. No physical phone was used.
  - A slowed CPU does not slow the GPU, and real phone GPUs are weaker.
  - "Picture incomplete at a pause" also counts places where an act is still playing, because acts at 5.4b take several seconds. Read it as a comparison between versions, not as a count of loading gaps.

## 3. Baseline (before any change)

| Configuration        | Ready | Busy at rest | Scrolling fps | Frames >50 ms | Frames >100 ms | Worst frame | Long tasks | Pictures held (peak) |
| -------------------- | ----- | ------------ | ------------- | ------------- | -------------- | ----------- | ---------- | -------------------- |
| Desktop 1440         | 1.4 s | 18%          | 49            | 31            | 14             | 2.3 s       | 5          | 249 MB               |
| Desktop 1265 @1.5    | 1.2 s | 20%          | 47            | 22            | 13             | 2.1 s       | 3          | 242 MB               |
| Desktop 2560         | 1.5 s | 19%          | 34            | 33            | 17             | 11.1 s      | 8          | 249 MB               |
| Desktop 1440, CPU 4× | 6.3 s | 86%          | 32            | 232           | 58             | 1.7 s       | 115        | 249 MB               |
| Phone 390 @3, CPU 4× | 3.8 s | 73%          | 36            | 177           | 34             | 2.8 s       | 81         | 130 MB               |
| Phone 390 @3, CPU 6× | 5.5 s | 94%          | 29            | 366           | 84             | 2.6 s       | 183        | 130 MB               |
| Phone 375 @2, CPU 4× | 3.9 s | 67%          | 42            | 143           | 24             | 1.1 s       | 67         | 138 MB               |

- **Unpacking.** One pass through the story unpacked about 3.2 GB of pictures on desktop and 2.3 GB on phones. The largest single unpack was 45 MB and took 0.4–0.6 s.
- **Phone at rest.** At scene 2.3a, with nothing happening, the emulated phone's main thread was 53% busy:
  - switching the snow off brought it to 28%;
  - hiding the words and title as well brought it to 17%;
  - stopping the frame loop as well brought it to 13%.

## 4. Root causes found

1. **Sprite sheets were drawn from the whole sheet.**
   - What: each act's drawings sit on one sheet of up to 3980×3850 pixels. The first draw from a sheet uploads all of it to the GPU, on the page's main thread.
   - Measured: 93 ms on desktop and 225 ms on the emulated phone, exactly as a character starts to move.
   - The trace showed `GpuImageDecodeCache::UploadImage` taking up to 91 ms and blocking the frame.
2. **The opening picture stayed in the page for good.**
   - What: the `<img>` under the canvas, shown before the canvas is ready, stayed drawn even though the canvas covers it completely.
   - In a full desktop run, a 2.65 s stall had no busy thread anywhere. During it, the compositor ran in its restricted-memory tile mode (`ALLOW_PREPAINT_ONLY`) and kept holding back the page's frames.
   - With the picture no longer drawn after the canvas has faded in, that 2.6 s stall did not happen again in four desktop runs. This is a likely cause rather than a proven one.
3. **An invisible animation ran forever.**
   - What: the line under "Scroll to come into town" kept animating after the title had faded to nothing. A faded element can't animate on the compositor, so every frame paid for style, prepaint and paint on the main thread.
   - Measured: prepaint 6.9% and style 3.3% of the phone's main thread at rest.
4. **The snow was one fill per flake.**
   - What: 170–300 separate path fills with a new transparency each, every frame. That was most of the snow's script cost.
5. **Fetching and unpacking happened on the page thread.**
   - What: while a phone scrolled, about 10% of its main thread went on `fetch`, `requestResource` and blob handling, and 5% on starting decodes.
6. **Travel frames drew pictures that were then covered completely.**
   - What: each frame drew the nearest drawing unmoved, then moved, then both neighbours. Whenever a moved drawing covers the whole canvas, the first two are never seen.
7. **The canvas was larger than the pictures.**
   - Phones: a 900-pixel-wide phone canvas for 828-pixel pictures.
   - Ultrawide and 1440p screens: a canvas at screen size for 1920 pictures.
8. **The tree's lights repainted the whole canvas every frame** on wide screens at 1.1b and 1.2a, where only a small rectangle changes.

Ruled out:

- The words are not separate composited layers (6–8 layers in all).
- Image sizes are already sensible for travel frames.
- Decoding happens once per picture per pass, with no repeated decoding.
- The JavaScript heap stays at 5–8 MB, and the unpacked-picture count returns to near zero at the end, so there's no leak.

## 5. What was changed

| #   | Change                                                                                                                                                   | File                                             | Visual effect                                                               |
| --- | -------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------ | --------------------------------------------------------------------------- |
| 1   | Sheets are cut into separate drawings after unpacking, so only the drawing shown is uploaded. The whole sheet is closed afterwards.                      | `pictures.ts`, `picture-worker.ts`, `painter.ts` | None                                                                        |
| 2   | Fetching, unpacking and cutting moved into a Web Worker. Pictures come back without a copy. If the worker fails, the page falls back to doing it itself. | `picture-worker.ts`, `pictures.ts`               | None                                                                        |
| 3   | The opening `<img>` stops being drawn 0.8 s after the canvas is ready. It comes back if the canvas is rebuilt, for example when a phone turns.           | `globals.css`                                    | None                                                                        |
| 4   | The title's animated line stops once the title has faded out (`data-gone`). The title stays in the accessibility tree.                                   | `painter.ts`, `globals.css`                      | None (it was invisible)                                                     |
| 5   | Snow flakes are filled together by brightness: 32 levels, at most 32 fills a frame.                                                                      | `weather.ts`                                     | Brightness rounded to 1/64. Not visible on moving flakes                    |
| 6   | A travel frame skips drawings that a later drawing covers completely.                                                                                    | `painter.ts`                                     | None: pixel-identical, see §8                                               |
| 7   | The phone canvas is capped at 828 wide (the pictures' width). The snow canvas is capped at about 1920 wide.                                              | `painter.ts`, `weather.ts`                       | None by eye (§8)                                                            |
| 8   | Large screens keep a full-resolution canvas. If frames are measured slow, the picture canvas drops to 1920 wide and the browser stretches it.            | `painter.ts`                                     | Slightly softer lines only on a slow computer with a screen wider than 1920 |
| 9   | While only the tree's lights change, only their rectangle is repainted.                                                                                  | `painter.ts`                                     | None                                                                        |

Not changed: the story, words, scene order, timing, camera moves, characters and artwork. No new dependencies; no Three.js or GSAP.

**A change I made and then took back.** I first capped every wide canvas at 1920. At 2560 the browser's stretch was visibly softer than the canvas's own, so for line art that was a loss. Change 8 replaced it: the cap now applies only when the computer can't keep up.

## 6. Results after the changes (same harness, same machine)

| Configuration        | Ready       | Busy at rest | Scrolling fps | Frames >50 ms | Frames >100 ms | Worst frame  | Long tasks  | Pictures held (peak) |
| -------------------- | ----------- | ------------ | ------------- | ------------- | -------------- | ------------ | ----------- | -------------------- |
| Desktop 1440         | 1.2 s       | 20%          | 53 (49)       | 28 (31)       | 7 (14)         | 1.1 s (2.3)  | 0 (5)       | 223 MB (249)         |
| Desktop 1265 @1.5    | 1.2 s       | 10% (20)     | 50 (47)       | 21 (22)       | 13 (13)        | 1.4 s (2.1)  | 1 (3)       | –                    |
| Desktop 2560 *       | 1.6 s       | 23%          | 45 (34)       | 28 (33)       | 15 (17)        | 3.2 s (11.1) | 0 (8)       | 227 MB (249)         |
| Desktop 1440, CPU 4× | 4.5 s (6.3) | 90% (86)     | 40 (32)       | 103 (232)     | 21 (58)        | 1.4 s (1.7)  | 70 (115)    | –                    |
| Phone 390 @3, CPU 4× | 3.4 s (3.8) | 71% (73)     | **52 (36)**   | **28 (177)**  | **11 (34)**    | 1.0 s (2.8)  | **27 (81)** | 129 MB (130)         |
| Phone 390 @3, CPU 6× | 5.3 s (5.5) | 94%          | **41 (29)**   | **109 (366)** | **29 (84)**    | 1.3 s (2.6)  | 80 (183)    | –                    |
| Phone 375 @2, CPU 4× | 3.3 s (3.9) | 72% (67)     | **53 (42)**   | **29 (143)**  | **9 (24)**     | 0.5 s (1.1)  | 27 (67)     | –                    |

Baseline in brackets. \* 2560 is from the final code, with change 8; in that run the canvas switched to 1920 wide. "–" means not measured on that configuration after the change.

- **"Busy at rest"** is measured 1.5 s after the opening becomes still, while evening falls (windows lighting one by one for about 6.5 s). It therefore includes that animation.
- **At a plain resting place** (scene 2.3a), the emulated phone's main thread went from 52.6% to 45.6% busy.

**A visible browser window behaves differently.** The freezes of a second or more in the table come from the hidden (headless) test browser. The same full run in a visible window had none:

| Visible window, desktop 1440     | Original | New    |
| -------------------------------- | -------- | ------ |
| Worst frame during the story     | 134 ms   | 133 ms |
| Frames over 50 ms                | 20       | 9      |
| Frames over 100 ms               | 4        | 2      |
| Long tasks                       | 4        | 0      |
| Main thread busy while scrolling | 16.7%    | 11.9%  |

That window was held at 30 fps for both versions, at rest too, so the cap came from this computer, not from the site. The 60 fps target therefore couldn't be checked in a visible window here.

## 7. What remains

- **Freezes in the hidden browser.** These are one-off freezes of 0.5–3 s at scene changes such as wash-2, 4.1a, 5.2a and 5.4b. They appear in both versions, and their scene changes from run to run.
  - Traced, they are graphics-side: canvas flushes waiting on the GPU, and shader compilation on ANGLE worker threads in a fresh browser profile. The page's main thread is idle during them.
  - They did not appear in a visible window. They still need checking on real phones.
- **No physical device was tested.** The phone numbers are emulated, and real phone GPUs are weaker than this laptop's.
- **Firefox was not tested** (not installed here). If its worker failed, the page would use the old main-thread path.
- **Busy at rest on the slowest phone profile** is still high, at 94% with the CPU slowed 6×. That's mostly the snow and evening falling. The existing safeguard already thins the snow and turns off smoke, breath and breathing lights when frames are slow.
- **Picture memory** peaks at about 225 MB on wide screens and 130 MB on phones, near the busiest act (5.4b). It is released behind the reader. (After the preloading change in §7a: about 265 MB and 160 MB.)

## 7a. Preloading ahead of the reader (follow-up)

**The complaint:** the next part wasn't ready when the reader scrolled to it, so the story felt laggy.

**A correction to earlier numbers.** Earlier network tests throttled the connection through Chrome DevTools, which turned out not to slow the worker's downloads at all. They were therefore no test of the network. These runs slow every picture request through a shared simulated pipe instead.

**What changed**

- [painter.ts](../../src/animation/painter.ts):
  - It now looks 9 screens ahead (5.5 before), and further, up to 14, when the reader scrolls fast.
  - Pictures within about 1.4–3 screens of the reader are unpacked ready to paint, up to a memory budget of 280 MB on wide screens and 150 MB on phones, nearest first.
  - Pictures further ahead are only downloaded.
- Downloads stay at 4 at once. A trial with 6 split the bandwidth, so the picture needed next arrived later, and desktop got worse (17.7% of frames on a stand-in).

**Results.** Headless Chromium with the real GPU, the same scripted full read. "Stand-in" means a frame shown while the right picture wasn't ready yet. These are single runs, so expect some noise.

| Run                                | Before: stand-in frames | Before: pauses waiting | After: stand-in frames | After: pauses waiting | After: scrolling fps | After: peak picture memory |
| ---------------------------------- | ----------------------- | ---------------------- | ---------------------- | --------------------- | -------------------- | -------------------------- |
| 4G (150 ms, 10 Mbps), desktop 1440 | 6.5%                    | 0/34                   | **0.3%**               | 0/34                  | 57.5 (was 55.6)      | 263 MB (was 223)           |
| 4G, phone 390 @3, CPU 4× slower    | 14.4%                   | 3/67                   | **0.4%**               | 0/67                  | 56.8 (was 42.6)      | 159 MB (was 116)           |
| Slow (250 ms, 4 Mbps), phone       | 2.8%                    | 0/67                   | **0.7%**               | 0/67                  | 55.6                 | 164 MB                     |
| Slow, desktop 1440                 | 53.7%                   | 17/34                  | 41.4%                  | 15/34                 | 56.8                 | 224 MB                     |

- **The story starts as quickly as before:** the first picture is ready at 1.6 s on desktop and 3.1 s on the phone, on 4G.
- **Wide screens on a slow connection still can't keep up.** The wide pictures total about 40 MB, which takes over 80 s to download at 4 Mbps, against a 97 s read. Only smaller wide files would fix that, and they weren't changed here.
- **Nothing here was run on a real phone.** The extra ~45 MB of phone memory needs checking on an older iPhone (§9).

### Loading at the title

- **What it does.** While the reader is still on the title, the first 16 screens of the story download in the background (download only; nothing is unpacked early, so memory doesn't grow).
- **What the reader sees.** The line under "Scroll to come into town" fills as the first 6 screens arrive, over a faint track. When those 6 screens are in, the line goes back to its usual drawing pulse. Scrolling is never blocked, and no words changed.
- **Measured on the simulated connections:**

| Connection | Screen       | Line full after | Downloaded for those 6 screens |
| ---------- | ------------ | --------------- | ------------------------------ |
| 4G         | desktop 1440 | 5.6 s           | 4.0 MB                         |
| 4G         | phone 390    | 4.5 s           | 2.1 MB                         |
| Slow       | desktop 1440 | 9.6 s           | 4.0 MB                         |
| Slow       | phone 390    | 7.7 s           | 2.1 MB                         |

- **Downloading all 16 screens** takes 13–15 s on 4G (10.8 MB wide, 6.3 MB phone). That's why the line tracks only the first 6.
- **No change to the full read on 4G:** 0.4% of frames on a stand-in on desktop and 0.3% on the phone, with no pause waiting.

### Boxes inside the picture during a walk (fixed)

- **What the owner saw.** Partway through a walk (for example 5.6a → 6.1a), the picture showed as boxes inside boxes, with streaks.
- **Cause.** This was already in the original code. When a walk's drawing hadn't arrived yet, the painter borrowed one up to 12 drawings away and moved it to where the camera was. A far drawing ends up much smaller than the screen, and because the canvas isn't cleared between frames, its edges smear as it moves.
- **Fix.** A drawing may now stand in only if it is at most 3 drawings away and still fills the screen. Otherwise the two places fade into each other at full size until the drawing arrives.
- **Checked.** Most walk drawings were blocked on purpose (only every 6th allowed), then 118 points along every walk were screenshotted.
  - Live site: the boxes and streaks appear at 14.25–14.75, 23.25–24.75 and 42.25–43.00, and the screen goes solid green at 44.50.
  - With the fix: all of these show a clean picture or a fade.
  - When every drawing has arrived, nothing changes.

## 8. Visual check

- **Method.** Both versions served side by side (the committed original on another port). Screenshots at 37 places along the story, with snow and words hidden so only the paintings are compared.
- **Desktop 1440:** 36 places identical, with no pixel differing by more than 2 levels out of 255. One place (39.9) differs in 0.07% of pixels: the hanging star, caught at another point of its swing.
- **Phone 390 @3:** 0.1–1.6% of pixels differ by more than 8 levels, almost none by more than 32. That's the 828-wide canvas resampling slightly differently. A close-up of the most-changed place (the tree at 3.4a) shows no difference by eye.
- **Every review size** (3440×1440, 2560×1440, 1920×1080, 1265×598 @1.5, 1024×700, 768×1024, 844×390, 390×844, 375×667): the canvas fills the screen, there's no horizontal overflow, and there are no console errors.

## 9. Physical-device checklist (for the owner)

Use a phone that's charged and not in battery-saver mode. Open the live site in a normal (not private) tab.

1. **Opening.** The town appears within about 2 s and evening falls: windows light one by one.
2. **Whole story.** Scroll slowly from the start to the roof-top ending. Note any moment where the picture stops while your finger moves, or a person appears late.
3. **Fast scroll.** Flick quickly through scenes 1–2, then stop. The picture should catch up within about a second.
4. **Acting.** At the bench (scene 2) and the star (scene 5), people should move smoothly when you stop scrolling.
5. **Going back.** Scroll back up to scene 2. It should appear without a blank.
6. **Turning.** Turn the phone sideways and back. The story should keep its place.
7. **Heat.** Read the whole story once more. Does the phone get hot or slow down near the end?
8. **Pause the snow.** The button should stop the snow; scrolling should still work.

Please test:

- one recent iPhone, in Safari;
- one mid-range Android phone, in Chrome;
- an older or cheaper phone, if you have one.

For each, write down the phone model and any step that felt wrong.

## 10. Regression checks

`npm run check` after all changes:

- formatting, lint, typecheck: pass;
- unit tests: 36 of 36;
- production build: passes;
- browser tests: 81 of 90 in the first run.

The computer slept during that run: it recorded 10 hours, and the nine failures were all WebKit tests caught across the sleep. Run again, those nine passed, so the result is 90 of 90.

The browser tests cover:

- the journey going on and going back on desktop and phone;
- reduced motion;
- no JavaScript;
- accessibility;
- the rest of the site.

No test was changed for this work.
