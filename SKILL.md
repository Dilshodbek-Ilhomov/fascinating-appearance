---
name: fascinating-appearance
description: Use when building or redesigning websites, landing pages, portfolios, or web UIs requiring zero AI slop or emojis. Delivers Morphicons SVG motion with GPU-only smooth indicators, 12 Apple-rounded navbars, and audited multi-viewport spatial integrity.
---

# Fascinating Appearance

Token-efficient frontend engineering skill targeting **Tailwind CSS v4** (`@import "tailwindcss";`, valid v4 slash opacities like `bg-black/5`, `bg-white/[0.06]`) and modern React / Vanilla stacks. Read ONLY the specific `references/*.md` files needed for the task.

## Non-Negotiable Rules

1. **Zero AI Sparkles & Zero Emojis:** NEVER use or draw AI sparkles (`Sparkles`, `WandSparkles`, `✨`, 4-point star sparkles) or Unicode emojis. Use **`morphicons`** (`https://www.morphicons.com/`) for vector state morphing ([morphicons-guide.md](./references/morphicons-guide.md)).
2. **Authentic Platform Icons:** Render real official vector icons (`simple-icons` / `cdn.simpleicons.org/{slug}`) adapted to light/dark contrast for app/social links — never generic icons.
3. **Ask Once for Media + Lossless Compression:** Ask the user **once** for missing custom photography/brand logos; if unanswered, continue with licensed images (Wikimedia/Unsplash, recording credits) or neutral non-photographic UI. Convert uploads to WebP/AVIF (`q=85–90`) capped at `2x` display width with explicit `width`/`height` and lazy loading below the fold.
4. **Full-Canvas Color Continuity & Zero Clutter:** Lock one unified surface polarity (`html, body`) from hero to footer — no dark slabs inside light pages (or vice versa), fade glows cleanly to `transparent`, and omit filler dots, fake badges, or redundant eyebrows.
5. **Hover-Follow Smooth Select Indicator:** Adjacent buttons, tabs, and nav links track pointer hover/focus AND active state via a shared GPU pill (`hovered ?? active`, reset on `onMouseLeave` and `onBlur`, unique `useId()` `layoutId`).
6. **Zero-Glitch GPU Motion & Clean Typography:** Animate ONLY `transform`, `opacity`, and `clip-path`. NEVER use `transition: all`, animate `width`/`height`/`flex-grow`/`box-shadow`, shift `font-weight` on hover, or use `scaleX()` on rounded pills (use `translateX` inside concentric `overflow-hidden`). Self-host verified `@fontsource/*` fonts (`Geist`, `Plus Jakarta Sans`, `Onest`, `Manrope`, `Space Grotesk`, `Instrument Sans`, `JetBrains Mono`) with permanent `will-change: transform` on scale cards, global `:focus-visible`, and `prefers-reduced-motion` fallbacks. **Allowed exceptions:** Motion `layout`/`layout="position"` FLIP transforms on expanding containers, and max-1 `neon-corner-trace` (`@property`) per page ([typography-and-motion.md](./references/typography-and-motion.md)).
7. **Functional Buttons & Navbar Architecture:** Zero dead `href="#"` or no-op buttons. Anchor navbar logos (`shrink-0`, optical centering, `object-contain`) and render real mobile drawers (focus trap, `Esc`, safe-area padding, scroll lock). Pick from 12 rounded styles ([navbars-12-styles.md](./references/navbars-12-styles.md)).
8. **Strict Spatial Bounds & Zero Empty Tails:** Enforce `overflow-x: clip`, `min-w-0` on grid/flex children, `min-h-[100dvh]`, balanced divisor grids (`12 -> 2/3/4/6`, `4 -> 2/4`, span odd trailing items), and verified `375px` / `768px` / `1440px` layouts ([spatial-responsive-audit.md](./references/spatial-responsive-audit.md)).
9. **Plan, Auto-Run, Self-Fix & Concise Reply:** Plan steps first, build and start `npm run dev`, fix any runtime/build errors, and reply with the **live URL + max 3 lines** (what was built, any unresolved warnings, missing assets).
10. **Motion Budget & Self-Audit:** Enforce max 3 signature effects per page and max 1 per viewport ([motion-budget.md](./references/motion-budget.md)). Run `node scripts/audit.mjs <url>` after build across `375`, `768`, and `1440` (max 3 fix rounds) until zero `FAIL` ([audit-guide.md](./references/audit-guide.md)).

## Reference Routing (Load On Demand Only)

- Morphicons SVG & zero-sparkles table: [morphicons-guide.md](./references/morphicons-guide.md)
- Verified `@fontsource` pairings, focus ring & zero-glitch physics: [typography-and-motion.md](./references/typography-and-motion.md)
- 12 Apple-rounded navbars & accessible drawer: [navbars-12-styles.md](./references/navbars-12-styles.md)
- Core interactive blocks (hover indicator, magnetic, 3D tilt, odometer, neon corner): [creative-elements.md](./references/creative-elements.md)
- 12 signature motion effects (fold, compare, terminal, waveform, marquee, WebGL2): [signature-motion.md](./references/signature-motion.md)
- Motion budget ceilings & page-type picks: [motion-budget.md](./references/motion-budget.md)
- Standalone vanilla HTML/CSS/JS patterns (no React/Motion): [vanilla-patterns.md](./references/vanilla-patterns.md)
- Asset credits, compression, spatial rules & checklist: [spatial-responsive-audit.md](./references/spatial-responsive-audit.md)
- Automated Playwright audit workflow (`scripts/audit.mjs`): [audit-guide.md](./references/audit-guide.md)
