# Fascinating Appearance Skill

Token-efficient, zero-slop frontend skill targeting Tailwind CSS v4, React/Motion, and Vanilla HTML/CSS/JS.

## What's New (v2)

- **12 Signature Motion Patterns** ([signature-motion.md](./references/signature-motion.md)): Hinged fold cards, drag-compare slider, terminal typewriter, scrubbable waveform, verification ledger, copy chip, mask-fade marquee, pinned scrollytelling, text reveals, spotlight bento, MPA/SPA view transitions, and lightweight WebGL2 shader hero (`<= 40` lines each).
- **Motion Budget System** ([motion-budget.md](./references/motion-budget.md)): Hard cap of max 3 signature effects per page and 1 per viewport with page-type recommendations.
- **Automated Playwright Multi-Viewport Audit** ([scripts/audit.mjs](./scripts/audit.mjs), [audit-guide.md](./references/audit-guide.md)): Headless Chromium checks at `375`, `768`, and `1440` for overflow, edge bleed, uneven margins, blank gaps, image attrs, dead links, GPU CSS rules, and forbidden tokens.
- **Standalone Vanilla Patterns** ([vanilla-patterns.md](./references/vanilla-patterns.md)): Zero-framework hover indicators, magnetic buttons, accessible mobile drawers, copy chips, and velocity marquees.
- **Tailwind v4 & Verified Fonts**: Explicitly targets Tailwind v4 slash opacities and verified npm `@fontsource/*` packages (`Geist`, `Plus Jakarta Sans`, `Onest`, `Manrope`, `Space Grotesk`, `Instrument Sans`, `JetBrains Mono`).

## Core Capabilities

- **Zero AI Sparkles & Zero Emojis**: Strict ban on AI sparkles and emojis; [`morphicons`](https://www.morphicons.com/) handles stateful SVG vector transitions.
- **Authentic Platform Icons**: Official brand marks via `simple-icons`.
- **Hover-Follow Smooth Select Indicators**: Unique `useId()` spring pills tracking hover, focus, and active states with zero layout shift.
- **12 Apple-Style Rounded Navbars**: Optically anchored logos and accessible mobile drawers (focus trap, `Esc`, scroll lock, safe-area padding).
- **Ask-Once Media & Lossless Optimization**: Requests custom media once, falls back cleanly to licensed imagery or neutral vectors, and compresses uploads to WebP/AVIF.

## Install

```bash
npx skills add Dilshodbek-Ilhomov/fascinating-appearance
```
