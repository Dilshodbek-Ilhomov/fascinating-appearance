# Morphicons Guide (Zero AI Sparkles & Zero Emojis)

## Strict Bans
- **NEVER** use Unicode emojis (`🚀`, `✨`, `🔥`, `⚡`, `✅`, `❌`) in UI, buttons, badges, or headings.
- **NEVER** import, generate, or draw AI sparkles icons (`Sparkles`, `WandSparkles`, `Sparkle`, 4-point star clusters) anywhere in the project.
- Use **`morphicons`** (`https://www.morphicons.com/`) paired with clean `24x24` geometric vector data (`lucide` icon nodes, Tabler, Phosphor, or `svgToIcon`).

## Install & Exports

```bash
npm install morphicons lucide
```

| Entry | Target |
|---|---|
| `morphicons/react` | `<MorphIcon />` for React / Next.js |
| `morphicons/vue` / `svelte` / `astro` | Vue 3 / Svelte 5 / Astro SSR |
| `morphicons/element` | `<morph-icon>` Web Component (plain HTML) |
| `morphicons/dom` | `createMorph(pathEl, icon)` (vanilla JS) |
| `morphicons/adapters` | `svgToIcon(svg)`, `maskTarget(el)`, `canvasTarget(canvas)` |
| `morphicons` | `fitIcon(icon, gridSize)` |

## Core Usage

```tsx
import { MorphIcon, type MorphHandle } from "morphicons/react";
import { Menu, X, Sun, Moon, Play, Pause, Copy, Check, Plus, Minus } from "lucide";

// 1. State transition (auto-morphs on icon prop change)
<MorphIcon icon={open ? X : Menu} size={18} strokeWidth={1.75} spring="snappy" reducedMotion="user" />

// 2. Controlled progress (0..1)
<MorphIcon from={Menu} to={X} progress={scrollProgress} size={18} />

// 3. Imperative ref: ref.current?.morphTo(Check, "bouncy")
```

For non-24x24 SVGs: `svgToIcon(markup)` auto-normalizes `viewBox` onto `24x24`, or `fitIcon(icon, 32)`.

## Safe Replacements

| Forbidden | Use Instead |
|---|---|
| `✨` / `Sparkles` / `WandSparkles` | `SlidersHorizontal`, `Compass`, `Layers`, `Cpu`, `Check` |
| `☰` / `✕` | `Menu` <-> `X` |
| `☀️` / `🌙` | `Sun` <-> `Moon` |
| `▶` / `⏸` | `Play` <-> `Pause` |
| `📋` / `✅` | `Copy` <-> `Check` |
| `➕` / `➖` | `Plus` <-> `Minus` |
