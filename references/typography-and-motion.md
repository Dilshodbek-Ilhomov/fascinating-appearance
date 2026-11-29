# Clean Typography, Smart Text Placement & Smooth Scaling

## 1. Curated Clean Professional Font Pairings

Always self-host via `@fontsource/*` or `next/font` (`font-display: swap`, `-webkit-font-smoothing: antialiased`) to eliminate layout shift:

| Vibe / Domain | Display + Body | Mono / Metrics |
|---|---|---|
| SaaS, DevTools, AI Platforms | `Geist` or `Plus Jakarta Sans` | `Geist Mono` / `JetBrains Mono` |
| Modern Product / Consumer Apple-Clean | `Onest` or `Manrope` | `JetBrains Mono` |
| Creative Studio / Editorial | `Satoshi` or `Cabinet Grotesk` | `IBM Plex Mono` |
| Dense Utility / Linear-Clean | `Inter` (explicitly allowed for neutral utility) | `Fira Code` |

## 2. Smart Text Placement & Anti-Jitter Rules

- **Display headlines:** `letter-spacing: -0.04em; line-height: 1.03; text-wrap: balance;`
- **Section titles:** `letter-spacing: -0.03em; line-height: 1.15; text-wrap: balance;`
- **Body copy:** `max-width: 56ch–65ch; line-height: 1.55–1.65; text-wrap: pretty;`
- **Metrics & counters:** `font-variant-numeric: tabular-nums;` so changing numbers never shift neighboring glyphs.
- **Italic descender clearance:** Add `line-height >= 1.1` and `pb-1` when italic display words contain `g, j, p, q, y`.
- **Never change `font-weight` on hover or active states:** Weight swaps reflow line widths and cause visible jitter. Transition `color`, `opacity`, or `transform` instead.

## 3. Zero-Glitch & Zero-Lag Scale Physics

Prevent hover flicker, subpixel text blur, and frame drops during grow/shrink/expand states:
1. **Strict GPU-only animation:** Animate ONLY `transform` (`translate3d`, `scale`, `rotate`), `opacity`, and `clip-path`. NEVER use `transition: all`, and NEVER animate `width`, `height`, `max-width`, `padding`, `flex-grow`, or heavy `box-shadow` blur (fade a pseudo-element `opacity` instead of animating `box-shadow`).
2. **Never mix CSS `transition` and `motion/react` on the same element:** Two animation engines on one node fight over frames and glitch.
3. **Prevent hover edge-flicker:** Keep scale modest (`1.018`–`1.025`) or scale an inner visual wrapper inside a fixed outer hit-area, so the element never shrinks away from the cursor at the border.
4. **Prevent text stretching during `layout` animations:** Isolate `layoutId` pills to a background `<span className="pointer-events-none ...">` and add `layout="position"` on text inside expanding Motion containers.
5. **Never use `scaleX()` on rounded progress bars or pills:** `scaleX()` squashes `border-radius` into flat/chamfered corners. Instead, wrap a `w-full h-full rounded-full` bar inside a concentric `overflow-hidden rounded-full` inner track (`innerRadius = outerRadius - padding`) and move it on the GPU via `translateX(-(1 - progress) * 100%)` so both rounded ends stay crisp.

```css
.smooth-scale-card {
  position: relative;
  contain: layout style;
  transform: translate3d(0, 0, 0) scale(1);
  transform-origin: center center;
  backface-visibility: hidden;
  transition: transform 280ms cubic-bezier(0.22, 1, 0.36, 1), border-color 200ms ease;
}

@media (hover: hover) {
  .smooth-scale-card:hover {
    will-change: transform;
    transform: translate3d(0, 0, 0) scale(1.018);
  }
}

.smooth-scale-card:active {
  transform: translate3d(0, 0, 0) scale(0.985);
  transition-duration: 95ms;
}
```
