# 12 Apple-Style Rounded Navbars & Logo Alignment

## Navbar Placement & Spatial Rules
- **Logo alignment:** Anchor logo left inside `shrink-0 flex items-center` with optical height (`h-7`–`h-8`), `object-contain`, zero squash, and balanced padding (`pl-3.5 pr-2`).
- **Desktop:** Single line (`height <= 80px`, `white-space: nowrap`). Every button/link executes a real action.
- **Mobile (`< 768px`):** Collapse links into a real drawer with `AnimatePresence`, focus trap (`Tab` / `Shift+Tab`), `Escape` close + focus restore, `env(safe-area-inset-*)`, and body scroll lock.
- **Hover-follow Smooth Select Indicator:** Track `hovered ?? active`, reset on `onMouseLeave` and container `onBlur`, and generate unique `layoutId` via `useId()`.

## 12 Rounded Styles

1. **Floating Dynamic Pill:** Centered `max-w-[780px] h-[54px] rounded-full` glass capsule (`backdrop-blur-xl`, inset `1px` highlight).
2. **Dynamic Island Morph Bar:** Compact status pill expanding via `motion` `layout` + `layout="position"` on inner text (never animating `width`/`height`).
3. **Liquid Glass Frosted Capsule:** `blur(24px) saturate(180%)` + radial specular highlight + `prefers-reduced-transparency` solid fallback.
4. **Split Dual/Tri-Capsule:** Left brand pill + center nav pill + right theme/CTA pill aligned in one flex row.
5. **MacOS Dock Bar:** Floating rounded dock (`rounded-2xl`) with pointer-distance scale (`useMotionValue`).
6. **Scroll-Tucking Adaptive Pill:** Uses Motion `layout` + `layout="position"` or GPU `scale` triggered by `IntersectionObserver` (never `max-width` transitions).
7. **Segmented Track Bar:** Recessed `rounded-2xl` track (`p-1`) holding an elevated sliding pill.
8. **Command-Trigger Glass Pill:** Nav links + interactive `Cmd+K` search capsule (`Search <-> X` Morphicon).
9. **Mega-Dropdown Glass Bar:** `rounded-full` bar opening an `AnimatePresence` + `layout` `rounded-[22px]` icon-tile tray (`ChevronDown <-> ChevronUp` Morphicon).
10. **Editorial Asymmetric Pill:** Unboxed crisp brand wordmark left + floating rounded action capsule right.
11. **Neon-Rim Obsidian Capsule:** Dark `#0a0a0a` pill traced by the max-1 `neon-corner-trace` exception.
12. **Dual-Tier Contextual Capsule:** Primary capsule + contextual secondary mode pill below (merged into mobile drawer `< 768px`).

## Reference Hover-Follow Pill Navbar + Accessible Mobile Drawer

```tsx
"use client";
import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { MorphIcon } from "morphicons/react";
import { Menu, X } from "lucide";

export function RoundedPillNav({
  links = [
    { id: "work", label: "Work", href: "#work" },
    { id: "explore", label: "Explore", href: "#explore" },
  ],
}: {
  links?: { id: string; label: string; href: string }[];
}) {
  const pillId = useId();
  const [active, setActive] = useState(links[0].id);
  const [hovered, setHovered] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const target = hovered ?? active;

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusables = drawerRef.current?.querySelectorAll<HTMLElement>("a, button") ?? [];
    focusables[0]?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); triggerRef.current?.focus(); }
      if (e.key === "Tab" && focusables.length) {
        const first = focusables[0], last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = prevOverflow; window.removeEventListener("keydown", onKey); };
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-[max(12px,env(safe-area-inset-top))] z-50 px-4">
        <nav className="mx-auto flex h-[54px] max-w-[820px] items-center justify-between gap-3 rounded-full border border-black/10 bg-white/80 pl-3.5 pr-2 backdrop-blur-xl dark:border-white/12 dark:bg-neutral-950/80">
          <a href="#explore" className="flex shrink-0 items-center gap-2.5">
            <img src="/logo.svg" alt="Brand" width={28} height={28} className="size-7 shrink-0 object-contain" />
            <span className="whitespace-nowrap text-[15px] font-bold tracking-tight">Brand</span>
          </a>
          <ul
            onMouseLeave={() => setHovered(null)}
            onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setHovered(null); }}
            className="hidden items-center gap-1 rounded-full bg-black/5 p-1 md:flex dark:bg-white/[0.06]"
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
                      layoutId={`nav-${pillId}`}
                      transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 450, damping: 35 }}
                      className="pointer-events-none absolute inset-0 -z-10 rounded-full bg-white ring-1 ring-black/8 dark:bg-neutral-800 dark:ring-white/12"
                    />
                  )}
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex shrink-0 items-center gap-1.5">
            <a href="#explore" className="hidden h-9 items-center whitespace-nowrap rounded-full bg-neutral-950 px-4 text-sm font-semibold text-white transition-transform duration-100 active:scale-[0.965] sm:inline-flex dark:bg-white dark:text-neutral-950">
              Explore
            </a>
            <button
              ref={triggerRef}
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
              className="inline-flex size-9 items-center justify-center rounded-full border border-black/10 md:hidden dark:border-white/12"
            >
              <MorphIcon icon={open ? X : Menu} size={17} reducedMotion="user" />
            </button>
          </div>
        </nav>
      </header>
      <AnimatePresence>
        {open && (
          <motion.div
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={reduce ? false : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -12 }}
            className="fixed inset-0 z-40 flex flex-col justify-center gap-3 bg-white/95 px-[max(24px,env(safe-area-inset-left))] pt-[max(84px,env(safe-area-inset-top))] pb-[max(24px,env(safe-area-inset-bottom))] backdrop-blur-2xl md:hidden dark:bg-neutral-950/95"
          >
            {links.map((item) => (
              <a key={item.id} href={item.href} onClick={() => { setActive(item.id); setOpen(false); }} className="rounded-2xl px-3 py-2 text-3xl font-bold tracking-tight">
                {item.label}
              </a>
            ))}
            <button type="button" onClick={() => { setOpen(false); triggerRef.current?.focus(); }} className="mt-4 h-11 rounded-full border border-black/15 px-5 text-sm font-semibold dark:border-white/15">
              Close Menu
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
```
(*Include `<section id="explore">` in the page so every link resolves to a real target.*)
