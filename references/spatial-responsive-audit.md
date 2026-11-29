# Assets, Platform Icons, Spatial Bounds & Pre-Flight Verification

## 1. Ask-First Media & Lossless Web Optimization

- **Ask once before inventing visuals:** If a build needs custom photos, portraits, or logos, ask the user **once**. If no answer or user opts out, proceed with **licensed imagery** (Wikimedia Commons / Unsplash with recorded credits in README/comments) or clean non-photographic vector UI.
- **Optimize user-uploaded images without visible quality loss:**
  - Convert heavy PNG/JPG uploads to **WebP** (`q=85–90`) or **AVIF** (`sharp` / `cwebp` / `ffmpeg`), cutting payload 60–85%.
  - Cap pixel width at `2x` max display size (`1600px–1920px` hero, `800px–1200px` cards).
  - Set explicit `width`, `height`, `decoding="async"`, and `loading="lazy"` below the fold (`fetchPriority="high"` on hero LCP image).

## 2. Authentic Platform Icons

When linking real apps or platforms, render the **real official vector icon** (`simple-icons` or `https://cdn.simpleicons.org/{slug}`) adapted to light/dark themes — never generic placeholder icons.

## 3. Large Logo & Multi-Viewport Spatial Rules

- **Crisp logos:** Vector SVG preferred (`w-auto h-7..10 object-contain shrink-0`). Never use `object-cover` on a logo.
- **Breakpoints:** Verify Mobile (`375px`), Tablet (`768px`), and Desktop (`1280px–1440px`).
- **Zero empty tails / orphaned grid cells:** Pick balanced column counts dividing the item count cleanly (`12 -> grid-cols-2 sm:grid-cols-3 lg:grid-cols-6`, `4 -> 2/4`), span odd trailing items (`sm:col-span-2`), or use `w-fit max-w-full`.
- **Mandatory defensive CSS:**
  - `html, body { overflow-x: clip; }`
  - `.grid > *, .flex > * { min-width: 0; }`
  - `min-height: 100dvh` (never `h-screen`)
  - `>= 44x44px` touch targets, `text-wrap: balance` on headings, `text-wrap: pretty` on body copy, and `:focus-visible` ring.

## 4. Auto-Run, Self-Audit & Concise Reply

Whenever creating or modifying a website:
1. Plan steps cleanly first.
2. Build and start the live dev server (`npm run dev`), then run `node scripts/audit.mjs <url>` across `375`, `768`, and `1440`.
3. Fix every `FAIL` (and `WARN` where feasible) automatically across max 3 audit rounds.
4. Reply with the **live URL + max 3 lines** (what was built, unresolved warnings, missing assets).

- [ ] **Audit passed (`scripts/audit.mjs`):** Exit code `0`, zero `FAIL` across `375`, `768`, `1440`.
- [ ] **Full-page background continuity & zero clutter:** One cohesive theme top-to-bottom; zero decorative filler dots, fake badges, or redundant eyebrows.
- [ ] **Every button functional:** Zero dead (`href="#"`) or no-op buttons; mobile drawer has focus trap + `Esc` + scroll lock.
- [ ] **Zero AI sparkles & zero emojis:** 0 occurrences of `Sparkles`, `WandSparkles`, `✨`, or Unicode emojis.
- [ ] **Authentic platform icons:** Every real app/social link uses its genuine official brand icon.
- [ ] **Zero-glitch GPU motion:** Only `transform`, `opacity`, `clip-path`, Motion `layout`/`layout="position"`, and at most 1 `neon-corner-trace`; zero `transition: all`, `width`/`height`/`box-shadow` transitions, `scaleX()` on rounded pills, or hover `font-weight` shifts.
