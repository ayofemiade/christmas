# Project setup

**The Light We Leave On** (working title). This is the Phase 0 foundation: tools and structure, with no story, design or pages yet.

Related: [TECHNICAL_DECISIONS.md](TECHNICAL_DECISIONS.md) for the reasons, [SKILLS_AUDIT.md](SKILLS_AUDIT.md) for the tools, [DEVELOPMENT_ROADMAP.md](DEVELOPMENT_ROADMAP.md) for what comes next.

## Requirements

- Node.js 24 (recorded in `.nvmrc`). Node 22.12 or newer 22.x also works.
- npm, which comes with Node.
- About 1 GB of free space for the test browsers.

## Getting started

```bash
npm ci
npx playwright install chromium webkit
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000. **You will see a 404 page. That is correct**, because no page has been built yet.

`npm ci` prints a notice that ESLint 9 is deprecated. This is expected and explained in the technical decisions.

## Commands

| Command                | What it does                                                       |
| ---------------------- | ------------------------------------------------------------------ |
| `npm run dev`          | Starts the site for development                                    |
| `npm run build`        | Makes the production build                                         |
| `npm run start`        | Runs the production build                                          |
| `npm run lint`         | Checks code quality; warnings count as failures                    |
| `npm run typecheck`    | Checks types                                                       |
| `npm run format`       | Formats every file                                                 |
| `npm run format:check` | Checks formatting without changing anything                        |
| `npm run test`         | Runs unit tests                                                    |
| `npm run test:watch`   | Re-runs unit tests as you edit                                     |
| `npm run test:e2e`     | Runs browser tests against the production build; run `build` first |
| `npm run check`        | Runs everything above that checks, in order. Use before committing |

## Structure

| Folder          | What belongs there                                                | Now                                  |
| --------------- | ----------------------------------------------------------------- | ------------------------------------ |
| `src/app`       | Addresses, page shells and metadata. Kept thin.                   | Root layout, global CSS, `robots.ts` |
| `src/scenes`    | One folder per story scene                                        | Empty                                |
| `src/artwork`   | SVG artwork that is animated, as code                             | Empty                                |
| `src/animation` | The journey: path, camera, picture loading, painter, weather      | Built                                |
| `src/audio`     | The sound module                                                  | Empty                                |
| `src/ui`        | Shared controls such as buttons and form fields                   | Empty                                |
| `src/content`   | All story text and data, kept apart from scenes                   | Empty                                |
| `src/config`    | Settings and environment checks                                   | `public-env.ts`                      |
| `src/server`    | Server-only code, later including Supabase                        | Empty                                |
| `public`        | Finished files served to visitors. **Everything here is public.** | Empty                                |
| `assets`        | Original artwork and audio masters, never served                  | Empty                                |
| `tests/unit`    | Logic tests                                                       | Environment checks                   |
| `tests/e2e`     | Browser tests                                                     | Foundation checks                    |

Empty folders hold a `.gitkeep` file so Git keeps them. Delete it when the first real file arrives.

`assets` is committed to Git. If masters become large (layered artwork, uncompressed audio), set up Git LFS or outside storage before adding them.

## Conventions

- Import with `@/`, which points to `src`: `@/config/public-env`.
- Scenes may use artwork, animation, audio, content and UI. Those folders never import from scenes.
- Components run on the server unless they need interaction or motion. Add `"use client"` as low down as possible.
- Story text goes in `src/content`, never directly in a scene.
- Formatting is automatic (Prettier, 100 columns, sorted Tailwind classes).
- Package versions are exact. Commit `package-lock.json` with any change.
- `AGENTS.md` is written by Next.js for coding assistants and comes back if deleted.

## Environment variables

Copy `.env.example` to `.env.local`. Real values are ignored by Git.

| Name                                   | Purpose                                                 | Needed now                                                   |
| -------------------------------------- | ------------------------------------------------------- | ------------------------------------------------------------ |
| `NEXT_PUBLIC_SITE_URL`                 | Full site address for share and canonical links         | No; defaults to the local address. **Set it in production.** |
| `NEXT_PUBLIC_SUPABASE_URL`             | Supabase project address                                | No, Phase 7                                                  |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Key safe for browsers, when security rules are in place | No, Phase 7                                                  |
| `SUPABASE_SECRET_KEY`                  | Full-access key, server only                            | No, Phase 7                                                  |

An invalid `NEXT_PUBLIC_SITE_URL` stops the build with an error. Anything beginning `NEXT_PUBLIC_` is visible to every visitor.

## Installed packages

**Used by the site**

| Package              | Version | Purpose    |
| -------------------- | ------- | ---------- |
| `next`               | 16.5.3  | Framework  |
| `react`, `react-dom` | 19.3.1  | Interface  |
| `zod`                | 4.6.7   | Validation |

GSAP was removed on 20 December 2026: the journey needs only `requestAnimationFrame`, so no animation package is installed.

**Used only in development**

| Package                                           | Version                 | Purpose              |
| ------------------------------------------------- | ----------------------- | -------------------- |
| `typescript`                                      | 6.0.3                   | Types                |
| `@types/node`, `@types/react`, `@types/react-dom` | 24.19.5, 19.3.4, 19.3.0 | Type definitions     |
| `tailwindcss`, `@tailwindcss/postcss`             | 4.3.5                   | Styling              |
| `eslint`, `eslint-config-next`                    | 9.39.5, 16.5.3          | Code quality         |
| `prettier`, `prettier-plugin-tailwindcss`         | 3.10.3, 0.8.1           | Formatting           |
| `vitest`                                          | 5.1.2                   | Unit tests           |
| `@playwright/test`                                | 1.66.1                  | Browser tests        |
| `@axe-core/playwright`                            | 4.14.1                  | Accessibility checks |

Left out on purpose until needed: Supabase, Three.js, Howler, SVGO, a smooth-scroll library, a second animation library and component-testing tools.

## Before launch

`src/app/robots.ts` tells search engines to stay away while the site is unfinished. A test confirms it. Change both at launch.

## Verified

On 19 December 2026, on Windows 11 with Node 24.16 and npm 11.13, after deleting `node_modules` and installing again from the lockfile:

| Check                      | Result                                                               |
| -------------------------- | -------------------------------------------------------------------- |
| Clean install              | Passed, no known vulnerabilities, no dependency conflicts            |
| Formatting, lint and types | Passed                                                               |
| Unit tests                 | 4 of 4 passed                                                        |
| Production build           | Passed; contains only the built-in 404 page and `robots.txt`         |
| Browser tests              | 6 of 6 passed: desktop Chromium, desktop WebKit, iPhone-sized WebKit |
| Development server         | Started; opened in a browser and returned the expected 404           |

The accessibility test checks WCAG 2.2 AA rules on an almost empty page, so it proves the tool works, not that the experience is accessible.

**Not tested:** a physical phone, Firefox, macOS or Linux, hosting, Supabase, and any image or music generation.
