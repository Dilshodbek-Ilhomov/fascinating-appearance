# Creative Elements, Colors & Smooth Motion (LeonLin + TasteSkill + PDP)

## 1. Calibrated Color & Timing Tokens (`leonlin.de` + Apple)

Alternating **Paper** and **Obsidian** contrast keeps interfaces crisp without neon slop:
- **Paper polarity:** `--paper: #f2f2f2`, `--paper-2: #e2e2e2`, `--paper-ink: #0a0a0a`, `--paper-muted: #5c5c5c`
- **Obsidian polarity:** `--bg: #0a0a0a`, `--edge-dark: 0 0 0 1px rgb(255 255 255 / 0.08)`
- **Easing & rhythm:** `--ease-apple: cubic-bezier(0.16, 1, 0.3, 1)`, `--ease-leon: cubic-bezier(0.22, 1, 0.36, 1)`, `--stagger: 70ms`, `--t-reveal: 0.6s`, `--t-ui: 0.24s`
- **Hit-area expansion (`leonlin.de`):** Expand clickable area cleanly without shifting layout: `padding: 0.65rem 0.4rem; margin: -0.65rem -0.4rem;`

## 2. Hover-Follow Smooth Select Indicator

Adjacent buttons/tabs MUST glide an indicator pill on **hover/focus** (`hovered ?? active`) and snap cleanly back to `active` on `onMouseLeave`.
- **React (`motion/react`):** Render `<motion.span layoutId="group-pill" />` inside the item matching `hovered ?? active` (`stiffness: 440, damping: 34`).
- **Vanilla JS:** On `pointerenter`/`click` + `ResizeObserver`, move `.indicator` with `transform: translate3d(${el.offsetLeft}px, 0, 0); width: ${el.offsetWidth}px;` — zero layout thrash.

## 3. LeonLin (`leonlin.de`) Interactive Elements

- **Line-Mask Reveal:** Wrap text lines in `overflow: hidden`; animate inner `<span>` from `translateY(105%)` to `none` using `calc(var(--d, 0ms) + var(--l, 0) * 90ms)`.
- **Rolling Button Text (`.roll`):** Place two stacked `<span>` labels inside `overflow: hidden; height: 1lh;`. On hover/done, translate both `-100%` smoothly (`--ease-leon`).
- **Pure-CSS Digit Odometer (`.odo`):** Render vertical digit column in `content: var(--col)` (`white-space: pre`) and slide `transform: translateY(calc(var(--rows) * -1lh))` on reveal or live metric update.
- **Scroll-Driven Cinema Shutters:** Attach CSS `view-timeline: --screen block; animation-timeline: --screen; animation-range: entry cover 45%;` to slide radial-corner left/right curtains (`translate(-100%)` / `translate(100%)`) and tilt-up media (`rotateX(32deg) translateY(4rem)` -> `none`).
- **Scroll-Velocity Reel:** Drive a duplicated horizontal marquee track via Web Animations API `animation.updatePlaybackRate(...)`, boosting speed briefly from scroll delta and pausing cleanly via `IntersectionObserver` when off-screen.
- **Typed Caret Reveal (`.type`):** Reveal copy via `clip-path: inset(0 100% 0 0)` -> `inset(0)` synchronized with a sliding caret.

## 4. TasteSkill + PDP School Patterns

- **Smooth Scroll:** Sync `Lenis` (`duration: 1.05`) with `gsap.ticker` + `ScrollTrigger.update` (disabled automatically under `prefers-reduced-motion`). Never use `window.addEventListener("scroll")` in React state.
- **Tactile Apple Buttons:** `transition: transform 95ms var(--ease-apple);` + `:active { transform: translateY(1px) scale(0.965); }` + single-line `whitespace-nowrap`.
- **View Transitions Theme Toggle:** Expand `clipPath: circle(0px at x y) -> circle(endRadius at x y)` via `document.startViewTransition` from the exact button coordinates.
- **Expanding Horizontal Accordion Cards (`school.pdp.uz`):** Desktop row uses `flex-[2.6]` on active card (`flex-1` siblings) + `grid-template-rows: 0fr -> 1fr` detail reveal; collapses to vertical stack on `< 1024px`.
- **Orbital Selector (`school.pdp.uz`):** 4–5 radial pills around a central emblem on `md+`, collapsing cleanly to a 2-col pill grid on `< 768px` so zero items clip.
- **Scroll-Illuminated Manifesto:** Scrub `.word` elements from `opacity: 0.16` to `1` via GSAP `ScrollTrigger`.
- **Hover-Sweep List Rows:** `::before` rounded subtle gradient scales `0.975 -> 1` on hover while trailing `<MorphIcon icon={hovered ? ArrowUpRight : ArrowRight} />` transitions cleanly.

## 5. Selective Corner-Tracing Neon Beam

Use only on focal hero/pricing cards or dark obsidian capsules:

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
