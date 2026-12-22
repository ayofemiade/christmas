# Skills audit

Checked on 19 December 2026, on the machine this project was set up on. Skills are instruction packs for the Claude Code assistant. They are installed for the user, not stored in this repository, so another machine may not have them.

How to read the status:

- **Ready:** installed and usable now.
- **Guidance only:** installed, but it writes instructions for an outside service that still needs an account, payment or key.
- **Connected, untested:** the tools loaded, but none was run in this phase.

How closely each was read: skills marked ● had their main instructions read in full. Those marked ○ were read only in part (at least the introduction), so read them fully before relying on them.

## The short version

| Need                               | Use first                                 | Gap                                                      |
| ---------------------------------- | ----------------------------------------- | -------------------------------------------------------- |
| Overall process                    | `world-class-website`                     | None                                                     |
| Story                              | `storytelling-and-narrative`              | Built for social posts; borrow the structure only        |
| Hand-drawn characters and line art | `line-art-animation`                      | Works outside React; adapts with one wrapper per scene   |
| GSAP                               | `gsap-scrolltrigger`                      | Partly out of date; official GreenSock skills are better |
| Painted or generated illustration  | Figma and Canva connections               | Uses paid credits; character consistency is unproven     |
| Sound effects                      | `sound-effects` library                   | Few winter or ambience sounds                            |
| Music                              | `ai-music-and-sound` for licensing advice | No music generator is connected                          |
| Interactive web audio              | None                                      | No trusted skill found; use browser documentation        |
| WebGL                              | None needed                               | Deliberately not filled                                  |
| Browser checks                     | Playwright                                | Real phones still needed                                 |

## Process, design and story

| Skill                          | What it does                                                                                                                                                                                                                          | Use here                                                                          | Status and limits                                                                                  |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| `world-class-website` ●        | Full studio process: research, three concepts, approval stops, section-by-section build, browser checks. Includes screenshot, scroll-jank and phone-memory scripts, and a "film-first" workflow for one continuous illustrated scene. | The main process from Phase 3. The film-first workflow fits this project closely. | Ready. Its scripts need `playwright-core`, which Playwright already brings in.                     |
| `frontend-design` ●            | Pushes for a committed, distinctive visual direction.                                                                                                                                                                                 | Phase 3 and interface work                                                        | Ready. General guidance, nothing about illustration.                                               |
| `storytelling-and-narrative` ● | Story structure: setup, turning point, payoff, concrete detail, one main emotion.                                                                                                                                                     | Phase 1, as a checklist                                                           | Ready. Written for brand content. Its "customer as hero" framing and statistics should be ignored. |
| `modern-web-design` ○          | Scroll storytelling, accessibility and performance patterns.                                                                                                                                                                          | Background reference                                                              | Ready. Dated 2024–2025. Skip its trend sections.                                                   |
| `ui-ux-pro-max` ○              | Searchable interface rules: contrast, focus, touch targets, breakpoints.                                                                                                                                                              | Message form and controls                                                         | Ready. Its style suggestions tend to be generic.                                                   |

There is no separate responsive-design skill. The review sizes in `world-class-website` and the rules in `accessibility` cover it.

## Animation and illustration

| Skill                                                      | What it does                                                                                                        | Use here                                                              | Status and limits                                                                                                                                                                                                     |
| ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `line-art-animation` ●                                     | Ink-line people, animals and scenes in live SVG: believable walking, wind, lit windows, day and night. MIT licence. | Best match for characters, SVG line art and environments (Phases 3–6) | Ready. Draws in one particular thin-pen style, so it only fits if that direction is chosen. Reduced-motion stills must be added by us. On Windows, video capture needs the `CHROME` variable set to the browser path. |
| `gsap-scrolltrigger` ●                                     | Timelines, scrubbing, pinning, React cleanup, common mistakes.                                                      | Phases 5–6                                                            | Ready. Its notes wrongly say SplitText, ScrambleText and CustomEase need paid membership; they are free. It also uses the old `ScrollTrigger.matchMedia`; use `gsap.matchMedia`.                                      |
| `animation-designer` ○, `motion-framer` ○                  | Interface animation with Motion for React.                                                                          | Principles only                                                       | Ready, but we do not use that library.                                                                                                                                                                                |
| `motion-effects` ●, `title-sequence-3d` ●, `hyperframes` ○ | Make videos from web code. `title-sequence-3d` uses Three.js.                                                       | A trailer or social clips, not the website                            | Ready. `hyperframes` and `media-use` ask to send a usage signal to their maker when started.                                                                                                                          |

### Making artwork

| Tool                                    | What it does                                                        | Use here                                   | Status and limits                                                                                                                                               |
| --------------------------------------- | ------------------------------------------------------------------- | ------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Figma connection                        | Generates images and editable vector illustrations; stores designs. | Style exploration, layered artwork         | Signed in, on a **student plan** with a full seat. Generation uses Figma AI credits and was not tested. Check that the student plan's terms allow this project. |
| Canva connection                        | Generates and edits images, removes backgrounds, separates layers.  | Exploration; layer separation for parallax | Connected, untested.                                                                                                                                            |
| `image-prompt` ●                        | Chooses the right image tool and writes the brief.                  | Phases 3–4                                 | Ready. Written for social media.                                                                                                                                |
| `nano-banana` ●, `flux` ○, `ideogram` ○ | Prompt advice for specific image models.                            | Keeping a character consistent             | Guidance only. No image service keys were found on this machine.                                                                                                |
| `ai-image-editing` ○                    | Clean-up, cut-outs, enlarging.                                      | Asset preparation                          | Guidance only.                                                                                                                                                  |
| `ai-video` ○                            | Chooses an AI video tool.                                           | Probably only a trailer                    | Guidance only. Video cannot respond to visitors.                                                                                                                |

**Main risk:** no tool here is proven to produce one character consistently across many poses, in separate movable parts. Test this early in Phase 3, or plan for an illustrator.

## Sound

| Skill                  | What it does                                                       | Use here                          | Status and limits                                                                                                                                  |
| ---------------------- | ------------------------------------------------------------------ | --------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `sound-effects` ●      | About 110 bundled files, plus a process for adding sound to video. | Interface sounds; where to search | Library ready. All bundled sounds are listed as CC0 (free to use). The mixing script is for video only and its Python packages were not installed. |
| `ai-music-and-sound` ● | Advice on safe music sources and licences.                         | Choosing music in Phase 4         | Guidance only. Aimed at social video, so confirm any licence covers a website.                                                                     |
| `suno` ●               | Writing briefs for Suno's music generator.                         | Optional                          | Guidance only. Needs a paid plan from the first track. It reports unresolved lawsuits and no legal protection for users.                           |
| `media-use` ○          | Finds music, effects and images through HeyGen.                    | Optional source                   | Needs a HeyGen sign-in for most sources. Built for video projects. Not tested.                                                                     |

The assistant cannot hear. A person must approve every sound.

## Quality

| Skill or tool                        | What it does                                                             | Use here            | Status and limits                                                                        |
| ------------------------------------ | ------------------------------------------------------------------------ | ------------------- | ---------------------------------------------------------------------------------------- |
| `accessibility` ○                    | WCAG 2.2 rules and an audit process.                                     | Every phase from 3  | Ready                                                                                    |
| `performance` ○, `core-web-vitals` ○ | Loading and responsiveness, measured before and after.                   | Phases 5–10         | Ready. Prefers live browser traces and real-user data, which do not exist before launch. |
| `vercel-react-best-practices` ○      | 70 React and Next.js rules.                                              | All code            | Ready                                                                                    |
| Playwright connection                | Opens pages, clicks, takes screenshots.                                  | Looking at the work | Ready. Used in this phase.                                                               |
| Playwright in this project           | Automated tests in Chromium and WebKit, including screenshot comparison. | Regression tests    | See [PROJECT_SETUP.md](PROJECT_SETUP.md#verified)                                        |
| FFmpeg                               | Converts audio and video.                                                | Asset preparation   | Ready                                                                                    |

## Services

| Connection | Use here                      | Status                                                                        |
| ---------- | ----------------------------- | ----------------------------------------------------------------------------- |
| Supabase   | Messages and wall, Phases 7–8 | Connected, untested. Not used, as this phase forbids connecting to a project. |
| Vercel     | Hosting                       | Connected, untested. No project created.                                      |
| Framer     | Not needed                    | Connected, untested                                                           |

## Missing skills worth adding

None was installed: they change the assistant's setup for every project, so that is the owner's decision. Each comes from the maker of the tool itself and is openly licensed. Part of each GreenSock and Supabase skill listed here was read at source; the Playwright one was not.

| Skill pack                 | Why                                                                                                              | When           | Command                                   |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------- | -------------- | ----------------------------------------- |
| `greensock/gsap-skills`    | **Recommended.** Official, and correct about free plugins. Covers timelines, SVG plugins, React and performance. | Before Phase 5 | `npx skills add greensock/gsap-skills`    |
| `supabase/agent-skills`    | **Recommended.** Official security rules, including row-level security.                                          | Before Phase 7 | `npx skills add supabase/agent-skills`    |
| `microsoft/playwright-cli` | Optional. We already have a working Playwright connection.                                                       | If needed      | `npx skills add microsoft/playwright-cli` |

The GreenSock pack includes a `gsap-scrolltrigger` skill, the same name as the one installed. Replace the old one rather than keeping both.

**Not recommended:** the Web Audio skills found have few users and unknown authors, and the WebGL ones solve a problem we do not have. Several popular SVG animation skills exist from third parties, but none was reviewed and `line-art-animation` already covers the need.
