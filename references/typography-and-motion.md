# Clean Typography, Smart Text Placement & Smooth Scaling

## 1. Curated Self-Hosted Font Pairings

Self-host via `@fontsource/*` (`font-display: swap`) so fonts never cause CLS. (`Satoshi` and `Cabinet Grotesk` are not on `@fontsource`; use `@fontsource/space-grotesk` or `@fontsource/instrument-sans`, or self-host Fontshare `.woff2` files manually if explicitly requested.)

| Vibe / Domain | Display + Body (`npm install`) | Mono / Metrics (`npm install`) |
|---|---|---|
| SaaS, DevTools | `Geist` (`@fontsource/geist`) or `Plus Jakarta Sans` (`@fontsource/plus-jakarta-sans`) | `Geist Mono` (`@fontsource/geist-mono`) / `JetBrains Mono` (`@fontsource/jetbrains-mono`) |
| Product / Apple-Clean | `Onest` (`@fontsource/onest`) or `Manrope` (`@fontsource/manrope`) | `JetBrains Mono` (`@fontsource/jetbrains-mono`) |
| Creative / Editorial | `Space Grotesk` (`@fontsource/space-grotesk`) or `Instrument Sans` (`@fontsource/instrument-sans`) | `IBM Plex Mono` (`@fontsource/ibm-plex-mono`) |
| Neutral Utility | `Inter` (`@fontsource/inter`) | `Fira Code` (`@fontsource/fira-code`) |

## 2. Smart Text Placement & Anti-Jitter Rules

- **Display headlines:** `letter-spacing: -0.04em; line-height: 1.03; text-wrap: balance;`
- **Section titles:** `letter-spacing: -0.03em; line-height: 1.15; text-wrap: balance;`
- **Body copy:** `max-width: 56ch–65ch; line-height: 1.55–1.65; text-wrap: pretty;`
- **Metrics & counters:** `font-variant-numeric: tabular-nums;`
- **Italic descenders:** `line-height: 1.1` minimum + `pb-1` when italic display words include `g, j, p, q, y`.
- **Never change `font-weight` on hover or active states:** Weight swaps reflow lines and jitter; transition `color`, `opacity`, or `transform`.
- **Global focus ring:** Include an explicit accessible `:focus-visible` rule on interactive controls.

```css
:root {
  --focus-ring: #2563eb;
}

:focus-visible {
  outline: 2px solid var(--focus-ring);
  outline-offset: 3px;
}
```

## 3. Zero-Glitch & Zero-Lag Scale Physics

1. **Strict GPU-only animation:** Animate ONLY `transform` (`translate3d`, `scale`, `rotate`), `opacity`, and `clip-path`. NEVER use `transition: all`, and NEVER animate `width`, `height`, `max-width`, `padding`, `flex-grow`, or `box-shadow` blur.
2. **Never mix CSS `transition` and `motion/react` on the same element.**
3. **Prevent hover edge-flicker:** Keep hover scale modest (`1.018`–`1.025`) or scale an inner visual wrapper inside a fixed hit-area.
4. **Prevent text stretching during `layout` animations:** Put `layoutId` on a `pointer-events-none` background `<span>` and set `layout="position"` on text inside expanding containers.
5. **Never use `scaleX()` on rounded progress bars or pills:** Wrap a `w-full h-full rounded-full` fill inside a concentric `overflow-hidden rounded-full` inner track (`innerRadius = outerRadius - padding`) and drive `translateX(-(1 - progress) * 100%)`.

```css
.smooth-scale-card {
  position: relative;
  contain: layout style;
  will-change: transform;
  transform: translate3d(0, 0, 0) scale(1);
  transform-origin: center center;
  backface-visibility: hidden;
  transition: transform 280ms cubic-bezier(0.22, 1, 0.36, 1), border-color 200ms ease;
}

@media (hover: hover) {
  .smooth-scale-card:hover {
    transform: translate3d(0, 0, 0) scale(1.018);
  }
}

.smooth-scale-card:active {
  transform: translate3d(0, 0, 0) scale(0.985);
  transition-duration: 95ms;
}

@media (prefers-reduced-motion: reduce) {
  .smooth-scale-card {
    will-change: auto;
    transition: none;
    transform: none;
  }
  .smooth-scale-card:hover,
  .smooth-scale-card:active {
    transform: none;
  }
}
```
