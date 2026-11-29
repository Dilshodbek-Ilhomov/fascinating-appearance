# Interactive Code Patterns & Motion Library

GPU-only (`transform`, `opacity`, `clip-path`) implementations. Never animate `top`, `left`, `width`, or `height`, and never store scroll/pointer coordinates in React `useState`.

## 1. Calibrated Full-Canvas Color & Polarity Lock

Lock **one** continuous polarity on `html, body` from top to bottom. Never drop dark blocks inside a light page (or bright blocks inside a dark page), and fade ambient glows cleanly to `transparent`.

```css
:root {
  --ease-apple: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-fluid: cubic-bezier(0.22, 1, 0.36, 1);
  --paper: #f2f2f2;
  --paper-card: #ffffff;
  --paper-elevated: #e8ecf2;
  --paper-ink: #0a0a0a;
  --paper-muted: #5c5c5c;
  --edge-ring: 0 0 0 1px rgb(10 10 10 / 0.08);
  --glare-color: rgb(37 99 235 / 0.14);
}

.dark {
  --paper: #0a0a0a;
  --paper-card: #121212;
  --paper-elevated: #181a20;
  --paper-ink: #f2f2f2;
  --paper-muted: #a3a3a3;
  --edge-ring: 0 0 0 1px rgb(255 255 255 / 0.08);
  --glare-color: rgb(56 189 248 / 0.16);
}
```

## 2. Hover-Follow Smooth Select Indicator

```tsx
"use client";
import { useId, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

export function HoverSelectGroup({ items, active, onSelect }: { items: { id: string; label: string }[]; active: string; onSelect: (id: string) => void }) {
  const pillId = useId();
  const [hovered, setHovered] = useState<string | null>(null);
  const reduce = useReducedMotion();
  const target = hovered ?? active;

  return (
    <div
      onMouseLeave={() => setHovered(null)}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setHovered(null); }}
      className="inline-flex flex-wrap gap-1 rounded-full bg-black/5 p-1 dark:bg-white/10"
    >
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          onMouseEnter={() => setHovered(item.id)}
          onFocus={() => setHovered(item.id)}
          onClick={() => onSelect(item.id)}
          className="relative z-10 whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm font-medium"
        >
          {target === item.id && (
            <motion.span
              layoutId={`hover-${pillId}`}
              transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 450, damping: 35 }}
              className="pointer-events-none absolute inset-0 -z-10 rounded-full bg-white ring-1 ring-black/8 dark:bg-neutral-800 dark:ring-white/12"
            />
          )}
          {item.label}
        </button>
      ))}
    </div>
  );
}
```

## 3. Magnetic Cursor-Pull Button

```tsx
"use client";
import { useRef } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "motion/react";

export function MagneticButton({ children, className = "", onClick }: { children: React.ReactNode; className?: string; onClick?: () => void }) {
  const ref = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 320, damping: 24 });
  const sy = useSpring(y, { stiffness: 320, damping: 24 });

  return (
    <motion.button
      ref={ref}
      type="button"
      onClick={onClick}
      style={reduce ? undefined : { x: sx, y: sy }}
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== "mouse" || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * 0.22);
        y.set((e.clientY - (r.top + r.height / 2)) * 0.22);
      }}
      onPointerLeave={() => { x.set(0); y.set(0); }}
      whileTap={reduce ? undefined : { scale: 0.965 }}
      className={className}
    >
      {children}
    </motion.button>
  );
}
```

## 4. 3D Specular Tilt Card (Zero `overflow-hidden` + `preserve-3d` Conflict)

Keep `preserve-3d` on the outer tilting element and clip the translated radial-gradient glare inside an inner `overflow-hidden rounded-[inherit]` layer (zero gradient repaint per frame):

```tsx
"use client";
import { useRef } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "motion/react";

export function TiltSpecularCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const rx = useSpring(0, { stiffness: 260, damping: 24 });
  const ry = useSpring(0, { stiffness: 260, damping: 24 });
  const gx = useMotionValue(0);
  const gy = useMotionValue(0);

  return (
    <div style={{ perspective: 900 }}>
      <motion.div
        ref={ref}
        style={reduce ? undefined : { rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        onPointerMove={(e) => {
          if (reduce || e.pointerType !== "mouse" || !ref.current) return;
          const r = ref.current.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width - 0.5;
          const py = (e.clientY - r.top) / r.height - 0.5;
          rx.set(-py * 9);
          ry.set(px * 9);
          gx.set(px * r.width * 0.8);
          gy.set(py * r.height * 0.8);
        }}
        onPointerLeave={() => { rx.set(0); ry.set(0); gx.set(0); gy.set(0); }}
        className={`relative rounded-[28px] ${className}`}
      >
        <div className="relative overflow-hidden rounded-[inherit]">
          {!reduce && (
            <motion.div
              aria-hidden="true"
              style={{ x: gx, y: gy, background: "radial-gradient(280px circle at center, var(--glare-color), transparent 70%)" }}
              className="pointer-events-none absolute -inset-24 will-change-transform"
            />
          )}
          <div className="relative z-10">{children}</div>
        </div>
      </motion.div>
    </div>
  );
}
```

## 5. Pure-CSS Digit Odometer (`.odo` with `\A ` Escape)

```html
<span class="odo" style="--col: '0\A 1\A 2\A 3\A 4\A 5\A 6\A 7\A 8\A 9'; --rows: 7;">7</span>
```

```css
.odo {
  position: relative;
  display: inline-block;
  height: 1lh;
  overflow: clip;
  vertical-align: top;
  color: transparent;
}
.odo::before {
  content: var(--col);
  position: absolute;
  inset: 0 auto auto 0;
  color: var(--paper-ink);
  line-height: inherit;
  white-space: pre;
  transform: translate3d(0, calc(var(--rows, 0) * -1lh), 0);
  transition: transform 0.8s var(--ease-fluid);
}
@media (prefers-reduced-motion: reduce) {
  .odo::before { transition: none; }
}
```

## 6. Motion `layout` Accordion, Scroll Depth & View Transitions

- **Expandable Accordion / Horizontal Pillars:** Use `<motion.div layout>` + `<motion.span layout="position">` on text and `clip-path: inset(0 0 100% 0) -> inset(0)` on revealed body (never `grid-template-rows` or `height` animations).
- **Scroll Word Drift (`view-timeline`):** Always gate with `@media (prefers-reduced-motion: no-preference)`.
  ```css
  @supports (animation-timeline: view()) {
    @media (prefers-reduced-motion: no-preference) {
      @keyframes drift-in { from { transform: translate3d(6vw, 0, 0); } to { transform: translate3d(0, 0, 0); } }
      .scroll-drift { view-timeline: --d block; animation: drift-in linear both; animation-timeline: --d; animation-range: entry 0% cover 45%; }
    }
  }
  ```
- **Nested Sticky Depth Stack:** Stack `.depth-layer` cards with `position: sticky` and scrub outgoing layers via GSAP `ScrollTrigger` (`scale: 0.94, opacity: 0.55`).
- **Pointer-Scrubbable Timeline:** Capture pointer via `setPointerCapture(e.pointerId)` on a `rounded-full p-1` track, wrap a `rounded-full w-full h-full` bar inside `overflow-hidden rounded-full`, and drive `x` via `useSpring` -> `translateX(-(1 - v) * 100%)`.
- **View Transitions Circular Theme Switch:** Expand `clipPath: circle(0px at x y) -> circle(endRadius at x y)` via `document.startViewTransition` (instant swap under `prefers-reduced-motion`).

## 7. Allowed Paint-Only Exception: Corner-Tracing Neon Beam (Max 1 Per Page)

`neon-corner-trace` is the **sole allowed `@property` paint-only exception**; restrict to **max 1 focal element per page** with a static fallback:

```css
@property --beam-angle { syntax: "<angle>"; initial-value: 0deg; inherits: false; }
@keyframes beam-orbit { to { --beam-angle: 360deg; } }

.neon-corner-trace { position: relative; isolation: isolate; }
.neon-corner-trace::before {
  content: ""; position: absolute; inset: -1px; border-radius: inherit; padding: 1.5px;
  background: conic-gradient(from var(--beam-angle), transparent 0deg 275deg, color-mix(in srgb, var(--accent-beam, #38bdf8) 88%, white) 330deg, transparent 360deg);
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor; mask-composite: exclude;
  pointer-events: none; animation: beam-orbit 4.8s linear infinite;
}
@media (prefers-reduced-motion: reduce) {
  .neon-corner-trace::before { animation: none; background: rgb(148 163 184 / 0.3); }
}
```
