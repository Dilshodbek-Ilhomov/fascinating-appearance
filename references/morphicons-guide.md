# Morphicons Integration Guide (Zero-Emoji SVG Standard)

Never use Unicode emojis (`🚀`, `✨`, `⚡`, `🔥`, `✅`, `❌`, `🌙`, `☀️`, `🍔`) in UI markup, buttons, navbars, badges, or cards. Always render crisp vector SVGs and morph state transitions with **`morphicons`** (`https://www.morphicons.com/`).

## 1. Installation & Framework Exports

```bash
npm install morphicons lucide
```

Note: `morphicons` consumes **icon data** (`IconNode` from `lucide`, raw SVG `d` strings on a `24x24` grid, or any `<svg>` markup converted via `svgToIcon`), not pre-rendered JSX components from `lucide-react`.

| Entry Point | Target |
|---|---|
| `morphicons/react` | `<MorphIcon />` for React / Next.js |
| `morphicons/vue` | `<MorphIcon />` for Vue 3 |
| `morphicons/svelte` | `<MorphIcon />` for Svelte 5 |
| `morphicons/astro` | Astro SSR + `<morph-icon>` upgrade |
| `morphicons/element` | `<morph-icon>` Web Component for plain HTML / static sites |
| `morphicons/dom` | `createMorph(pathEl, icon)` for vanilla JS/TS |
| `morphicons/adapters` | `svgToIcon(markup)`, `maskTarget(el)`, `canvasTarget(canvas)` |
| `morphicons/region` | `toRegion(icon)` for pre-normalized filled-icon morphing |
| `morphicons` | Core utilities including `fitIcon(icon, gridSize)` |

## 2. React Implementation (`morphicons/react`)

### Standard Stateful Morph (Menu / Close, Theme, Play / Pause)
```tsx
"use client";
import { useState } from "react";
import { MorphIcon } from "morphicons/react";
import { Menu, X, Sun, Moon, Play, Pause, Check, Copy } from "lucide";

export function MenuMorphButton({
  open,
  onToggle,
}: {
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={open}
      aria-label={open ? "Close menu" : "Open menu"}
      className="inline-flex size-11 items-center justify-center rounded-full border border-black/10 dark:border-white/15 transition-transform duration-100 active:scale-95"
    >
      <MorphIcon
        icon={open ? X : Menu}
        size={20}
        strokeWidth={1.75}
        spring="snappy"
        reducedMotion="user"
      />
    </button>
  );
}
```

### Scroll- or Gesture-Driven Controlled Progress
```tsx
<MorphIcon
  from={ArrowDown}
  to={Check}
  progress={scrollProgress} // 0..1
  size={20}
  strokeWidth={1.75}
/>
```

### Imperative Trigger via Ref
```tsx
import { useRef } from "react";
import { MorphIcon, type MorphHandle } from "morphicons/react";
import { Copy, Check } from "lucide";

const iconRef = useRef<MorphHandle>(null);
// On copy action:
iconRef.current?.morphTo(Check, "bouncy");
```

## 3. Vanilla HTML / Web Component (`morphicons/element`)

Ideal for lightweight static sites or frameworks without a React runtime (~11.1 KB gzip):

```html
<script type="module">
  import { defineMorphIcon } from "https://esm.sh/morphicons@2.0.2/element";
  defineMorphIcon();
</script>

<button id="menu-btn" type="button" aria-expanded="false">
  <morph-icon
    id="menu-icon"
    icon="M4 6h16M4 12h16M4 18h16"
    size="20"
    stroke-width="1.75"
    reduced-motion="user"
    label="Toggle navigation"
  ></morph-icon>
</button>

<script type="module">
  const btn = document.getElementById("menu-btn");
  const icon = document.getElementById("menu-icon");
  const MENU = "M4 6h16M4 12h16M4 18h16";
  const CLOSE = "M18 6 6 18M6 6l12 12";
  let open = false;
  btn.addEventListener("click", () => {
    open = !open;
    btn.setAttribute("aria-expanded", String(open));
    icon.setAttribute("icon", open ? CLOSE : MENU);
  });
</script>
```

## 4. Importing External SVG Markup (`svgToIcon` & `fitIcon`)

When pulling custom SVG icons or non-24x24 icon sets (e.g., 32px or 16px grids, Heroicons, Tabler, Phosphor, Material Symbols):

```ts
import { svgToIcon } from "morphicons/adapters";
import { fitIcon } from "morphicons";

// Converts any <svg> markup using its viewBox onto a normalized 24x24 grid
const customIcon = svgToIcon(`<svg viewBox="0 0 32 32"><path d="M6 16h20M16 6l10 10-10 10"/></svg>`);

// Or rescale raw geometry from another grid size
const fitted = fitIcon(raw32Icon, 32);
```

## 5. Props & Physics Reference

- **`spring`**: `"snappy"` (default, crisp UI switches), `"smooth"` (fluid theme/play states), `"bouncy"` (delightful confirmation), or `{ stiffness: 380, damping: 28 }`.
- **`reducedMotion`**: ALWAYS pass `reducedMotion="user"` so OS `prefers-reduced-motion` degrades cleanly to an instant swap.
- **`strokeWidth` & `absoluteStrokeWidth`**: Standardize across the entire project (e.g., `1.5` or `1.75`).
- **`label`**: Pass `label` when the icon stands alone without visible text (`role="img"` + `<title>`). Omit `label` inside labeled buttons so it remains `aria-hidden`.

## 6. Emoji Replacement Table

| Slop Emoji | Morphicon State Pair / Icon |
|---|---|
| `🚀` / `⚡` | `Rocket` -> `ArrowUpRight` or `Zap` -> `Sparkles` (vector) |
| `✨` | `Wand2` -> `Check` |
| `☰` / `✕` | `Menu` -> `X` |
| `☀️` / `🌙` | `Sun` -> `Moon` |
| `▶` / `⏸` | `Play` -> `Pause` |
| `📋` / `✅` | `Copy` -> `Check` |
| `🔍` / `⌘` | `Search` -> `X` |
| `➕` / `➖` | `Plus` -> `Minus` or `Plus` -> `X` (rotated) |
