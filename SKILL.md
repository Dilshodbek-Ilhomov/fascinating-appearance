---
name: fascinating-appearance
description: Use when building or redesigning websites, landing pages, portfolios, or web UIs that require zero AI slop, zero AI sparkles icons, Morphicons SVG transitions, authentic platform icons, hover-following smooth select indicators, smooth scale-on-hover and smart typography, 12 Apple-style rounded navbars, seamless full-page backgrounds, lossless image optimization, and strict multi-viewport spatial boundaries.
---

# Fascinating Appearance

Build refined, high-craft websites with minimal token overhead. Read only the specific `references/*.md` file needed for the current task.

## Non-Negotiable Rules

1. **Zero AI Sparkles & Zero Emojis:** NEVER use or generate AI sparkles (`Sparkles`, `WandSparkles`, `✨`, 4-point star sparkles) or Unicode emojis anywhere in UI, icons, badges, or copy. Use **`morphicons`** (`https://www.morphicons.com/`) for smooth vector state transitions ([morphicons-guide.md](./references/morphicons-guide.md)).
2. **Authentic Platform Icons:** When linking real apps/platforms (GitHub, Telegram, Instagram, YouTube, X, LinkedIn, Figma, Discord, App Store, etc.), render the platform's **real official vector icon** (`simple-icons` / `cdn.simpleicons.org/{slug}` or verified SVG mark) with light/dark contrast — never generic placeholders.
3. **Ask for Assets + Lossless Web Optimization:** If a site needs photos, custom illustrations, or brand logos, **ask the user first** rather than guessing generic filler. When the user provides images, convert/compress them for web (`WebP`/`AVIF`, `sharp`/`cwebp`, max `2x` display size, explicit `width`/`height`, `loading="lazy"` below fold) to minimize weight **without visible quality loss**.
4. **Full-Page Background Continuity & Zero Unnecessary Clutter:** Lock **one** unified surface polarity across the entire page (`html, body`) from hero to footer. NEVER drop abrupt dark slabs inside a light page (or bright boxes inside a dark page), never cut background gradients mid-section (always fade to `transparent` smoothly), and NEVER add decorative clutter (fake status dots, redundant eyebrows, random badges, or filler cards).
5. **Hover-Follow Smooth Select Indicator:** Adjacent buttons, tabs, and nav links MUST track **both pointer hover/focus and active state** with a shared GPU-gliding indicator (`motion` `layoutId` spring or `ResizeObserver` `translate3d`), settling smoothly back onto the active item on mouse leave.
6. **Zero-Glitch Smooth Scaling & Smart Clean Typography:** Any element that grows, shrinks, or transitions MUST stay 100% glitch-free and lag-free: animate ONLY GPU properties (`transform`, `opacity`, `clip-path`), NEVER use `transition: all`, NEVER animate `width`/`height`/`flex-grow`/`box-shadow`, and NEVER mix CSS transitions with `motion/react` on the same node. Use clean self-hosted fonts (`Geist`, `Plus Jakarta Sans`, `Onest`, `Manrope`, `Satoshi`, `JetBrains Mono`), `text-wrap: balance/pretty`, and `tabular-nums` ([typography-and-motion.md](./references/typography-and-motion.md)).
7. **Functional-Only Buttons & Navbar Logo Alignment:** Every button/link MUST perform a real action (zero dead `href="#"` or placeholder buttons). Apply instant press (`scale(0.965)` in `90ms–100ms`), and anchor navbar logos cleanly (`shrink-0`, optical centering, `object-contain`, zero clipping). Choose from 12 rounded styles ([navbars-12-styles.md](./references/navbars-12-styles.md)).
8. **Delightful Motion & Strict Spatial Bounds (Zero Empty Tails):** Use tactile Motion (`motion/react`) physics (`useScroll` hairline progress, elastic drag-to-cycle cards, `AnimatePresence` spring transitions, `whileInView` reveals), GPU scroll-word drifts, nested sticky depth layers, 3D tilt/magnetic physics, and multi-viewport bounds across `375px`, `768px`, and `1280px+`. NEVER leave ragged half-empty trailing rows in wrapped pill bars or grids — match grid columns to item divisors (`12 -> 2/3/6`, `4 -> 2/4`), span odd items cleanly, or size pill bars to `w-fit` / single-row scroll ([creative-elements.md](./references/creative-elements.md), [spatial-responsive-audit.md](./references/spatial-responsive-audit.md)).
9. **Plan, Run, Auto-Fix & Return Live Link:** Plan steps cleanly before editing. Whenever creating or modifying a website, run the dev server yourself (`npm run dev`), check build/runtime/browser logs and fix any errors automatically, verify all 3 viewport widths, and in the final reply give the user only the live running URL cleanly.

## Reference Routing (Load On Demand)

- Stateful SVG icons & zero-sparkles replacements: [morphicons-guide.md](./references/morphicons-guide.md)
- Clean font pairings, smart text placement & smooth hover-scale physics: [typography-and-motion.md](./references/typography-and-motion.md)
- 12 Apple-rounded navbars & logo placement: [navbars-12-styles.md](./references/navbars-12-styles.md)
- Interactive Motion & scroll code patterns (drag stack, scroll progress, magnetic, tilt, odometer, neon corners): [creative-elements.md](./references/creative-elements.md)
- Media optimization, authentic platform icons, spatial bounds & pre-flight checklist: [spatial-responsive-audit.md](./references/spatial-responsive-audit.md)
