# Interactive Code Patterns & Motion Library

Self-contained, GPU-only (`transform`, `opacity`, `clip-path`) code patterns. Never animate `top`, `left`, `width`, or `height`, and never store scroll/pointer coordinates in React `useState`.

---

## 1. Calibrated Full-Canvas Color & Polarity Lock

Lock **one** continuous surface polarity on `html, body` from top to bottom. Never insert contrasting dark section blocks mid-light-page (or vice versa), and always fade ambient radial glows cleanly to `transparent` well inside the viewport so there is never a hard seam:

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
}

.dark {
  --paper: #0a0a0a;
  --paper-card: #121212;
  --paper-elevated: #181a20;
  --paper-ink: #f2f2f2;
  --paper-muted: #a3a3a3;
  --edge-ring: 0 0 0 1px rgb(255 255 255 / 0.08);
}
```

---

## 2. Hover-Follow Smooth Select Indicator

Adjacent buttons/tabs glide a shared spring pill under the cursor on hover/focus (`hovered ?? active`) and settle back on `onMouseLeave`:

```tsx
"use client";
import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";

export function HoverSelectGroup({
  items,
  active,
  onSelect,
  layoutId = "hover-pill",
}: {
  items: { id: string; label: string }[];
  active: string;
  onSelect: (id: string) => void;
  layoutId?: string;
}) {
  const [hovered, setHovered] = useState<string | null>(null);
  const reduce = useReducedMotion();
  const target = hovered ?? active;

  return (
    <div
      onMouseLeave={() => setHovered(null)}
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
              layoutId={layoutId}
              transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 450, damping: 35 }}
              className="absolute inset-0 -z-10 rounded-full bg-white shadow-sm ring-1 ring-black/8 dark:bg-neutral-800 dark:ring-white/12"
            />
          )}
          {item.label}
        </button>
      ))}
    </div>
  );
}
```

---

## 3. Magnetic Cursor-Pull Button (Motion `useMotionValue`)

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

---

## 4. 3D Specular Tilt Card (Pointer-Driven GPU Depth)

```tsx
"use client";
import { useRef } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring, useReducedMotion } from "motion/react";

export function TiltSpecularCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const rx = useSpring(0, { stiffness: 260, damping: 24 });
  const ry = useSpring(0, { stiffness: 260, damping: 24 });
  const gx = useMotionValue(50);
  const gy = useMotionValue(50);
  const glare = useMotionTemplate`radial-gradient(280px circle at ${gx}% ${gy}%, rgba(56,189,248,0.16), transparent 70%)`;

  return (
    <div style={{ perspective: 900 }}>
      <motion.div
        ref={ref}
        style={reduce ? undefined : { rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        onPointerMove={(e) => {
          if (reduce || e.pointerType !== "mouse" || !ref.current) return;
          const r = ref.current.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width;
          const py = (e.clientY - r.top) / r.height;
          rx.set((0.5 - py) * 9);
          ry.set((px - 0.5) * 9);
          gx.set(px * 100);
          gy.set(py * 100);
        }}
        onPointerLeave={() => { rx.set(0); ry.set(0); }}
        className={`relative overflow-hidden ${className}`}
      >
        {!reduce && <motion.div aria-hidden style={{ background: glare }} className="pointer-events-none absolute inset-0" />}
        {children}
      </motion.div>
    </div>
  );
}
```

---

## 5. Scroll Word Drift, Nested Depth Layers & CSS Odometer / Roll

- **Horizontal Scroll Word Drift (`view-timeline`):**
  ```css
  @supports (animation-timeline: view()) {
    @keyframes drift-in { from { transform: translate3d(6vw, 0, 0); } to { transform: translate3d(0, 0, 0); } }
    @keyframes drift-rev { from { transform: translate3d(-6vw, 0, 0); } to { transform: translate3d(0, 0, 0); } }
    .scroll-drift { view-timeline: --d block; animation: drift-in linear both; animation-timeline: --d; animation-range: entry 0% cover 45%; }
    .scroll-drift-reverse { view-timeline: --dr block; animation: drift-rev linear both; animation-timeline: --dr; animation-range: entry 0% cover 45%; }
  }
  ```
- **Nested Sticky Depth Stack:** Stack `.depth-layer` cards with `position: sticky; top: calc(86px + i * 14px);` and scrub outgoing layers via GSAP `ScrollTrigger` (`scale: 0.94, opacity: 0.55`).
- **Rolling Button Text (`.roll`):** Wrap two stacked `<span>` lines inside `height: 1.25em; overflow: hidden;` and translate `-100%` on hover or active completion.
- **Pure-CSS Digit Odometer (`.odo`):** Set `content: var(--col)` (`"0\n1\n...\n9"`, `white-space: pre`) and slide `translateY(calc(var(--rows) * -1lh))` smoothly.
- **Pointer-Scrubbable Timeline (Concentric GPU `translateX`):** Capture pointer with `setPointerCapture(e.pointerId)` on a `rounded-full p-1` track. Place a `rounded-full w-full h-full` fill inside a `rounded-full overflow-hidden` inner wrapper and drive `x` with `useSpring` -> `useTransform(v => \`${(v - 1) * 100}%\`)` (never `scaleX()`, which squashes rounded ends).
- **View Transitions Circular Theme Toggle:** Expand `clipPath: circle(0px at x y) -> circle(endRadius at x y)` via `document.startViewTransition` from button center.
- **Lenis + GSAP Sync & `0fr -> 1fr` Accordions:** Sync `lenis.on("scroll", ScrollTrigger.update)` via `gsap.ticker`, and animate accordions with `grid-template-rows: 0fr -> 1fr`.

---

## 6. Delightful Motion Elements (Scroll Progress, Elastic Drag Deck & WhileInView)

- **Top Reading Progress Hairline (`useScroll` + `useSpring`):**
  ```tsx
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 280, damping: 32, restDelta: 0.001 });
  // Render: <motion.div style={{ scaleX }} className="fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-blue-600 dark:bg-sky-400" />
  ```
- **Elastic Drag-to-Cycle Card Stack (`Motion` `drag` + `AnimatePresence`):**
  Give visitors a tactile stack they can flick left/right (`drag="x"`, `dragConstraints={{ left: 0, right: 0 }}`, `dragElastic={0.45}`) or click to advance cleanly with spring exit/enter (`exit={{ x: -160, opacity: 0, rotate: -6 }}`), falling back to instant swap under `useReducedMotion()`.
- **Purposeful `whileInView` Section Entrances:**
  ```tsx
  <motion.div
    initial={reduce ? false : { opacity: 0, y: 18 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.22 }}
    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
  />
  ```

## 7. Selective Corner-Tracing Neon Beam

Use sparingly on focal cards or dark capsules:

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
```
