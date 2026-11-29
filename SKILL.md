---
name: fascinating-appearance
description: Use when building or redesigning websites, landing pages, portfolios, or web UIs that require zero AI slop, zero AI sparkles icons, Morphicons SVG transitions, authentic platform icons, hover-following smooth select indicators, 12 Apple-style rounded navbars, lossless image optimization, LeonLin/TasteSkill/PDP creative motion, and strict multi-viewport spatial boundaries.
---

# Fascinating Appearance

Build refined, high-craft websites with minimal token overhead. Read only the specific `references/*.md` file needed for the current task.

## Non-Negotiable Rules

1. **Zero AI Sparkles & Zero Emojis:** NEVER use or generate AI sparkles (`Sparkles`, `WandSparkles`, `✨`, 4-point star sparkles) or Unicode emojis anywhere in UI, icons, badges, or copy. Use **`morphicons`** (`https://www.morphicons.com/`) for smooth vector state transitions ([morphicons-guide.md](./references/morphicons-guide.md)).
2. **Authentic Platform Icons:** When linking real apps/platforms (GitHub, Telegram, Instagram, YouTube, X, LinkedIn, Figma, Discord, App Store, etc.), render the platform's **real official vector icon** (`simple-icons` / `cdn.simpleicons.org/{slug}` or verified SVG mark) with light/dark contrast — never generic placeholders.
3. **Ask for Assets + Lossless Web Optimization:** If a site needs photos, custom illustrations, or brand logos, **ask the user first** rather than guessing generic filler. When the user provides images, convert/compress them for web (`WebP`/`AVIF`, `sharp`/`cwebp`, max `2x` display size, explicit `width`/`height`, `loading="lazy"` below fold) to minimize weight **without visible quality loss**.
4. **Hover-Follow Smooth Select Indicator:** Adjacent buttons, tabs, and nav links MUST track **both pointer hover/focus and active state** with a shared GPU-gliding indicator (`motion` `layoutId` spring or `ResizeObserver` `translate3d`), settling smoothly back onto the active item on mouse leave.
5. **Functional-Only Buttons, Apple Motion & Navbar Logo Alignment:** Every button/link MUST have a real working action (zero dead `href="#"` or fake placeholder buttons). Apply instant press (`scale(0.965)` in `90ms–100ms`), `cubic-bezier(0.16, 1, 0.3, 1)` ease, and anchored navbar logos (`shrink-0`, optical centering, `object-contain`, zero clipping). Choose from 12 rounded styles ([navbars-12-styles.md](./references/navbars-12-styles.md)).
6. **LeonLin + TasteSkill + PDP Scroll Depth & Colors:** Pair Paper/Obsidian neutrals (`#f2f2f2` / `#0a0a0a`) with lightweight GPU scroll-word drifts, nested depth-stacking layers, selective corner neon beams, and diverse interactive blocks ([creative-elements.md](./references/creative-elements.md)).
7. **Strict Spatial Boundaries & Responsiveness:** Enforce `min-w-0` on grid/flex children, `overflow-x: clip`, `min-h-[100dvh]`, `>= 44px` touch targets, and zero overlap across Mobile (`375px`), Tablet (`768px`), and Desktop (`1280px+`) ([spatial-responsive-audit.md](./references/spatial-responsive-audit.md)).
8. **Plan, Run, Auto-Fix & Return Live Link:** Plan steps cleanly before editing. Whenever creating or modifying a website, run the dev server yourself (`npm run dev`), check build/runtime/browser logs and fix any errors automatically, verify all 3 viewport widths, and in the final reply give the user the live running URL cleanly (avoid long code/command dumps).

## Reference Routing (Load On Demand)

- Stateful SVG icons & emoji/sparkles replacements: [morphicons-guide.md](./references/morphicons-guide.md)
- 12 Apple-rounded navbars & logo placement: [navbars-12-styles.md](./references/navbars-12-styles.md)
- LeonLin / TasteSkill / PDP scroll, colors, neon corners & hover indicators: [creative-elements.md](./references/creative-elements.md)
- Image compression, spatial bounds, real platform icons & pre-flight checklist: [spatial-responsive-audit.md](./references/spatial-responsive-audit.md)
