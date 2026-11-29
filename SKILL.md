---
name: fascinating-appearance
description: Use when building or redesigning websites, landing pages, portfolios, or web UIs that require zero AI slop, Morphicons SVG icon transitions, Apple-smooth buttons and select indicators, 12 rounded navbar styles, corner-tracing neon accents, crisp un-compressed logos, non-stuttering smooth scroll, and strict multi-viewport spatial boundaries.
---

# Fascinating Appearance

## Overview

Design and build refined, zero-slop websites with tactile Apple-level polish, mathematically morphed SVG icons via Morphicons, jitter-free smooth scrolling, and ironclad spatial boundaries across mobile, tablet, and desktop. Every element occupies an exact, non-overlapping slot, animations run strictly on GPU-composited properties, and visual craft comes from calibrated color, typography, and interactive physics rather than generic AI clichés.

## When to Use

- Building a new landing page, marketing site, portfolio, product showcase, or editorial web app
- Upgrading or de-slopping an existing website that feels generic, cluttered, janky on scroll, or broken across breakpoints
- Selecting a premium rounded Apple-inspired navbar, smooth select indicator, or creative interactive sections

**Do NOT use for:** raw CLI tools, unstyled backend admin dumps, or projects explicitly locked to an unmodifiable enterprise design system (e.g., GOV.UK / USWDS compliance portals).

---

## Core Non-Negotiable Rules

### 1. Zero Emojis, Morphicons SVG Only
- **NEVER** render emojis (`🚀`, `✨`, `🔥`, `💡`, `✅`) in UI copy, badges, buttons, navbars, or headings.
- Use **`morphicons`** (`https://www.morphicons.com/`) for smooth, spring-physics SVG icon transitions and interactive state changes (menu/close, theme toggle, play/pause, expand/collapse, arrow cues, tab icons).
- Pair `morphicons` with clean 24x24 icon data (`lucide` raw icon nodes, `svgToIcon`, or Tabler/Phosphor/Heroicons paths) — never hand-roll ugly inline emoji stand-ins.
- Full API, framework bindings, and adapter recipes: [morphicons-guide.md](./references/morphicons-guide.md).

### 2. Strict Spatial Boundaries & Multi-Viewport Responsiveness
- **Zero boundary overflow:** Every element stays strictly inside its container. Never allow text, cards, badges, navbars, or graphics to bleed past edges or collide with sibling elements.
- Apply `min-w-0` on CSS Grid / Flex children, `overflow-x: clip` on `html, body`, `text-wrap: balance` on display headings, `text-wrap: pretty` on body copy, and `min-h-[100dvh]` (never `h-screen`) for full-viewport sections.
- **Mobile (`< 640px`), Tablet (`640px–1024px`), Desktop (`1024px–1500px`) parity:** Declare explicit collapse rules per section, respect `env(safe-area-inset-*)`, and enforce `>= 44x44px` touch targets.
- Full layout & collision checklist: [spatial-responsive-audit.md](./references/spatial-responsive-audit.md).

### 3. Clean, Refined Color & Typography Calibration
- Pick **one** coherent palette per project (calibrated neutral base + max 1–2 harmonious accents). Ban default AI-purple slop gradients, pure `#000000` black, pure harsh white-on-white cards, and inconsistent warm/cool gray mixing.
- Lock **both light and dark modes** cleanly (`prefers-color-scheme` + optional View Transitions circular theme reveal). Maintain WCAG AA (`>= 4.5:1` body, `>= 3:1` large text/icons).
- Pair crisp modern geometric/humanist display sans (e.g., `Geist`, `Onest`, `Plus Jakarta Sans`, `Outfit`, `Satoshi`) with tabular numerals (`font-variant-numeric: tabular-nums`) on metrics.

### 4. Apple-Smooth Buttons & Smooth Select Indicators
- **Tactile Apple-feel buttons:** Instant zero-lag press feedback (`transform: translateY(1px) scale(0.96)` or `scale(0.985)` over `90ms–100ms`), smooth `cubic-bezier(0.16, 1, 0.3, 1)` hover transitions, single-line labels (`white-space: nowrap`), high-contrast text, and subtle hairline rings (`0 0 0 1px rgb(0 0 0 / 0.08)`).
- **Smooth Select Indicator:** Whenever buttons, tabs, segmented controls, or nav links sit adjacent to each other, glide a shared active pill or underline indicator smoothly between items using GPU `transform` (`Motion` `layoutId` spring or `ResizeObserver`-measured `translateX` + `scaleX` / `width` pill) rather than abrupt background snaps.

### 5. Lightweight Elements & Non-Stuttering Smooth Scroll
- Animate **only** GPU-composited properties (`transform`, `translate`, `scale`, `rotate`, `opacity`, `clip-path`). Never animate `top`, `left`, `width`, `height`, or run `window.addEventListener("scroll")` inside React state.
- For buttery smooth scrolling modeled on `tasteskill.dev` and `school.pdp.uz`: use **Lenis** synced with **GSAP ScrollTrigger** (isolated in client components with `ctx.revert()` cleanup), OR **Motion** (`motion/react`) `whileInView` / `useScroll` + native CSS `animation-timeline: view()`.
- Honor `@media (prefers-reduced-motion: reduce)` and `useReducedMotion()` on every animation.

### 6. Corner-Tracing Neon Lines (Selective Focal Accent)
- Apply animated corner-tracing neon border beams selectively on focal cards, primary feature containers, or dark-surface highlights — never across every box on the page.
- Implement cleanly with lightweight CSS `@property` conic-gradient masks or `stroke-dashoffset` SVG perimeter traces (`pointer-events: none`) so they remain 60/120fps without blur-filter lag.

### 7. Crisp Large Logos Without Compression
- Never squash, stretch, blur, or `object-cover` crop brand logos.
- Render large logos as crisp SVG vectors or high-DPI lossless/WebP `@2x` assets inside `object-contain` containers with explicit `aspect-ratio` and `min-w-0`, adapting cleanly to light and dark surfaces.

### 8. 12 Premium Apple-Style Rounded Navbars
- When generating a navbar, choose deliberately from the **12 Apple-inspired rounded premium navbar styles** (Floating Dynamic Pill, Dynamic Island Bar, Liquid Glass Capsule, Split Dual-Capsule, Dock Magnification Bar, Scroll-Tucking Header, Segmented Control Bar, Command-Trigger Pill, Mega-Dropdown Glass Bar, Editorial Asymmetric Pill, Neon-Rim Obsidian Capsule, Dual-Tier Contextual Capsule).
- Desktop navbars must fit cleanly on **one line** (`height <= 80px`) and collapse gracefully into an accessible mobile drawer/sheet.
- Full code & specs: [navbars-12-styles.md](./references/navbars-12-styles.md).

### 9. Creative Elements (`school.pdp.uz` + `tasteskill.dev` DNA)
- Reach for purposeful interactive patterns instead of static 3-card grids: scroll-illuminated manifesto text, expanding horizontal accordion cards, orbital/radial selectors, hover-sweep list rows, masked hero word reveals, `clip-path` image wipes, circular View Transition theme switches, and single-page-max tilted kinetic ribbons.
- Full pattern library: [creative-elements.md](./references/creative-elements.md).

---

## Execution Workflow

1. **Read the Brief & Set Direction:** Identify audience, page type, light/dark polarity, calibrated palette (1 primary accent), and navbar style (#1–#12 from [navbars-12-styles.md](./references/navbars-12-styles.md)).
2. **Establish Layout & Tokens:** Define CSS custom properties (`--ease: cubic-bezier(0.16, 1, 0.3, 1)`, spacing, radius lock, surface/ring colors, safe-area padding) and responsive grid breakpoints before writing sections.
3. **Assemble Interactive Architecture:**
   - Wire `morphicons` for all stateful/interactive icons (zero emojis).
   - Add smooth select indicators to navbars, tabs, and adjacent button groups.
   - Compose diverse section layouts (no consecutive repetition) using patterns from [creative-elements.md](./references/creative-elements.md).
   - Add smooth scroll (Lenis + GSAP ScrollTrigger or Motion `whileInView`) and selective corner-tracing neon accents where hierarchy warrants.
4. **Verify Across Viewports & Pre-Flight:** Run every check in [spatial-responsive-audit.md](./references/spatial-responsive-audit.md) across mobile (`375px`), tablet (`768px`), and desktop (`1280px–1440px`) before finishing.
