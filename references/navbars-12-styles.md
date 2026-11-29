# 12 Apple-Style Rounded Premium Navbars

Every navbar in this catalog follows strict spatial rules:
- **Desktop:** Fits on **one line**, `height <= 80px`, `white-space: nowrap`, zero overlapping links, clean focus rings.
- **Mobile (`< 768px` / `< 1024px`):** Collapses cleanly to a mobile capsule/trigger with a `MorphIcon` (`Menu <-> X`) drawer or sheet and `env(safe-area-inset-top)` clearance.
- **Tactile Smoothness:** Uses a shared **Smooth Select Indicator** (sliding pill or line on GPU `transform`) between adjacent links and `cubic-bezier(0.16, 1, 0.3, 1)` transitions.

---

## Style Selection Matrix

| # | Style Name | Radius & Shape | Best For |
|---|---|---|---|
| 1 | **Floating Dynamic Pill** | `16px–999px` glass capsule | SaaS, AI tools, `tasteskill.dev`-style hero |
| 2 | **Dynamic Island Morph Bar** | Compact pill -> expanded bar | Product launches, live status + nav |
| 3 | **Liquid Glass Frosted Capsule** | `999px` dual-border refraction | Consumer apps, Apple-adjacent hardware/brands |
| 4 | **Split Dual-Capsule** | Brand pill + Link pill + CTA pill | Agencies, studios, multi-tier clarity |
| 5 | **MacOS Dock Magnification Bar** | Floating bottom/top rounded dock | Creative portfolios, interactive showcases |
| 6 | **Scroll-Tucking Adaptive Pill** | Full bar at top -> tucked pill on scroll | Content-rich sites needing sticky access |
| 7 | **Segmented Control Bar** | `14px` outer track + `10px` sliding inner pill | Dashboards, docs, app-like marketing pages |
| 8 | **Command-Trigger Glass Pill** | Nav + morphing search / `Cmd+K` pill | Developer docs, catalogs, SaaS |
| 9 | **Mega-Dropdown Rounded Glass** | `999px` bar + `22px` curved tray | Multi-product sites, education (`school.pdp.uz`-style) |
| 10 | **Editorial Asymmetric Capsule** | Unboxed crisp logo left + rounded action pill right | Editorial brands, manifestos, schools |
| 11 | **Neon-Rim Obsidian Capsule** | Dark `999px` pill + subtle corner beam | Dark-tech, developer platforms, night mode |
| 12 | **Dual-Tier Contextual Capsule** | Main rounded pill + nested secondary filter/mode pill | Product suites, pricing/docs switching |

---

## Core CSS Foundation (Shared Across All 12 Styles)

```css
:root {
  --nav-ease: cubic-bezier(0.16, 1, 0.3, 1);
  --nav-ring: 0 0 0 1px rgb(15 23 42 / 0.08);
  --nav-glass-bg: rgb(255 255 255 / 0.76);
  --nav-glass-border: rgb(255 255 255 / 0.55);
  --nav-shadow: 0 12px 36px -12px rgb(15 23 42 / 0.14), inset 0 1px 0 rgb(255 255 255 / 0.7);
}

@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) {
    --nav-ring: 0 0 0 1px rgb(255 255 255 / 0.12);
    --nav-glass-bg: rgb(15 23 42 / 0.68);
    --nav-glass-border: rgb(255 255 255 / 0.14);
    --nav-shadow: 0 18px 44px -14px rgb(0 0 0 / 0.55), inset 0 1px 0 rgb(255 255 255 / 0.14);
  }
}

.nav-shell {
  position: fixed;
  top: max(14px, env(safe-area-inset-top, 14px));
  left: 50%;
  transform: translateX(-50%);
  z-index: 60;
  width: min(1120px, calc(100% - 24px));
  height: 54px;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 16px;
  padding: 6px 8px 6px 16px;
  border-radius: 999px;
  background: var(--nav-glass-bg);
  border: 1px solid var(--nav-glass-border);
  box-shadow: var(--nav-shadow);
  backdrop-filter: blur(18px) saturate(160%);
  -webkit-backdrop-filter: blur(18px) saturate(160%);
  transition: width 0.45s var(--nav-ease), background-color 0.35s var(--nav-ease), box-shadow 0.35s var(--nav-ease);
}

@media (prefers-reduced-transparency: reduce) {
  .nav-shell { backdrop-filter: none; -webkit-backdrop-filter: none; background: rgb(255 255 255 / 0.96); }
}
```

---

## Style Implementations (1–12)

### 1. Floating Dynamic Pill (`tasteskill.dev`-style)
Centered translucent `border-radius: 16px` or `999px` bar (`width: min(740px, 100% - 32px)`, `height: 50px`). Logo on left, sliding indicator links in center, tactile primary CTA pill on right.

### 2. Dynamic Island Morph Bar
Starts compact around logo + live status (`width: 240px`, `border-radius: 999px`) or expands smoothly (`max-width: 780px`, `border-radius: 26px`) on hover/focus/click via `motion` `layout` spring (`stiffness: 380, damping: 32`) without reflowing page content.

### 3. Liquid Glass Frosted Capsule
Applies inner edge highlight (`::before` radial specular top-left + `::after` 1px inner border inset) + `backdrop-filter: blur(24px) saturate(180%) contrast(1.05)` + solid-fill fallback under `prefers-reduced-transparency`.

### 4. Split Dual-Capsule (or Tri-Capsule)
Instead of one bar spanning the width, three separate floating `999px` capsules aligned in one `max-w-7xl` flex row (`justify-between`):
- Left capsule: crisp SVG brand mark + wordmark (`h-11 px-4 rounded-full`)
- Center capsule: segmented link list with sliding active indicator (`h-11 p-1 rounded-full`)
- Right capsule: theme toggle (`MorphIcon Sun/Moon`) + single-line CTA button (`h-11 rounded-full`)

### 5. MacOS Dock Magnification Bar
Anchored bottom-center on desktop (`bottom: max(18px, env(safe-area-inset-bottom))`) or top-center (`h-14 px-2 rounded-2xl`), icons + short labels gently scale (`1 -> 1.18`) using Motion `useMotionValue` pointer distance (never `useState`), with zero neighbor clipping.

### 6. Scroll-Tucking Adaptive Pill
Renders full-bleed `80px` transparent header at `scrollY === 0`; once scrolled past `48px` (detected via `IntersectionObserver` on a 1px top sentinel — never `window.addEventListener("scroll")`), smoothly tucks into a compact centered `52px` glass pill (`data-tucked="true"`).

### 7. Segmented Control Bar
Full nav links sit inside an inset rounded track (`background: rgb(15 23 42 / 0.05)`, `padding: 4px`, `border-radius: 14px`). Active item carries an elevated sliding white/dark pill (`border-radius: 10px`, subtle ring shadow) driven by `layoutId="nav-pill"`.

### 8. Command-Trigger Glass Pill
Left brand + 3 core links + right interactive search capsule (`⌘K`) that expands smoothly or opens a centered glass command palette; uses `MorphIcon` (`Search <-> X`).

### 9. Mega-Dropdown Rounded Glass (`school.pdp.uz`-style)
Top bar links open a `border-radius: 22px` floating panel (`padding: 8px`, `shadow-2xl`, `1px` border) with 2-column icon-tile items (`36x36` rounded icon badge + bold title + muted 1-line subtitle). Caret icon morphs/rotates cleanly (`0deg -> 180deg` or `ChevronDown <-> ChevronUp`).

### 10. Editorial Asymmetric Pill Header
Minimal unboxed crisp logo pinned left; right side holds a single rounded glass capsule containing compact nav links + theme toggle + CTA. Leaves center canvas open so hero typography breathes.

### 11. Neon-Rim Obsidian Capsule
Designed for dark surfaces (`#0b0f19`): deep translucent capsule (`rgb(11 15 25 / 0.78)`) wrapped in a subtle 1px corner-tracing gradient border (`conic-gradient` mask rotating slowly or reacting to hover). High-contrast `#f8fafc` text and crisp primary CTA.

### 12. Dual-Tier Contextual Capsule
A clean single-line primary capsule (`height: 50px`) paired with a compact floating secondary sub-pill (`height: 36px`, `margin-top: 8px`) for route sub-sections or billing/language switches — hidden automatically on mobile `< 768px` and merged into the mobile sheet.

---

## Reference React Implementation (Floating Pill + Smooth Indicator + Mobile Sheet)

```tsx
"use client";
import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { MorphIcon } from "morphicons/react";
import { Menu, X } from "lucide";

const LINKS = [
  { id: "work", label: "Work", href: "#work" },
  { id: "system", label: "System", href: "#system" },
  { id: "pricing", label: "Pricing", href: "#pricing" },
  { id: "faq", label: "FAQ", href: "#faq" },
];

export function ApplePillNavbar() {
  const [active, setActive] = useState("work");
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  return (
    <>
      <header className="fixed inset-x-0 top-[max(14px,env(safe-area-inset-top))] z-50 px-4">
        <nav
          aria-label="Primary"
          className="mx-auto flex h-[54px] w-full max-w-[760px] items-center justify-between gap-3 rounded-full border border-black/10 bg-white/75 px-2.5 pl-4 shadow-[0_12px_36px_-12px_rgba(15,23,42,0.14),inset_0_1px_0_rgba(255,255,255,0.7)] backdrop-blur-xl dark:border-white/15 dark:bg-zinc-900/75"
        >
          <a href="#" className="flex shrink-0 items-center gap-2 font-semibold tracking-tight">
            {/* Crisp SVG Logo — never compressed */}
            <span className="text-[15px] whitespace-nowrap">BrandMark</span>
          </a>

          <ul className="hidden md:flex items-center gap-1 rounded-full bg-black/[0.04] p-1 dark:bg-white/[0.06]">
            {LINKS.map((item) => {
              const isActive = active === item.id;
              return (
                <li key={item.id} className="relative">
                  <a
                    href={item.href}
                    onClick={() => setActive(item.id)}
                    className="relative z-10 block whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors duration-150"
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 34 }}
                        className="absolute inset-0 -z-10 rounded-full bg-white shadow-sm ring-1 ring-black/5 dark:bg-zinc-800 dark:ring-white/10"
                      />
                    )}
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href="#start"
              className="hidden sm:inline-flex h-9 shrink-0 items-center whitespace-nowrap rounded-full bg-zinc-900 px-4 text-sm font-medium text-white transition-transform duration-100 active:scale-[0.97] dark:bg-white dark:text-zinc-950"
            >
              Get Started
            </a>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
              className="inline-flex size-10 items-center justify-center rounded-full border border-black/10 md:hidden dark:border-white/15"
            >
              <MorphIcon icon={open ? X : Menu} size={18} strokeWidth={1.75} reducedMotion="user" />
            </button>
          </div>
        </nav>
      </header>

      {open && (
        <div className="fixed inset-0 z-40 flex flex-col justify-center gap-4 bg-white/95 px-6 pt-20 backdrop-blur-2xl md:hidden dark:bg-zinc-950/95">
          {LINKS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={() => { setActive(item.id); setOpen(false); }}
              className="text-3xl font-semibold tracking-tight"
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </>
  );
}
```
