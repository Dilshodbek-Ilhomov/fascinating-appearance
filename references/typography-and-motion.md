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

## 3. Smooth Hover Grow / Shrink Physics

When cards, pills, or dock items scale up or down on interaction, scale on GPU `transform` with smooth spring/bezier curves and isolate text rendering (`backface-visibility: hidden`):

```css
.smooth-scale-card {
  transform: translateZ(0) scale(1);
  transform-origin: center center;
  backface-visibility: hidden;
  transition:
    transform 320ms cubic-bezier(0.22, 1, 0.36, 1),
    box-shadow 320ms cubic-bezier(0.22, 1, 0.36, 1),
    border-color 220ms cubic-bezier(0.22, 1, 0.36, 1);
}

@media (hover: hover) {
  .smooth-scale-card:hover {
    transform: translateZ(0) scale(1.024);
  }
}

.smooth-scale-card:active {
  transform: translateZ(0) scale(0.982);
  transition-duration: 95ms;
}
```
