---
name: fascinating-appearance
description: Use when building or redesigning websites, landing pages, portfolios, or web UIs that require zero AI slop, zero AI sparkles icons, Morphicons SVG transitions, authentic platform icons, hover-following smooth select indicators, smooth scale-on-hover and smart typography, 12 Apple-style rounded navbars, lossless image optimization, and strict multi-viewport spatial boundaries.
---

# Fascinating Appearance

Build refined, high-craft websites with minimal token overhead. Read only the specific `references/*.md` file needed for the current task.

## Non-Negotiable Rules

1. **Zero AI Sparkles & Zero Emojis:** NEVER use or generate AI sparkles (`Sparkles`, `WandSparkles`, `✨`, 4-point star sparkles) or Unicode emojis anywhere in UI, icons, badges, or copy. Use **`morphicons`** (`https://www.morphicons.com/`) for smooth vector state transitions ([morphicons-guide.md](./references/morphicons-guide.md)).
2. **Authentic Platform Icons:** When linking real apps/platforms (GitHub, Telegram, Instagram, YouTube, X, LinkedIn, Figma, Discord, App Store, etc.), render the platform's **real official vector icon** (`simple-icons` / `cdn.simpleicons.org/{slug}` or verified SVG mark) with light/dark contrast — never generic placeholders.
3. **Ask for Assets + Lossless Web Optimization:** If a site needs photos, custom illustrations, or brand logos, **ask the user first** rather than guessing generic filler. When the user provides images, convert/compress them for web (`WebP`/`AVIF`, `sharp`/`cwebp`, max `2x` display size, explicit `width`/`height`, `loading="lazy"` below fold) to minimize weight **without visible quality loss**.
4. **Hover-Follow Smooth Select Indicator:** Adjacent buttons, tabs, and nav links MUST track **both pointer hover/focus and active state** with a shared GPU-gliding indicator (`motion` `layoutId` spring or `ResizeObserver` `translate3d`), settling smoothly back onto the active item on mouse leave.
5. **Smooth Hover Scaling & Smart Clean Typography:** Any element that grows or shrinks on hover/press/expand MUST scale smoothly on GPU (`cubic-bezier(0.22, 1, 0.36, 1)`) with zero text jitter or `font-weight` shift on hover. Use clean, professional self-hosted fonts (`Geist`, `Plus Jakarta Sans`, `Onest`, `Manrope`, `Satoshi`, `JetBrains Mono`), `text-wrap: balance/pretty`, and `tabular-nums` ([typography-and-motion.md](./references/typography-and-motion.md)).
6. **Functional-Only Buttons & Navbar Logo Alignment:** Every button/link MUST perform a real action (zero dead `href="#"` or placeholder buttons). Apply instant press (`scale(0.965)` in `90ms–100ms`), and anchor navbar logos cleanly (`shrink-0`, optical centering, `object-contain`, zero clipping). Choose from 12 rounded styles ([navbars-12-styles.md](./references/navbars-12-styles.md)).
7. **Depth Motion, Interactive Micro-Physics & Spatial Bounds:** Pair Paper/Obsidian neutrals (`#f2f2f2` / `#0a0a0a`) with GPU smooth scroll, scroll-word drifts, nested sticky depth layers, 3D tilt/magnetic physics, scrubbable timelines, selective corner neon beams, and strict multi-viewport bounds across `375px`, `768px`, and `1280px+` ([creative-elements.md](./references/creative-elements.md), [spatial-responsive-audit.md](./references/spatial-responsive-audit.md)).
8. **Plan, Run, Auto-Fix & Return Live Link:** Plan steps cleanly before editing. Whenever creating or modifying a website, run the dev server yourself (`npm run dev`), check build/runtime/browser logs and fix any errors automatically, verify all 3 viewport widths, and in the final reply give the user only the live running URL cleanly.

## Reference Routing (Load On Demand)

- Stateful SVG icons & zero-sparkles replacements: [morphicons-guide.md](./references/morphicons-guide.md)
- Clean font pairings, smart text placement & smooth hover-scale physics: [typography-and-motion.md](./references/typography-and-motion.md)
- 12 Apple-rounded navbars & logo placement: [navbars-12-styles.md](./references/navbars-12-styles.md)
- Ready-to-use interactive code patterns (scroll depth, magnetic, tilt, odometer, timeline, neon corners): [creative-elements.md](./references/creative-elements.md)
- Media optimization, authentic platform icons, spatial bounds & pre-flight checklist: [spatial-responsive-audit.md](./references/spatial-responsive-audit.md)
