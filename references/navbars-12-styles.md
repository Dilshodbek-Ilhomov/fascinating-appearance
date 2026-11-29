# 12 Apple-Style Rounded Navbars & Logo Alignment

## Navbar Placement & Spatial Rules
- **Logo alignment:** Anchor logo on the left inside a `shrink-0 flex items-center` slot with explicit optical height (`h-7` to `h-8`), `object-contain`, zero squash/stretch, and left padding matching the right CTA (`pl-3.5 pr-2`).
- **Desktop:** Single line only (`height <= 80px`, `white-space: nowrap`).
- **Mobile (`< 768px`):** Collapse links into a sheet/drawer triggered by `<MorphIcon icon={open ? X : Menu} />` with `env(safe-area-inset-top)` clearance.
- **Hover-follow Smooth Select Indicator:** Track `hoveredId ?? activeId` (`onMouseEnter` / `onFocus`, reset on `onMouseLeave`) so the indicator pill glides under the pointer and settles back onto the active link.

## 12 Rounded Styles

1. **Floating Dynamic Pill:** Centered `max-w-[760px] h-[52px] rounded-full` glass capsule (`backdrop-blur-xl`, inset `1px` top highlight).
2. **Dynamic Island Morph Bar:** Compact `240px` status pill expanding to `460px` via `motion` `layout` spring without shifting page content.
3. **Liquid Glass Frosted Capsule:** `blur(24px) saturate(180%)` + radial top-left specular highlight + solid fallback for `prefers-reduced-transparency`.
4. **Split Dual/Tri-Capsule:** Left brand pill + center segmented nav pill + right theme/CTA pill aligned in one flex row.
5. **MacOS Dock Bar:** Floating rounded dock (`rounded-2xl`) with pointer-distance scale (`useMotionValue`, never `useState`).
6. **Scroll-Tucking Adaptive Pill:** Full-width `76px` header at top; `IntersectionObserver` tucks it into a centered `52px` pill after scroll.
7. **Segmented Track Bar:** Recessed `rounded-2xl` track (`p-1`) holding an elevated sliding active/hover pill.
8. **Command-Trigger Glass Pill:** Nav links + compact `Cmd+K` search capsule (`Search <-> X` Morphicon).
9. **Mega-Dropdown Glass Bar:** `rounded-full` bar opening a `rounded-[22px]` 2-column icon-tile tray (`ChevronDown <-> ChevronUp` Morphicon).
10. **Editorial Asymmetric Pill:** Unboxed crisp brand wordmark pinned left + floating rounded action capsule right.
11. **Neon-Rim Obsidian Capsule:** Dark `#0a0a0a` pill traced by a subtle `1px` `@property` corner beam.
12. **Dual-Tier Contextual Capsule:** Primary capsule + compact contextual sub-pill below (hidden into mobile drawer on `< 768px`).

## Hover-Follow Pill Navbar Pattern

```tsx
"use client";
import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { MorphIcon } from "morphicons/react";
import { Menu, X } from "lucide";

export function RoundedPillNav({ links }: { links: { id: string; label: string; href: string }[] }) {
  const [active, setActive] = useState(links[0].id);
  const [hovered, setHovered] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const target = hovered ?? active;

  return (
    <header className="fixed inset-x-0 top-[max(12px,env(safe-area-inset-top))] z-50 px-4">
      <nav className="mx-auto flex h-[54px] max-w-[820px] items-center justify-between gap-3 rounded-full border border-black/10 bg-white/80 pl-4 pr-2 shadow-lg backdrop-blur-xl dark:border-white/15 dark:bg-neutral-950/80">
        <a href="#top" className="flex shrink-0 items-center gap-2.5">
          <img src="/logo.svg" alt="Brand" width={28} height={28} className="size-7 shrink-0 object-contain" />
          <span className="whitespace-nowrap text-[15px] font-bold tracking-tight">Brand</span>
        </a>

        <ul
          onMouseLeave={() => setHovered(null)}
          className="hidden items-center gap-1 rounded-full bg-black/[0.04] p-1 md:flex dark:bg-white/[0.06]"
        >
          {links.map((item) => (
            <li key={item.id} className="relative">
              <a
                href={item.href}
                onMouseEnter={() => setHovered(item.id)}
                onFocus={() => setHovered(item.id)}
                onClick={() => setActive(item.id)}
                className="relative z-10 block whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm font-medium"
              >
                {target === item.id && (
                  <motion.span
                    layoutId="nav-hover-pill"
                    transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 440, damping: 34 }}
                    className="absolute inset-0 -z-10 rounded-full bg-white shadow-sm ring-1 ring-black/5 dark:bg-neutral-800 dark:ring-white/10"
                  />
                )}
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex shrink-0 items-center gap-1.5">
          <a href="#start" className="hidden h-9 items-center whitespace-nowrap rounded-full bg-neutral-950 px-4 text-sm font-semibold text-white transition-transform duration-100 active:scale-[0.965] sm:inline-flex dark:bg-white dark:text-neutral-950">
            Start
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex size-9 items-center justify-center rounded-full border border-black/10 md:hidden dark:border-white/15"
          >
            <MorphIcon icon={open ? X : Menu} size={17} reducedMotion="user" />
          </button>
        </div>
      </nav>
    </header>
  );
}
```
