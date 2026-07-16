# BPOptima Homepage

The GroundSet decision-trace experience — evidence read, rules executed,
decisions routed, all demonstrated live rather than described. Built per
`bpoptima-homepage-spec.md`'s storyboard.

## Status: all seven sections implemented and connected

Hero, Evidence, Extraction, Rules, Decision, AuditTrail, Close — all built,
composed in `App.tsx` in that order, sharing one design system, one motion
language, and one state store (`traceStore.ts`).

**What's genuinely verified:** `npm run lint` (0 warnings), `npm run
build` (clean, real code-splitting confirmed in the output — GSAP/
ScrollTrigger lives in its own shared chunk, not duplicated into every lazy
section), `npm run type-check` (0 errors), and `npm run preview` served
successfully with the built JS/CSS returning real HTTP 200s.

**What's not verified:** actual in-browser behavior — hover states, the
scroll-scrubbed timelines tracking smoothly, the audit log's live append,
responsive layout at real breakpoints. This sandbox has no headless
browser to check that with, so "the code compiles, lints clean, and builds
correctly" is as far as automated verification here goes. Loading it in a
real browser (`npm run dev`) is the one remaining step before calling this
submission-ready — see "Known simplifications" below for the specific
things worth eyeballing first.

No client-side routing is configured, on purpose — this is a single
continuous scroll experience, not a multi-page app.

## Stack

React 18 + TypeScript + Vite · Tailwind CSS · Framer Motion · GSAP +
ScrollTrigger · Zustand · lucide-react

## Getting started

Requires Node 18.18+.

```bash
npm install
npm run dev
```

Opens at `http://localhost:5173`. Hero renders immediately; every section
from Evidence onward is lazy-loaded and mounts just before you scroll to it.

### Before this looks right locally

`public/fonts/` needs the three self-hosted font files referenced in
`index.html` and `src/index.css`:

- `newsreader-latin-500.woff2` (Newsreader, weight 500)
- `plex-sans-latin-400.woff2` (IBM Plex Sans, weight 400)
- `plex-mono-latin-400.woff2` (IBM Plex Mono, weight 400)

Without them, the browser falls back to the declared system-font stack —
the page still works, it just won't match the spec's type direction.

The mailto address in Close (`hello@bpoptima.com`) is a placeholder,
flagged as such in that file's comments — swap it for the real contact
inbox before shipping.

## Scripts

```bash
npm run dev          # local dev server with HMR
npm run build         # tsc -b, then vite build → dist/
npm run preview       # serve the production build locally
npm run type-check    # tsc -b alone, no bundling — fast CI check
npm run lint          # eslint, zero warnings allowed
```

## Verifying a production build locally

This exact sequence was run against this codebase before it was handed
off, and passed clean:

```bash
npm install
npm run lint          # 0 problems
npm run build         # tsc -b && vite build — succeeds, real code-splitting
npm run type-check    # 0 errors
npm run preview       # serves dist/ locally
```

The only build-time messages are three notices that `/fonts/*.woff2`
"didn't resolve at build time" — expected until real font files are added
(see above).

## Deploying to Vercel

No `vercel.json` needed — Vite is auto-detected. Dashboard: import the repo
at vercel.com/new. CLI:

```bash
npm i -g vercel
vercel            # preview deploy
vercel --prod     # production
```

Add the real font files first (see above).

## Known simplifications (stated plainly, not hidden)

- **Evidence/Extraction/Rules' GSAP timelines don't re-play a full sweep if
  you switch scenarios in Decision after already having scrolled past
  them.** The new scenario's data renders correctly (all four sections
  share `traceStore.activeScenario`), but if the sweep/reveal animation
  already ran once, it won't visually re-hide-then-reveal for the newly
  selected case — you'd see the new numbers already fully visible. Content
  is always correct; only the "watch it reveal again" flourish doesn't
  replay. Worth revisiting if scenario-switching becomes a primary
  interaction rather than a secondary one.
- **The Evidence→Extraction connector is a shared-highlight, not a literal
  drawn line.** Hovering a field in Evidence and hovering its matching row
  in Extraction both light up via the same store key — this was a
  deliberate choice over a physically drawn SVG line spanning two sections
  that are rarely both on-screen at once (see the comment in
  `ConnectorStub.tsx` for the reasoning).
- **Close's "words fly into the footer" idea from the original spec is
  simplified** to a plain re-presentation of the same three words, not a
  shared-layout physics transition — see the comment in `Close.tsx` for why
  forcing that trick here wasn't worth the engineering it would take.
- **No Nav or persona-switch component.** Both were sketched in the
  original architecture doc but never requested as part of building
  Sections 1–7, so they don't exist. The page works fully without them;
  they'd be an addition, not a fix.

## Architecture notes

- Every animation duration/easing/stagger constant lives in `src/lib/motion.ts`.
- One GSAP timeline factory per scroll-scrubbed section, all in
  `src/lib/gsapTimelines.ts` — AuditTrail's is architecturally different
  (a one-time `onEnter`, not a scrubbed tween) because there's no
  continuous property to scrub for "seed some log entries"; that
  distinction is called out in its own comment there.
- Cross-section state (active scenario, active field, audit log) lives in
  `src/store/traceStore.ts` — Extraction's reciprocal field-highlight and
  Decision's scenario switch both work only because Evidence, Extraction,
  Rules, and AuditTrail all read from this one store rather than local
  component state.
