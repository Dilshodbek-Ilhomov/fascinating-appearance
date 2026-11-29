# Creative Elements, Smooth Scroll & Micro-Physics

Inspired by the buttery non-stuttering choreography of **`tasteskill.dev`** and the interactive creative blocks of **`school.pdp.uz`**, built strictly on GPU-composited properties (`transform`, `translate`, `scale`, `rotate`, `opacity`, `clip-path`).

---

## 1. Jitter-Free Smooth Scroll (Lenis + GSAP / Motion)

Never attach `window.addEventListener("scroll", ...)` to React `useState`. Use **Lenis** synced to **GSAP ScrollTrigger** for editorial/scrolltelling pages, or **Motion** `whileInView` for lighter apps.

```ts
// SmoothScroll.ts (client-only module)
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function initSmoothScroll() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};

  const lenis = new Lenis({
    duration: 1.05,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
  });

  lenis.on("scroll", ScrollTrigger.update);
  const tick = (time: number) => lenis.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  return () => {
    gsap.ticker.remove(tick);
    lenis.destroy();
  };
}
```

Required CSS (`lenis` baseline):
```css
html.lenis, html.lenis body { height: auto; }
.lenis.lenis-smooth { scroll-behavior: auto !important; }
```

---

## 2. Apple-Smooth Lightweight Tactile Buttons

Instant press confirmation (`90ms`), crisp `cubic-bezier(0.16, 1, 0.3, 1)` hover response, zero layout shift, optical icon alignment:

```css
:root {
  --ease-apple: cubic-bezier(0.16, 1, 0.3, 1);
  --ring-subtle: 0 0 0 1px rgb(15 23 42 / 0.08);
}

.btn-apple {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 44px;
  padding: 0 20px;
  border-radius: 999px;
  font-size: 15px;
  font-weight: 550;
  letter-spacing: -0.01em;
  white-space: nowrap;
  user-select: none;
  isolation: isolate;
  transition:
    transform 100ms var(--ease-apple),
    background-color 180ms var(--ease-apple),
    box-shadow 220ms var(--ease-apple),
    color 180ms var(--ease-apple);
}

@media (hover: hover) {
  .btn-apple:hover {
    transform: translateY(-1px);
  }
}

.btn-apple:active {
  transform: translateY(1px) scale(0.965);
}

.btn-apple:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: 3px;
}
```

---

## 3. Smooth Select Indicator (For Adjacent Buttons & Tabs)

Whenever buttons, filters, or tabs sit side by side, glide a shared indicator pill seamlessly between them using GPU `transform`.

### Option A: React (`motion/react` `layoutId`)
```tsx
"use client";
import { motion, useReducedMotion } from "motion/react";

export function SmoothButtonGroup({
  options,
  value,
  onChange,
}: {
  options: { id: string; label: string }[];
  value: string;
  onChange: (id: string) => void;
}) {
  const reduce = useReducedMotion();

  return (
    <div
      role="tablist"
      className="inline-flex max-w-full items-center gap-1 overflow-x-auto rounded-full bg-zinc-100 p-1 ring-1 ring-black/5 dark:bg-zinc-900 dark:ring-white/10"
    >
      {options.map((opt) => {
        const selected = opt.id === value;
        return (
          <button
            key={opt.id}
            role="tab"
            type="button"
            aria-selected={selected}
            onClick={() => onChange(opt.id)}
            className="relative z-10 shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors duration-150 active:scale-[0.97]"
          >
            {selected && (
              <motion.span
                layoutId="smooth-select-pill"
                transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 450, damping: 35 }}
                className="absolute inset-0 -z-10 rounded-full bg-white shadow-sm ring-1 ring-black/5 dark:bg-zinc-800 dark:ring-white/10"
              />
            )}
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
```

### Option B: Vanilla CSS/JS (Zero Framework Dependencies)
Measure active item `offsetLeft` and `offsetWidth` on click and `ResizeObserver`, moving `.indicator` via `transform: translate3d(x, 0, 0)` + `width` (or `scaleX`).

---

## 4. Corner-Tracing Neon Lines (Selective Focal Accent)

Use **sparingly** (hero focal showcase, active plan card, or dark-surface capsule) — never on every element. Lightweight GPU `@property` conic-gradient mask trace:

```css
@property --beam-angle {
  syntax: "<angle>";
  initial-value: 0deg;
  inherits: false;
}

@keyframes beam-orbit {
  to { --beam-angle: 360deg; }
}

.neon-corner-trace {
  position: relative;
  border-radius: 24px;
  isolation: isolate;
}

.neon-corner-trace::before {
  content: "";
  position: absolute;
  inset: -1px;
  border-radius: inherit;
  padding: 1.5px;
  background: conic-gradient(
    from var(--beam-angle),
    transparent 0deg 285deg,
    color-mix(in srgb, var(--accent, #38bdf8) 90%, white) 325deg,
    transparent 360deg
  );
  -webkit-mask:
    linear-gradient(#000 0 0) content-box,
    linear-gradient(#000 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  pointer-events: none;
  animation: beam-orbit 4.8s linear infinite;
}

@media (prefers-reduced-motion: reduce) {
  .neon-corner-trace::before {
    animation: none;
    background: rgb(255 255 255 / 0.16);
  }
}
```

---

## 5. Creative Elements (`school.pdp.uz` & `tasteskill.dev` Motifs)

### A. View Transitions Circular Theme Reveal (`school.pdp.uz`)
Expands a circular clip-path from the exact center of the theme button (`MorphIcon Sun <-> Moon`):
```ts
export function toggleThemeCircular(btn: HTMLElement, nextTheme: "light" | "dark", apply: () => void) {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!document.startViewTransition || reduced) {
    apply();
    return;
  }
  const r = btn.getBoundingClientRect();
  const x = r.left + r.width / 2;
  const y = r.top + r.height / 2;
  const endRadius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

  document.startViewTransition(apply).ready.then(() => {
    document.documentElement.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${endRadius}px at ${x}px ${y}px)`] },
      { duration: 680, easing: "cubic-bezier(0.16, 1, 0.3, 1)", pseudoElement: "::view-transition-new(root)" }
    );
  });
}
```

### B. Expanding Horizontal Accordion Cards (`school.pdp.uz`)
Cards live in a horizontal flex row (`min-w-0`); the active card expands (`flex-grow: 2.6`) while sibling cards compress smoothly, revealing hidden details via `grid-template-rows: 0fr -> 1fr` and expanding dot progress bars (`18px -> 34px`). Collapse to clean single-column or horizontal scroll-snap on `< 768px`.

### C. Scroll-Illuminated Manifesto (`school.pdp.uz`)
Wrap key words in `<span class="word-reveal">`; start at `opacity: 0.16` and scrub each word to `opacity: 1` progressively as the section crosses the center viewport via GSAP ScrollTrigger or CSS `animation-timeline: view()`.

### D. Interactive Orbital / Radial Selector (`school.pdp.uz`)
A dashed circular track with a central brand emblem and 4–5 positioned satellite pills around the ring. Hovering or clicking a satellite smoothly swaps the adjacent detail panel (fade + `translateY(14px)`). Collapse cleanly to a compact pill selector grid on mobile `< 768px` so zero pills clip outside the viewport!

### E. Hover-Sweep Interactive Rows (`school.pdp.uz`)
Minimalist bordered rows (`border-bottom: 1px solid var(--line)`) where `::before` renders a full rounded pill gradient (`scale(0.97) -> scale(1)`, `opacity: 0 -> 1`) on hover while the trailing circular `MorphIcon` arrow rotates `-45deg`.

### F. Masked Hero Word & Clip-Path Media Wipe (`tasteskill.dev`)
- Wrap display words inside `overflow: hidden` spans; animate from `translate: 0 112%; rotate: 5deg` to `translate: 0 0; rotate: 0deg` with `cubic-bezier(0.16, 1, 0.3, 1)` stagger.
- Transition showcase media using `clip-path: inset(0 0 0 100%) -> inset(0 0 0 0)` paired with gentle image settle (`scale(1.1) -> scale(1)`) — zero layout thrash.

### G. Silky `0fr -> 1fr` Accordion with MorphIcon (`school.pdp.uz`)
Use CSS Grid `grid-template-rows: 0fr` -> `1fr` (never `max-height: 999px` hacks) paired with `<MorphIcon icon={open ? Minus : Plus} />` for instant, accurate height animation.

### H. Single Tilted Kinetic Ribbon (Max 1 per page)
A subtle `rotate(1.4deg)` full-bleed kinetic marquee ribbon separating hero and body sections — maximum **one** per page to prevent clutter.
