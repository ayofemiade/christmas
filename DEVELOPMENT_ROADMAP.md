# Development roadmap

Each phase ends with something approved before the next begins, because later phases are expensive to redo.

## This Christmas

**Decided 19 December 2026: it launches for Christmas 2026.** That is six days away, so the phases below are done in a smaller form and some overlap. The [blueprint](EXPERIENCE_AND_UX_BLUEPRINT.md#what-ships-this-christmas) says what is included and gives a checkpoint for each day.

Building order is messages, then story, then Wall. If time runs out, messages can launch alone, and the Wall opens only if [its conditions](EXPERIENCE_AND_UX_BLUEPRINT.md#when-the-wall-may-open) are met.

Open questions that block progress are listed in [PRODUCT_DECISIONS.md](PRODUCT_DECISIONS.md#unresolved).

## Phases

### 1. Experience and UX blueprint (written, awaiting approval)

- **Produces:** how the whole product works: journeys, screens, interactions, privacy and decisions.
- **Done when:** the owner has approved it and answered the questions due first.

### 2. Story Bible (approved, version 1.1)

- **Produces:** the complete story, characters, places, tone of voice, final on-screen words, and a scene table (what happens, what is said, what the visitor does, what is heard).
- **Needs:** the approved blueprint, including [what the Story Bible settled](EXPERIENCE_AND_UX_BLUEPRINT.md#what-the-story-bible-settled-and-what-is-pending).
- **Done when:** the story works read aloud as plain text and is approved, and an illustrator or developer could work from it without guessing. Cultural assumptions have been checked.

### 3. Visual direction (characters, town and storyboard approved)

- **Characters: approved 19 December 2026.** Six designs, with turnarounds, expressions and poses. Start at [CHARACTER_BIBLE.md](CHARACTER_BIBLE.md).
- **Town: creative direction approved 19 December 2026.** One measured town, seen in 34 pictures. Start at [WORLD_BIBLE.md](WORLD_BIBLE.md), then [ENVIRONMENT_ART_DIRECTION.md](ENVIRONMENT_ART_DIRECTION.md), [ENVIRONMENT_DESIGN_BIBLE.md](ENVIRONMENT_DESIGN_BIBLE.md), [ENVIRONMENT_SCENE_REQUIREMENTS.md](ENVIRONMENT_SCENE_REQUIREMENTS.md), [ENVIRONMENT_ASSET_INVENTORY.md](ENVIRONMENT_ASSET_INVENTORY.md) and [ENVIRONMENT_TECHNICAL_RECOMMENDATION.md](ENVIRONMENT_TECHNICAL_RECOMMENDATION.md).
- **Mia's star: design chosen 19 December 2026.** See [MIA_STAR_DESIGN.md](MIA_STAR_DESIGN.md).
- **Still to do here:** the star as a final drawing, type, and measured text contrast on the finished pictures.
- **Storyboard: approved 20 December 2026** ([C32](PRODUCT_DECISIONS.md#confirmed)). Six scenes in 26 shots, wide and phone. Start at [STORYBOARD.md](STORYBOARD.md), or open [the viewer](assets/storyboard/viewer.html). With it: [SHOT_LIST.md](SHOT_LIST.md), [CAMERA_AND_COMPOSITION_GUIDE.md](CAMERA_AND_COMPOSITION_GUIDE.md), [SCENE_CONTINUITY.md](SCENE_CONTINUITY.md), [STORYBOARD_ASSET_REQUIREMENTS.md](STORYBOARD_ASSET_REQUIREMENTS.md) and [STORYBOARD_TECHNICAL_REVIEW.md](STORYBOARD_TECHNICAL_REVIEW.md).
- **Done when:** the star, type and contrast are approved. The star is drawn, and all 44 story pictures are made, wide and phone, awaiting the owner's look: open [the review page](assets/final/viewer.html).

### 4. Illustration and asset production

- **Produces:** characters split into movable parts, backgrounds in layers, still versions for reduced motion, and recorded or licensed audio.
- **Needs:** the approved look.
- **Done when:** every scene has its assets, each with a recorded source and licence. SVG clean-up and image sizes are set up.

### 5. Motion design (approved 20 December 2026, not yet tested on phones)

- **Produces:** how things move: timing, character movement, environment, transitions, interaction and the sound plan. Start at [MOTION_REVIEW_REPORT.md](MOTION_REVIEW_REPORT.md), then [MOTION_BIBLE.md](MOTION_BIBLE.md).
- **Changed order:** the design was written before the final artwork, so that only what is needed gets drawn. The order of work is in [MOTION_PRODUCTION_ROADMAP.md](MOTION_PRODUCTION_ROADMAP.md): the whole story in still pictures first, then movement.
- **Built on 20 December 2026, approved by the owner:** the whole story in still pictures, in the website: the opening (`/`), the story (`/story`, 19 pages, 43 pictures in two framings) and the story in words (`/read`). Words and timing are in `src/content/story.ts`, the rules for Continue and Back in `src/animation/story-machine.ts`. Nothing moves yet except fades. The last Continue returns to the opening until the final environment exists. The opening sentences are drafts. Not tried on a real phone.
- **Movement added on 20 December 2026, waiting for the owner's look:** falling snow, chimney smoke, dusk turning to night window by window, the bus arriving, 15 acted runs of drawings, the swinging star, blinking, camera pushes and the final pull-back. Not yet tried on a real phone.
- **Rebuilt on 20 December 2026 as one scroll-driven journey** ([SCROLL_EXPERIENCE_ARCHITECTURE.md](SCROLL_EXPERIENCE_ARCHITECTURE.md)): the Continue player, `/story` and its 19 pages are gone. Scrolling moves a camera through the town between the approved pictures, along 25 painted travels (706 drawings in each shape), with two paper washes for the memory and a last pull-back over the roofs. Waiting for the owner's look. Not yet tried on a real phone.
- **Done when:** shots 3.3 to 4.1 run smoothly on a real mid-range Android and an older iPhone, with their reduced-motion version. The proposed answer to SVG, Canvas or WebGL is layered pictures in HTML, with Canvas for snow only.

### 6. Interactive scene development

- **Produces:** the full story in the browser, built scene by scene.
- **Needs:** the approved prototype.
- **Done when:** every scene works by touch, mouse and keyboard, within the performance budget, with sound on or off.

### 7. Personalised message sharing

- **Produces:** writing a message, a private link, the moment of opening it, expiry and deletion.
- **Needs:** the scenes it lives in, a Supabase project, and answers to the privacy questions in [TECHNICAL_DECISIONS.md](TECHNICAL_DECISIONS.md#backend-ready-for-supabase-not-connected).
- **Done when:** one person cannot reach another's message, expired messages are really deleted, and failure states are designed.

### 8. Christmas Wall backend

- **Produces:** submission, moderation, reporting, rate limits and the public display.
- **Needs:** Phase 7's foundations, and a named person responsible for moderation.
- **Done when:** nothing unreviewed can appear, abuse has been attempted in testing, and there is a switch to close the wall.

### 9. Integration

- **Produces:** one continuous experience: story, sound, messages and wall, with share previews, loading and error states.
- **Done when:** a first-time visitor can go from arrival to sending a message without help.

### 10. Testing and final refinement

- **Produces:** checks on real iPhone and Android devices, slow connections, screen readers and older browsers, plus load, security and privacy review.
- **Done when:** budgets are met on real devices and known limits are written down. At launch, change `src/app/robots.ts`, which currently blocks search engines, and recheck the GSAP and audio licences.

## What can overlap

- Sound direction can begin alongside Phase 3.
- The message backend (7) can be designed during Phase 6, because it depends little on the artwork.
- Everything else is best kept in order. Illustrating before the story is fixed is the most likely way to waste money.
