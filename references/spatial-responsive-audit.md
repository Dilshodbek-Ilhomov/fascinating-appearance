# Assets, Platform Icons, Spatial Bounds & Pre-Flight Verification

## 1. Ask-First Media & Lossless Web Optimization

- **Ask before inventing visuals:** If a build needs photography, hero shots, portraits, or custom brand imagery that the user hasn't supplied, **ask the user first**.
- **Optimize user-uploaded images without visible quality loss:**
  - Convert heavy PNG/JPG uploads to **WebP** (`q=85–90`) or **AVIF** (`sharp` / `cwebp` / `ffmpeg`), cutting payload 60–85%.
  - Cap pixel width at `2x` max display size (`1600px–1920px` hero, `800px–1200px` cards).
  - Set explicit `width`, `height`, `decoding="async"`, and `loading="lazy"` below the fold (`fetchPriority="high"` on hero LCP image).

## 2. Authentic Platform Icons

When linking real apps or platforms, render the **real official vector icon** (`simple-icons` or `https://cdn.simpleicons.org/{slug}`) adapted to light/dark themes — never generic placeholder icons.

## 3. Large Logo & Multi-Viewport Spatial Rules

- **Crisp logos:** Vector SVG preferred (`w-auto h-7..10 object-contain shrink-0`). Never use `object-cover` on a logo.
- **Breakpoints:** Verify Mobile (`375px`), Tablet (`768px`), and Desktop (`1280px–1440px`).
- **Zero empty tails / orphaned grid cells:** Never wrap 8+4 pills or put 5 cards in a 2-col grid leaving blank dead space. Always pick balanced column counts that divide the item count cleanly (`12 -> grid-cols-2 sm:grid-cols-3 lg:grid-cols-6`, `6 -> 2/3`, `4 -> 2/4`), span an odd trailing item (`sm:col-span-2`), or use `w-fit max-w-full` / single-row scroll-snap rail.
- **Mandatory defensive CSS:**
  - `html, body { overflow-x: clip; }`
  - `.grid > *, .flex > * { min-width: 0; }`
  - `min-height: 100dvh` (never `h-screen`)
  - `>= 44x44px` touch targets, `text-wrap: balance` on headings, `text-wrap: pretty` on body copy.

## 4. Auto-Run, Self-Fix & Final Link Delivery

Whenever creating or modifying a website:
1. Plan steps cleanly first.
2. Run typecheck/build AND start the live dev server yourself (`npm run dev` as a daemon).
3. Verify HTTP 200 and inspect console/build/runtime errors; fix every error automatically before finishing.
4. Check every box below, then respond with **only the live running URL** cleanly.

- [ ] **Full-page background continuity:** No contrasting mid-page dark/light slabs and no abrupt gradient cutoffs; one cohesive theme top-to-bottom.
- [ ] **Zero unnecessary design clutter:** No decorative filler dots, fake status badges, redundant eyebrows, or purely ornamental cards.
- [ ] **Dev server running & clean:** Live URL serves HTTP 200 with zero build/runtime errors.
- [ ] **Every button functional:** Zero decorative, dead (`href="#"`), or no-op buttons.
- [ ] **Zero AI sparkles & zero emojis:** 0 occurrences of `Sparkles`, `WandSparkles`, `✨`, or Unicode emojis.
- [ ] **Authentic platform icons:** Every real app/social link uses its genuine official brand icon.
- [ ] **Smooth hover scaling & zero-glitch motion:** No `transition: all`, no `width`/`height`/`flex-grow`/`box-shadow` animations, no `scaleX()` border-radius distortion on rounded pills/bars, no CSS+Motion conflict on one node, and zero `font-weight` shift on hover.
- [ ] **Hover-follow smooth select indicator:** Glides on hover + click across adjacent controls.
- [ ] **Spatial bounds across 375px / 768px / 1280px:** `scrollWidth <= innerWidth`, zero colliding/clipped elements, and zero half-empty trailing rows or orphan grid gaps.
