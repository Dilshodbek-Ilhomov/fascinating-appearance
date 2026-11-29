# Spatial Boundaries, Multi-Viewport Responsiveness & Logo Integrity

Every element on the page MUST have its own bounded space, never crossing into sibling territory, clipping off-screen, or compressing brand assets.

---

## 1. Multi-Viewport Responsive Contract

Design and verify across three primary tiers:
1. **Mobile (`375px – 639px`)**: Single-column stack (`px-4`), sticky bottom CTA bar only if helpful (respecting `env(safe-area-inset-bottom)`), mobile sheet navbar, zero horizontal scroll (`scrollWidth <= innerWidth`).
2. **Tablet (`640px – 1023px`)**: Clean 2-column grids (`grid-cols-2`), balanced padding (`px-6`), condensed or mobile-sheet navbar if items risk wrapping.
3. **Desktop (`1024px – 1500px+`)**: Bounded max container (`max-w-[1400px] mx-auto px-8`), single-line navbar (`height <= 80px`), asymmetric or multi-column grids with explicit mobile/tablet fallbacks.

### Mandatory Defensive CSS Rules
```css
html, body {
  overflow-x: clip; /* prevents horizontal scroll without breaking position: sticky */
}

/* Prevent flex/grid children from forcing overflow beyond column tracks */
.grid > *, .flex > * {
  min-width: 0;
}

/* Fluid typography & balanced wrapping */
h1, h2, h3 {
  text-wrap: balance;
  overflow-wrap: break-word;
}

p {
  text-wrap: pretty;
}

/* Safe viewport hero height (never h-screen on mobile Safari) */
.hero-section {
  min-height: 100dvh;
}
```

---

## 2. Zero-Collision Spatial Rules

- **Strict containment:** Cards, badges, orbital rings, and tooltips must declare explicit padding, `max-w-full`, and safe positioning so floating elements never collide with headlines or neighboring cards.
- **Hit areas (Fitts's Law):** Interactive targets must be `>= 44x44px` on touchscreens (`>= 40x40px` on desktop) and never overlap another clickable element's hit box.
- **No overlapping rotated/floating badges over body text:** Decorative badges or corner beams sit outside text flow (`pointer-events: none; user-select: none`) with clear margin reserves.
- **No clipped italics:** Display italic text containing descenders (`g, j, p, q, y`) must have `line-height >= 1.1` and bottom padding reserve (`pb-1`).
- **Grid over fragile flex percentage math:** Always prefer `display: grid` (`grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr))` or explicit responsive Tailwind `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3`) instead of `w-[calc(33%-1rem)]`.

---

## 3. Large Logo Integrity (Zero Compression / Zero Distortion)

Large brand marks, partner logos, and hero emblems must remain razor-sharp at every size:
1. **Prefer inline or clean `<img src="*.svg">`** for logos — infinite crispness at any scale.
2. **For raster logos (`PNG` / `WebP`):** Export at `2x`–`3x` target display resolution, lossless or high-quality WebP (`>= 90`), with explicit `width` and `height` HTML attributes to eliminate CLS.
3. **Never apply `object-fit: cover` to a logo** (it crops edges). Always use `object-fit: contain` inside an explicit aspect box or `w-auto h-8 md:h-10` with `shrink-0`.
4. **Adaptive contrast:** Provide light and dark logo variants (or `currentColor` SVG) so logos never disappear on dark or light theme switches.

```tsx
<div className="flex h-12 max-w-[200px] shrink-0 items-center">
  <img
    src="/logo.svg"
    alt="Brand Name"
    width={180}
    height={48}
    className="h-full w-auto max-w-full object-contain"
  />
</div>
```

---

## 4. Pre-Flight Verification Checklist

Before declaring any website complete, verify every single box:

- [ ] **Zero emojis:** No Unicode emojis anywhere in visible UI; `morphicons` used for stateful & interactive SVG icons with `reducedMotion="user"`.
- [ ] **Apple-smooth buttons & select indicator:** Tactile press (`scale(0.965)`), single-line labels, WCAG AA contrast (`>= 4.5:1`), and smooth sliding indicator between adjacent buttons/tabs.
- [ ] **Navbar discipline:** Chosen intentionally from the 12 rounded styles, single-line on desktop (`height <= 80px`), clean mobile drawer on `< 768px`, `env(safe-area-inset-top)` respected.
- [ ] **Spatial containment across Mobile (375px), Tablet (768px), Desktop (1440px):** `document.documentElement.scrollWidth <= window.innerWidth`, zero colliding or clipped elements, `min-w-0` on grid/flex items.
- [ ] **Large logos crisp:** `object-contain`, zero blur/compression artifacts, visible in both light & dark modes.
- [ ] **Smooth scroll & GPU-only motion:** Lenis/GSAP or Motion `whileInView` with cleanup; only `transform`, `opacity`, `clip-path` animated; zero `window.addEventListener("scroll")` state loops.
- [ ] **Corner-tracing neon accents (if used):** Applied selectively to focal elements only, lightweight CSS `@property` mask, zero heavy blur lag.
- [ ] **Theme & AI-slop audit:** Calibrated coherent palette, zero generic purple-slop defaults, real diverse section layouts (no repetitive 3-card rows), `prefers-reduced-motion` honored everywhere.
