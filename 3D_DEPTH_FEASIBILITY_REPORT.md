# 3D depth: feasibility report

Can **The Light We Leave On** feel more like a small living world you look into, without losing what works now?

**Status:** 20 December 2026. Investigation only. Nothing in the project was changed, nothing was installed and nothing was prototyped. Every cost and size below is an **estimate**, not a measurement, unless it says "measured".

---

## 1. Executive assessment

**Yes, and better than in most projects, for one reason: the town is not a set of illustrations. It is a 3D model that we paint ourselves.** Every picture on the site comes from our own offline painter (`assets/environments/rig/`), which knows the exact distance of every pixel from the camera. Most "2.5D" websites have to guess depth from a flat picture, and you can see the guessing: rubbery edges, smeared outlines. We don't have to guess. We can paint the town **in separate depth layers, with the parts hidden behind people and the tree painted in properly**. Ink lines would never be stretched.

The scroll journey is already real 3D: the travels are true perspective, with near things passing faster than far ones. What is missing is depth **while the visitor is standing still**. That is where the stations are, where the people act and where the words are read. A good enhancement adds depth at the stations and leaves the travels as they are.

**My recommendation is a fourth option, "Depth from our own painter"** (section 7). It keeps the current page, canvas and scroll system. It paints each station as two or three layers and adds:

1. **A very small "look around" when a mouse moves**, only at rest and only where the story allows it.
2. **Snow that falls between the layers**: behind Arthur, in front of the bakery, between Elian and the tree. Phones get this too, with no mouse needed.
3. **A slow push at each station where near things grow a little faster than far ones**, instead of the whole picture zooming as one flat sheet.

It needs **no new library and no live 3D**. It is a day or two of work for a first, safe stage, plus several hours of repainting on this computer.

**What I advise against for this Christmas:**

- **Running the 3D town live in the browser.** It is possible in principle, because the painter is WebGL. In practice it would mean days of work, a heavy load on phones, and characters that are flat cards as soon as the camera turns. It also breaks the earlier directive: no live 3D.
- **Depth maps that bend a single flat picture.** This is the familiar "3D photo" look, and it would smear the ink outlines that make the style.

**The deadline matters.** Launch is 23 December. Only the first stage of the recommendation (section 10) is small enough to do safely before then. Everything else belongs after launch. Leaving the site as it is remains a good choice.

---

## 2. Audit of the existing architecture

### How a picture is made (offline, on this computer)

| Part                      | File                                                             | What it does                                                                                                                                                                                                                               |
| ------------------------- | ---------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| The town                  | `assets/environments/rig/town.mjs`, `parts.mjs`, `mesh.mjs`      | A measured model in metres: houses, the bakery, the tree, lamps, the bus, snow. The tree stands at 0,0                                                                                                                                     |
| The painter               | `assets/environments/rig/render.mjs`                             | WebGL2, run in a hidden browser. Paints in several passes: geometry with a depth test, real cast shadows from every lamp and from the moon, light spilling from windows, then a pass that adds the ink, the hatching and the paper texture |
| People                    | `assets/characters/rig/` and `assets/storyboard/rig/staging.mjs` | Each character is drawn as line art for the exact angle of the camera, then stood in the 3D town as an upright **card**. On a travel, a person is redrawn whenever the camera has turned round them by a few degrees                       |
| Stations                  | `assets/motion/rig/build.mjs`, `export.py`                       | The approved pictures, 1920×1080 wide and 828×1800 phone, **flattened** into one image each                                                                                                                                                |
| Acting                    | the same                                                         | Only the part of the picture that changes is stored, as sheets of rectangular crops. **The crops include the background behind the person**                                                                                                |
| Travels                   | `assets/journey/rig/`                                            | 706 drawings per shape along the camera's path, 1280×720 and 552×1200, flattened, with the camera of each drawing saved                                                                                                                    |
| Layers that already exist | stations export                                                  | Only a few: the five window groups that light up at dusk, the dark town, and the star, which is a separate image the site hangs and swings                                                                                                 |

### How it is shown (live, on the visitor's device)

| Part        | File                        | What it does                                                                                                                                                                                            |
| ----------- | --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| The picture | `src/animation/painter.ts`  | One 2D canvas. A playhead follows the scroll position, and everything is drawn from it. The camera of every travel drawing is known, so the nearest drawing is moved and scaled to fit between drawings |
| The air     | `src/animation/weather.ts`  | A second canvas laid over the picture: snow with near and far flakes, smoke rising from chimneys the painter knows are in view, and Samuel's breath. The snow already slides when the camera moves      |
| Loading     | `src/animation/pictures.ts` | Fetches about 5.5 screens ahead and unpacks only what is near                                                                                                                                           |
| The page    | `src/ui/journey.tsx`        | React lays the page out once and does not re-render while you scroll. Words are real HTML                                                                                                               |

### What this means for depth

- **The pictures shown are flat**, but **every picture can be painted again with layers, depth and hidden parts**, because the model and the painter are ours. This is the decisive fact.
- **People are flat cards inside the 3D town.** Each card has one exact distance from the camera, so a person is naturally one clean layer. The painter can also paint the town without them, giving the part of the town hidden behind them.
- **The live loop already runs every frame without React**, so following a mouse costs nothing extra in React. A pointer position is one more number read by the same loop.
- **Nothing has to be rebuilt.** Every option below adds to the painter and the export; the scroll system, timing, words and acting logic stay.

---

## 3. Current limitations

1. **At rest, the picture is a single sheet.** The slow push at each station (up to 3%) enlarges near and far by the same amount. The eye reads that as zooming into a photograph, not as moving closer.
2. **The snow is in front of everything.** A flake never passes behind Arthur or behind the tree, so it reads as a layer of glass.
3. **The acting crops are opaque rectangles with their background baked in.** If layers move against each other while someone acts, the edge of a crop would show. Any layered option must either pause depth while people act, or repaint the acting with transparent backgrounds.
4. **The paper texture and hatching are baked into each picture.** If layers move separately, the grain moves with them. A sharp eye would see the paper slide, and the picture would stop reading as one page. This is the main artistic risk of any layered approach (section 9).
5. **Phones have no mouse.** Anything that depends on a pointer gives phone visitors nothing.
6. **The camera must stay still while the star is given and hung.** That is an approved rule from the last directive. Any "look around" has to be switched off there.

---

## 4. Approaches investigated

Each approach is judged against our actual project.

### A. CSS 3D transforms and perspective

- **What it would look like:** the whole canvas tilting slightly, like a card in a frame.
- **Verdict:** **reject** for the picture. Tilting a flat painting looks like a tilting flat painting, which is the opposite of depth. CSS 3D is useful for one thing only: moving whole layers cheaply if we ever moved to stacked HTML layers. Our single canvas already does that more cheaply.

### B. Layered 2.5D parallax, painted by our own painter

- **What it would look like:** two or three planes per station, for example sky and far houses, then the middle (bakery, tree), then the people and the nearest things. Each moves a slightly different amount.
- **How:** paint each station several times with a "slab" of distance switched on, or paint everything and cut by depth. Paint the back layers **with the nearer things removed**, so the space behind a person is real town, not a smear.
- **Verdict:** **recommended.** No guessing and no smeared ink. It works in the existing 2D canvas, which is just two or three draws instead of one, cheap with a graphics card.

### C. Depth maps with displacement (one picture, bent by a depth image)

- **What it would look like:** the "Facebook 3D photo" effect.
- **Verdict:** **reject as the main technique.** Where a near edge meets a far background, the picture stretches. Our pictures are made of ink outlines, and stretched outlines are the first thing anyone would notice. Depth maps remain useful as **information**, not for bending pictures: they can tell snow where to hide, or line up two travel drawings more precisely.

### D. GSAP for pointer and scroll

- **Verdict:** **not needed.** GSAP was removed on 20 December because one loop does everything. A pointer that eases toward its target is a few lines in the loop we already have. Adding GSAP back would mean two systems moving the same picture, which the project's own rules forbid.

### E. WebGL / Three.js: live 3D

| Variant                                                                                                 | What it gives                                                                  | What it costs                                                                                                                                                                                                                                                                                                                                | Verdict                       |
| ------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------- |
| **Full live town**, running our own painter in the browser                                              | Free camera, real light, any angle                                             | Our painter casts shadows from every lamp and uses a very large moon shadow map. That is heavy for phones. The characters are line art drawn per angle by a separate engine, so live they would be flat cards that visibly turn as the camera moves. The watercolour finish would need tuning to look the same. Breaks the "no live 3D" rule | **Reject**                    |
| **WebGL only to combine pictures** (a small shader, no Three.js), using painted layers and depth images | Snow hidden correctly behind every object to the pixel, glow, smoother travels | A second way of drawing beside the current canvas. Needs a fallback for devices where WebGL fails. Its file is about the size of today's painter                                                                                                                                                                                             | **Possible later** (Option 3) |
| **Three.js**                                                                                            | A ready 3D engine                                                              | About 150 KB or more of code for things we would barely use. Our painter is not Three.js, so nothing carries over                                                                                                                                                                                                                            | **Reject**                    |

### F. Light and atmosphere

- **The tree's lights breathing:** paint the tree with bulbs off and on, and fade between them slowly, well below three changes a second. The same method already makes the windows come on at dusk.
- **Window light:** a very faint, slow warmth in two or three windows. It must stay gold, because gold is reserved for light.
- **Verdict:** **worth doing, in small amounts.** It is cheap, it reuses the dusk-layer method, and it adds life without any camera movement.

### G. Phone input without a mouse

| Idea                    | Problem                                                                                                                                                 | Verdict                                        |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------- |
| Tilting the phone       | iPhones ask for permission through a pop-up before giving tilt, which interrupts the story. Android gives it freely, so behaviour would differ by phone | **Not now.** Perhaps as an opt-in after launch |
| Dragging to look        | Fights with scrolling, which is the whole journey                                                                                                       | **Reject**                                     |
| Drift on its own        | Feels like a camera that won't stay still. You have rejected "artificial" camera motion                                                                 | **Reject**                                     |
| Depth without any input | Snow between the layers and a layered push at rest. Works the same on every phone                                                                       | **Recommended**                                |

---

## 5. Three directions, plus the one I recommend

### Option 1: Subtle dimensional enhancement

**What changes:** at about eight hero stations, the picture is painted as **two layers**: everything far, and the people plus the nearest objects. A mouse moves them up to about 0.4% of the screen width (around 8 px on a 1920 screen), eased over about 0.6 s. The snow is split into **far** flakes, drawn between the two layers, and **near** flakes on top.

| Question              | Answer                                                                                                                                                         |
| --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Visible result        | At rest, a quiet sense that the people stand **in** the square, not on it. Snow passes behind them                                                             |
| Fits the architecture | Fully. The painter draws two images instead of one at those stations. The snow canvas splits in two                                                            |
| Affects               | The station export, a new kind of picture for about 8 stations, `painter.ts`, `weather.ts`. Nothing in scroll, timing, words or acting                         |
| Assets                | **Repainted from the existing model, not hand-separated.** Nothing new is drawn                                                                                |
| Difficulty            | Low to medium. About a day and a half                                                                                                                          |
| Performance           | One more full draw at rest. Estimated +0.5 to 1 MB of pictures for the wide set                                                                                |
| What can go wrong     | The paper grain moving with the front layer. A visible edge round the people when the acting crops play. **Mitigation:** depth eases to zero while anyone acts |
| Genuinely better?     | **Yes, modestly.** Most visitors would feel it rather than notice it                                                                                           |

### Option 2: Advanced 2.5D

**What changes:** everything in Option 1, but at **every station**, with **three layers** (sky and far town; middle; people and near), and with more:

- the slow push at each station becomes **layered**, so near things grow faster than far ones;
- the acting is **repainted with transparent backgrounds**, so depth can stay on while people act;
- the tree's lights breathe;
- each shot has its own depth setting (section 6);
- the paper grain becomes one fixed sheet over everything (section 9).

| Question              | Answer                                                                                                                                                                                                                             |
| --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Visible result        | Every place you stop feels like a small stage set seen through a window. The push at each place reads as **walking closer**                                                                                                        |
| Fits the architecture | Yes, without a rebuild. Painter and export grow; the journey data gains a few numbers per station                                                                                                                                  |
| Affects               | All station pictures, all 16 acting runs, the blinks, the star's position in its layer, `painter.ts`, `weather.ts`, `journey.ts` (depth per shot)                                                                                  |
| Assets                | All repainted from the model. Hours of painting on this computer: the station and acting paint earlier took well over an hour, and three layers multiply it                                                                        |
| Difficulty            | Medium to high. About four to six days, including checking every station and run by eye                                                                                                                                            |
| Performance           | Three draws at rest. Pictures for the stations estimated at +60 to 100%: wide stations about 10 MB today (measured), so up to 20 MB, still fetched as the visitor goes. More memory on phones, so it needs re-measuring at 390×844 |
| What can go wrong     | Too much movement turns a storybook into a toy theatre. Changing to a single paper sheet subtly changes the approved look and needs your eye. More files mean more that can fail to load. The fallback must stay the flat picture  |
| Genuinely better?     | **Yes, clearly**, if it is kept quiet. It is the biggest visual gain available without live 3D                                                                                                                                     |

### Option 3: Hybrid 2.5D / 3D

**What changes:** a small WebGL combining step replaces the 2D canvas for the picture only. It receives the painted layers **plus a depth image** for each station and travel drawing, and uses them to:

- hide each snowflake behind exactly what is in front of it, to the pixel;
- line up two travel drawings by depth instead of as flat sheets, so travels are smoother and could use fewer drawings;
- add soft glow round the lamps and the tree that grows with distance.

**Optionally**, the paper star becomes real geometry: a folded paper shape lit by the tree, which could turn on its wool and show its back.

| Question              | Answer                                                                                                                                                                       |
| --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Visible result        | Best snow and light; travels even smoother; a star that really turns                                                                                                         |
| Fits the architecture | **Partly a rebuild.** The picture-drawing half of `painter.ts` would be rewritten for WebGL, and a 2D fallback must remain for devices without it                            |
| Affects               | `painter.ts` at its core, every export, every travel (706 depth images per shape), the star's approved design                                                                |
| Assets                | New depth images for everything. The 3D star would be **new artwork**: the star was approved as a design of its own, and a 3D one must be approved again                     |
| Difficulty            | High. Two weeks or more                                                                                                                                                      |
| Performance           | Light work for any graphics card. Without one (measured on 20 December: 70 to 150 ms a frame without a graphics card) it must not be used. About 6 to 10 MB more to download |
| What can go wrong     | Two ways of drawing that must look identical. WebGL failing on some phones. Losing the hand-drawn feeling of the star                                                        |
| Genuinely better?     | Only a little over Option 2 for most visitors. **Not worth it this year**                                                                                                    |

### Option 4 (recommended): Depth from our own painter, in two stages

This is Option 2 split so that the safest, most valuable part can ship first, with one idea from Option 3 (precise snow) kept for later.

- **Stage A, before launch if you want it:**
  - layered snow at **every** station, phones included;
  - two layers plus the mouse "look around" at about eight hero stations;
  - depth eases to zero while anyone acts, and **always** during the star sequence.
- **Stage B, after launch:**
  - three layers everywhere;
  - acting repainted with transparent backgrounds;
  - the layered push;
  - tree lights breathing;
  - the single fixed paper sheet.

Why this one: Stage A gives most of the feeling for the smallest risk. Each stage can be judged in the browser before the next. And nothing in it can make the current experience worse: if a layer is missing, the flat approved picture is shown, as today.

---

## 6. The six scenes

"Look" means the mouse response at rest. Amounts are the maximum shift of the nearest layer.

### The opening: the town from above (1.1)

- **Today:** the town in one picture; windows come on house by house; snow falls in front of all of it.
- **With Option 4:**
  - Three bands of depth that are natural from above: the near roofs and chimneys at the bottom of the picture, the square and the tree, the far houses and hills.
  - Moving the mouse lets the near roofs slide over the square by a few pixels, like leaning at a window.
  - The far snow falls **into** the square, behind the near roofs. Only the near flakes pass in front.
  - Smoke from the near chimneys rises in front of the square, as it should.
- **Look:** up to 0.4%. This is the one place where looking around is the point.
- **Phone:** snow between the layers; nothing follows a finger.
- **Watch for:** the title must stay perfectly still on the glass while the town moves under it.

### The bakery (2.1 to 2.4)

- **Today:** Elian at the window; Clara at her door; the pastry; Mia watching.
- **With Option 4:**
  - Mia in the foreground of 2.2 is the strongest depth cue in the story. She is near, the doorway is middle, the warm shop is deep.
  - The mouse slides Mia slightly over the doorway, and the shop interior shifts least, as if you were looking past her shoulder.
  - Snow falls between Mia and Clara, not over Mia's face.
  - In Stage A the look fades out while the pastry is offered and taken, because those crops are opaque. In Stage B it can stay.
- **Look:** 0.3%.
- **Watch for:** the window glass. The shop interior must move with the bakery wall, not on its own, or the glass reads as a screen.

### Arthur and Mia at the tree (3.1 to 3.4)

- **Today:** Arthur straightens an ornament; Mia asks her question; then Arthur's face, close; then the two of them small beside the tree.
- **With Option 4:**
  - 3.2: Arthur near, Mia middle, the branch and clock house behind. A small look gives the square real air.
  - **3.3, Arthur's close-up: no look at all.** It is the emotional centre of the story. Anything moving while his hand goes to his scarf would compete with him.
  - 3.4: the two small figures and the great tree. Snow falling **between** them and the tree makes the tree feel tall.
- **Look:** 3.2 at 0.25%, 3.3 at 0, 3.4 at 0.3%.

### The memory with June (4.1 to 4.3)

- **Today:** colour drains into brown ink on paper; young Arthur and June arrive; June reaches to the bare branch.
- **With Option 4:**
  - The memory should feel **flatter** than the present, a drawing remembered, so **no look and no layering here.**
  - The contrast itself is the effect: the present has depth, the past lies on the page.
  - The wash already starts at the branch; it should stay as it is.
- **Look:** 0. Snow at most very faint, in one layer.
- **Why:** this deliberately restrains the technology for the story. It also avoids the riskiest case, layered paper grain on a picture that is all paper.

### Elian hangs the star (5.4 to 5.6)

- **Today:** Arthur steadies the branch; Elian lifts the star, passes the wool over and lets go; it swings and stops. The camera does not move, as you required.
- **With Option 4:**
  - **No look at any point from 5.2 to 5.6.** "The camera does not move during gift and hanging" is your rule, and a mouse look is a camera move.
  - Depth here comes only from **snow between the layers**: flakes drifting between Elian's hands and the branch, and behind the star.
  - At 5.6, when they have stepped back, the layered snow lets the star hang in space instead of on the picture.
- **Look:** 0.
- **Watch for:** the star is drawn live and swings. It must sit in the middle layer, so near snow passes in front of it and far snow behind.

### The final pull-back (6.4 to 6.5)

- **Today:** back from the three of them to the square, then up over the roofs; windows become points of light; the star stays visible; the last words appear in the sky.
- **With Option 4:**
  - The pull-back itself is a travel and is already true 3D. It stays exactly as it is.
  - At the last rest (6.5), three bands again (near roofs, square with the star, far hills), and the look returns, a final breath of space.
  - Snow at three depths shows how high we are, with the near flakes large and quick and the far ones fine over the square.
  - Stage B: the tree lights and a few windows breathe, very slowly. The last picture is the one place where the town may feel most alive, because nothing else is happening.
- **Look:** 0.4%.
- **Watch for:** the words and the two links must not move.

---

## 7. Recommended approach and why

**Option 4, Stage A first.**

1. **It uses our real advantage.** We own the 3D town, so depth comes from the model, not from guessing. Nothing is redrawn by hand, and no artwork is replaced.
2. **It adds depth where it is missing (the rests) and leaves the travels**, which already have real perspective.
3. **It treats phones as equals.** The snow between the layers is the effect everyone gets. The mouse look is a small extra for people with a mouse.
4. **It holds back on purpose:** none in Arthur's close-up, none in the memory, none during the star. The story decides where depth is allowed.
5. **It can't break what works.** If a layer is missing or a device is slow, the flat approved picture is shown, as today.
6. **It fits the timetable:** Stage A is about a day and a half; Stage B can wait until after Christmas.

---

## 8. Performance and accessibility

| Concern                     | Plan                                                                                                                                                                                                    |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| React renders               | None added. The pointer position is stored by a passive listener and read by the existing loop, as the scroll position is                                                                               |
| Scroll smoothness           | The look is **off while scrolling** and eases back only at rest, so travels cost exactly what they cost today. Measured on 20 December with a graphics card: 60 frames a second through the whole story |
| Cost at rest                | Stage A adds one more full draw at the hero stations, small with a graphics card. **Without one** (measured: 70 to 150 ms a frame today), the existing slow-device check should turn the look off first |
| Downloads                   | Stage A estimate: +0.5 to 1 MB wide, less for phones, fetched as today. Stage B: up to double the station pictures. The first screen should stay under its current 3.3 MB (measured)                    |
| Memory on phones            | More layers means more unpacked images. Measure at 390×844 at 3×, as before                                                                                                                             |
| Reduced motion              | **No look and no layered push**; one quiet snow layer, as today. The approved still pictures are unchanged                                                                                              |
| Touch                       | The look exists only where `(hover: hover) and (pointer: fine)`, that is, a real mouse or trackpad. Touch gets the layered snow                                                                         |
| Keyboard and screen readers | Unaffected: words remain HTML in reading order; nothing new needs focus                                                                                                                                 |
| Control                     | "Pause the snow" should become "Pause the movement" (draft words), stopping snow, smoke, blinking and the look together                                                                                 |
| Motion sickness             | At most about 8 px on a 1920 screen, eased over more than half a second, never during scrolling, never tied to scroll speed. Far smaller than a normal parallax website                                 |

---

## 9. Complexity and risks

| Risk                                       | Likelihood          | What would happen                           | Prevention                                                                                                                                                                                                        |
| ------------------------------------------ | ------------------- | ------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Paper grain moving with a layer**        | High if ignored     | The picture stops reading as one page       | Stage A: the shift is small enough to test whether it shows at all. Stage B: paint layers **without** grain and lay one fixed paper sheet on top. This changes the approved finish slightly, so it needs your eye |
| An edge round people while they act        | Certain in Stage A  | A rectangle shifting against the background | Stage A: look eases to zero during acting. Stage B: repaint acting with transparent backgrounds                                                                                                                   |
| Ink outlines doubled or cut at layer edges | Medium              | A faint halo round Arthur's coat            | Paint the back layer **without** the near objects, and cut layers where the model says, not by colour. Check each hero station by eye at full size                                                                |
| Too much movement                          | Medium              | A toy theatre instead of a storybook        | Fixed limits per shot (section 6), off for the four most important moments, reviewed by you on your own laptop                                                                                                    |
| More files, longer painting                | Certain             | Hours of painting; more to download         | Stage A only for 8 stations; painting runs overnight; downloads checked before and after                                                                                                                          |
| Live 3D or Three.js creeping in            | Low, if decided now | Weeks of work and a different look          | Ruled out in this report                                                                                                                                                                                          |
| Launch on 23 December                      | Real                | A late change breaks something              | Stage A only, with the full check (`npm run check`) and the browser review before launch; or leave it until after Christmas                                                                                       |

**Who has to touch what:**

- **Existing assets only:** layered snow, the look, the layered push. All are repainted from the model we already have.
- **Changed artwork:** the paper finish (Stage B), and acting runs repainted with transparent backgrounds (Stage B).
- **New artwork:** a 3D star (Option 3 only), which would need approval like any new design.
- **Substantial rebuild:** only Option 3, with WebGL for the picture.

---

## 10. Proposed sequence, if approved

**Stage A (about a day and a half, plus overnight painting)**

1. **Paint test layers for two stations**, the opening (1.1b) and Clara's doorway (2.2a), in two layers, with the hidden parts painted. Show you the layers side by side before any code changes.
2. **Show a short screen recording of those two stations with the look and the snow between layers**, at three strengths, for you to choose.
3. **If approved:** paint the remaining hero stations (3.2a, 3.4a, 6.1a, 6.2a, 6.5, plus one), split the snow into far and near at every station, and add the look to the existing loop with the limits in section 6.
4. **Check** at every review size, with reduced motion, touch and keyboard. Measure frames, downloads and phone memory. Run `npm run check`.

**Stage B (after launch, about four to six days)**

5. Three layers at all stations; acting repainted with transparent backgrounds; the layered push.
6. Tree lights breathing; a few windows breathing in 6.5.
7. The single fixed paper sheet, judged by you against the approved stills.
8. A real-phone test on the devices you name.

**Not planned:** live 3D, Three.js, GSAP, tilt-to-look, depth maps that bend pictures, and the 3D star. Each can be reconsidered after Christmas if Stage B leaves something wanting.

---

## Decisions needed

1. **Which direction:** Option 4 (recommended), one of Options 1 to 3, a combination, or nothing.
2. **If Option 4:** Stage A before launch, or everything after Christmas.
3. **The four still moments:** confirm that Arthur's close-up (3.3), the memory, and the whole star sequence get **no** mouse look.
4. **The wording "Pause the movement"** in place of "Pause the snow" (draft).
