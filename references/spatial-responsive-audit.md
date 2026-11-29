# Assets, Platform Icons, Spatial Bounds & Pre-Flight Verification

## 1. Ask-First Media & Lossless Web Optimization

- **Ask before inventing visuals:** If a build needs photography, hero shots, team portraits, or custom brand imagery that the user hasn't supplied, **ask the user for those assets first**.
- **Optimize every user-uploaded image without quality loss:**
  - Convert heavy PNG/JPG uploads to **WebP** (`q=85–90`) or **AVIF** using `sharp` / `cwebp` / `ffmpeg` (preserving original crispness while cutting payload 60–85%).
  - Resize oversized assets (`> 2400px`) down to max `2x` display width (`1600px–1920px` hero, `800px–1200px` cards) so mobile GPUs don't choke.
  - Always set explicit `width`, `height`, `decoding="async"`, and `loading="lazy"` on below-the-fold media (`fetchPriority="high"` on hero LCP image).

```bash
# Lossless-feel WebP conversion example (sharp / cwebp)
cwebp -q 88 -m 6 input.png -o output.webp
```

## 2. Real App & Platform Icons

When the user asks to link real apps or platforms, render the **authentic official vector icon** — NEVER substitute generic link/globe/star icons:
- **Source:** `simple-icons` npm package or `https://cdn.simpleicons.org/{slug}` (e.g., `github`, `telegram`, `instagram`, `youtube`, `x`, `linkedin`, `discord`, `figma`, `notion`, `apple`, `googleplay`, `stripe`, `vercel`), or verified official SVG paths.
- **Theme adaptation:** Pass explicit hex for light/dark (`currentColor` inline SVG or `cdn.simpleicons.org/{slug}/0f172a` in light, `/f8fafc` in dark).

## 3. Large Logo & Multi-Viewport Spatial Rules

- **Crisp logos:** Vector SVG preferred (`w-auto h-7..10 object-contain shrink-0`). Never use `object-cover` on a logo.
- **Breakpoints:** Verify Mobile (`375px`), Tablet (`768px`), and Desktop (`1280px–1440px`).
- **Mandatory defensive CSS:**
  - `html, body { overflow-x: clip; }` (keeps `position: sticky` working)
  - `.grid > *, .flex > * { min-width: 0; }`
  - `min-height: 100dvh` (never `h-screen`)
  - `>= 44x44px` touch hit targets, zero overlapping hit boxes, `text-wrap: balance` on headings.

## 4. Plan-First & Thorough Testing Checklist

Plan steps explicitly before editing, then verify **every** box after building:

- [ ] **Plan followed & verified:** Production build (`tsc` / `vite build` / `next build`) exited `0`.
- [ ] **Zero AI sparkles & zero emojis:** Searched codebase; 0 occurrences of `Sparkles`, `WandSparkles`, `✨`, or Unicode emojis.
- [ ] **Authentic platform icons:** Every real app/social link displays its genuine official brand icon.
- [ ] **Images asked & optimized:** User assets requested where needed; uploaded photos compressed cleanly (WebP/AVIF, explicit dimensions, zero visual blur).
- [ ] **Hover-follow smooth select indicator:** Tested pointer hover + click across nav items, tabs, and button groups.
- [ ] **Navbar logo aligned:** Properly anchored left, optically centered, crisp, single-line desktop (`<= 80px`), clean mobile sheet.
- [ ] **Spatial bounds across 375px / 768px / 1280px:** `scrollWidth <= innerWidth`, zero overlapping or clipped elements.
- [ ] **LeonLin / TasteSkill / PDP motion smooth:** GPU-only transforms, Lenis/ScrollTrigger cleanup, `prefers-reduced-motion` honored.
