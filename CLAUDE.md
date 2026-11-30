# CLAUDE.md

**Company showcase** for **[COMPANY NAME]**, a studio that builds websites, automations and AI agents. Copy is written as "we", talking to a potential client. The company name, wordmark and email are placeholders at the top of `src/data/content.ts` until the owner fills them in.
Concept: **"Follow the Data"**. One fixed 3D canvas, a camera path through 9 stations, and HTML chapter panels over it.
Also `/classic` (no WebGL) and `/work/[slug]` (case studies).
Phones and tablets get the mobile **Data Core** at the same URL: `src/proxy.ts` rewrites "/" to `/m` (user agent, or the `site-device` cookie), and `DeviceSwitch` corrects wrong guesses in the browser (`lib/device.ts`).

**Read before working:** `PRD.md` (scope, content rules) · `UIUX.md` (design system, motion, chapters) · `TODO.md` (current phase).
`AGENTS.md` is managed by `next dev`. Leave it alone. It points to the bundled docs in `node_modules/next/dist/docs/`; check them before using any Next API. This Next version has `cacheComponents` and `partialPrefetching` on, and Tailwind runs through `@tailwindcss/turbopack` (no PostCSS config). Avoid `new Date()` / request APIs in server components unless they're wrapped as the docs describe.

## Workflow rules
- Work **one phase at a time** (`TODO.md`). At the end of a phase (or sub-step), tick the boxes, list the files created or changed, the commands to run, and what to check on **desktop and mobile**. Then **stop and wait for the user's OK**.
- Ask when something is unclear or marked `[placeholder]` / `[confirm]`. Explain important decisions in 1–2 lines and skip React/Node basics.
- **Comment the scroll and camera logic clearly.** The user wants to learn from it.
- Record decisions in the `TODO.md` decision log. Keep `PRD.md` / `UIUX.md` in sync when something changes.

## Content rules (strict)
- **Never invent** facts, numbers, clients, technologies or results. If something is missing, write `[placeholder: …]`; if it needs checking, write `[confirm: …]`. Both render in mono with a dashed underline via `<Txt>`.
- Don't use "AI/ML" in the job title unless the owner confirms it. The title is a placeholder for now.
- All copy lives in `src/data/content.ts`. Components never hard-code copy.
- **Voice:** "we", outcome-led (trust, leads, less manual work, faster processes, reliable data). Short headlines, one-line supporting sentences.
- **Never invent** client counts, years in business, testimonials, awards, ratings or numbers.
- Never mention an employer. Automation solutions never name a client, company or internal system (no NDA details).
- Real client names and links only where the owner approved them (OVI IoT Solutions, LocalPilot). Other client work stays anonymous.
- **No dates** on projects or experience (Experience has no dates or timeline). No résumé anywhere on the site.
- LocalPilot: always separate **Built** from **In progress**.
- No education section.

## Commands
```bash
npm run dev     # http://localhost:3000
npm run build   # production build + type check: must pass before a phase is done
npm run lint
npm run start   # serve the production build (use it for Lighthouse)
npm run shots   # after `npm run build`: headless Chrome screenshots of every chapter (desktop + mobile) → .shots/
                # `-- --only=agents,builder` for a subset (plus "routing", "overlay", "pages"), `-- --phones=only` to skip
                # desktop, `-- --flow` for the Data Core only. Phones (390×844, 360×800, iPhone user agent) capture the
                # Data Core on "/" with Core-centred / covered / overlap checks; a routing pass checks device detection.
                # Look at the images before reporting a phase as done.
```

## Stack (verified on npm, 2026-11-23)
| Package | Version | Note |
|---|---|---|
| next | 16.4.x | App Router, Turbopack, Node >= 20.9 |
| react / react-dom | 19.3.x | **Stay below 19.4** (`@react-three/fiber@9` peer is `>=19 <19.4`) |
| typescript | 6.0.x | TS 7 has no JS compiler API; Next needs an experimental flag for it |
| tailwindcss | 4.3.x | CSS-first tokens in `globals.css` `@theme`, no config file |
| three, @react-three/fiber, @react-three/drei | 0.187 / 9.8 / 10.7 | Phase 3+ |
| @react-three/postprocessing + postprocessing | 3.2 / 6.39 | Bloom only, desktop tier |
| gsap + @gsap/react, lenis | 3.15 / 2.1, 1.3 | Phase 2. Package is `lenis`, not `@studio-freight/lenis` |
| motion | 14.x | Import from `motion/react` |
| zustand | 5.x | Scroll/progress store |
| lucide-react | 1.x | The only UI icon set. No emoji |

Before upgrading a major version, check `npm view <pkg> peerDependencies`.

## Structure
```
src/proxy.ts                device routing: "/" → /m for phones (rewrite)
src/app/                    page.tsx (desktop journey), m/ (mobile Data Core), classic/, work/[slug]/, @modal (intercepted case study), layout, not-found
src/components/core/        the mobile Data Core (CorePage, CoreEngine, timeline.ts, chapters/*); 3D in components/three/core/
src/components/sections/    one component per chapter (BootSection … ContactSection)
src/components/classic/     Classic View blocks
src/components/ui/          Header, ChapterNav, Cursor, ProjectCard, StatusBadge, CaseStudy, MetricCounter, ExperienceList, Terminal, Txt…
src/components/three/       Experience.tsx (Canvas), CameraRig.tsx, path.ts, stations/*
src/data/content.ts         ALL copy: profile, chapters, projects + case studies, metrics, skills, experience
src/store/                  zustand stores (progress, active chapter, UI)
src/hooks/  src/lib/        hooks; utils (cn), site.ts (SITE_URL — the single place to change the domain)
public/images/projects/[slug]/   screenshots (added by the user later)
```

## Code conventions
- TypeScript strict, **no `any`**. Typed props. Small components (aim for under ~150 lines).
- Server components by default. Add `"use client"` as low in the tree as possible.
- Fonts: Sora (headings, 600/700), Manrope (body), IBM Plex Mono (labels/numbers). No 800 weight.
- Mobile "pinned stage": the `stage:` Tailwind variant (globals.css) and `STAGE_QUERY`/`isStageMode()` (lib/stageMode.ts) must stay identical. Chapter structure: `[data-scene]` + sticky `[data-scene-card]` (measured by hooks/useJourneyScroll.ts). Stations read scrub progress via `scrubbed()` (rig.ts); desktop keeps their timers.
- Tailwind with `@theme` tokens only ("Solar Plasma", see `UIUX.md`). No raw hex in components. Use `cn()` for conditional classes. Custom utilities: `card`, `panel`, `bg-signature`, `text-signature`, `bg-plasma`, `ambient-glow`, `label-mono`, `link-underline`.
- Imports use `@/`. Files are `PascalCase.tsx` (components) and `camelCase.ts` (hooks, libs).

## Scroll / 3D rules
- ONE fixed `<Canvas>` (client-only, `next/dynamic` with `ssr: false`), loaded after first paint.
- Scroll progress (0→1) goes into a zustand store. `useFrame` reads it via `store.getState()` or refs. **Never re-render React per scroll frame.**
- Camera follows a `CatmullRomCurve3`. Hold zones are flat segments in the scroll→path mapping.
- Stations animate only when the camera is near them. Use instancing for repeated meshes, never allocate inside `useFrame`, dispose manual resources, pause when the tab is hidden, an overlay covers the canvas, or on `/classic`.
- Tiers: desktop (dpr [1,2] + bloom) · mobile (dpr ≤ 1.5, fewer nodes, no postprocessing) · auto-fallback tier on low FPS · reduced motion / no WebGL → Classic layout.
- All readable content is HTML. The 3D is `aria-hidden`.

## Accessibility
Skip link, landmarks, one `h1` per page, visible `:focus-visible`, keyboard for everything (Enter opens a case study, Esc closes it), no hover-only info, 44px touch targets, 16px minimum body text, contrast ≥ 4.5:1.

## Don'ts
No tracking scripts, no paid assets, no copied portfolio designs, no emoji, no secrets in the repo.
