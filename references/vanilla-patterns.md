# Vanilla HTML/CSS/JS Interactive Patterns (Zero React/Motion)

Each snippet is `<= 40` lines, GPU-only (`transform`, `opacity`, `clip-path`), and includes `@media (prefers-reduced-motion: reduce)`.

## 1. Hover-Follow Smooth Select Indicator
**When to use:** Nav bars, segmented tabs, filter pills. **Constraint:** GPU `translate3d` + `scaleX` only.

```html
<div class="v-tabs" role="tablist">
  <span class="v-ind" aria-hidden="true"></span>
  <button role="tab" aria-selected="true">One</button>
  <button role="tab" aria-selected="false">Two</button>
</div>
<style>
  .v-tabs { position: relative; display: inline-grid; grid-auto-flow: column; grid-auto-columns: 1fr; gap: 4px; padding: 4px; border-radius: 999px; background: rgb(0 0 0 / .06); }
  .v-tabs button { position: relative; z-index: 1; padding: 6px 14px; border: 0; background: none; cursor: pointer; font: inherit; white-space: nowrap; }
  .v-ind { position: absolute; left: 0; top: 4px; bottom: 4px; border-radius: 999px; background: #fff; transition: transform .35s cubic-bezier(.22,1,.36,1); pointer-events: none; }
  @media (prefers-reduced-motion: reduce) { .v-ind { transition: none; } }
</style>
<script>
  document.querySelectorAll(".v-tabs").forEach((box) => {
    const ind = box.querySelector(".v-ind"), btns = [...box.querySelectorAll("button")];
    let cur = btns.find((b) => b.getAttribute("aria-selected") === "true") || btns[0];
    const size = () => { ind.style.width = `${cur.offsetWidth}px`; };
    const move = (el) => { ind.style.transform = `translate3d(${el.offsetLeft}px,0,0)`; };
    size(); move(cur); new ResizeObserver(() => { size(); move(cur); }).observe(box);
    btns.forEach((b) => {
      b.addEventListener("pointerenter", () => move(b));
      b.addEventListener("focus", () => move(b));
      b.addEventListener("click", () => { cur = b; btns.forEach((x) => x.setAttribute("aria-selected", String(x === b))); move(b); });
    });
    box.addEventListener("pointerleave", () => move(cur));
    box.addEventListener("focusout", (e) => { if (!box.contains(e.relatedTarget)) move(cur); });
  });
</script>
```

## 2. Magnetic Cursor-Pull Button
**When to use:** Single primary hero CTA. **Constraint:** `translate3d` lerp via `rAF` + `prefers-reduced-motion` bypass.

```html
<button class="v-mag" type="button">Explore</button>
<style>
  .v-mag { padding: 12px 22px; border-radius: 999px; border: 0; background: #0a0a0a; color: #fff; cursor: pointer; transition: transform .25s cubic-bezier(.22,1,.36,1); }
  @media (prefers-reduced-motion: reduce) { .v-mag { transition: none; } }
</style>
<script>
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.querySelectorAll(".v-mag").forEach((el) => {
      el.addEventListener("pointermove", (e) => {
        if (e.pointerType !== "mouse") return;
        const r = el.getBoundingClientRect();
        el.style.transform = `translate3d(${(e.clientX - r.left - r.width / 2) * .22}px, ${(e.clientY - r.top - r.height / 2) * .22}px, 0)`;
      });
      el.addEventListener("pointerleave", () => { el.style.transform = "translate3d(0,0,0)"; });
    });
  }
</script>
```

## 3. Accessible Mobile Drawer Navbar (Focus Trap, Esc, Safe-Area, Scroll Lock)
**When to use:** Mobile `< 768px` nav collapse. **Constraint:** `opacity` + `translate3d` only.

```html
<button id="m-btn" aria-expanded="false" aria-controls="m-drawer">Menu</button>
<div id="m-drawer" role="dialog" aria-modal="true" hidden>
  <a href="#work">Work</a><button id="m-close" type="button">Close</button>
</div>
<style>
  #m-drawer { position: fixed; inset: 0; z-index: 60; display: grid; align-content: center; gap: 16px; padding: max(24px,env(safe-area-inset-top)) max(24px,env(safe-area-inset-right)) max(24px,env(safe-area-inset-bottom)) max(24px,env(safe-area-inset-left)); background: rgb(255 255 255/.96); opacity: 0; transform: translate3d(0,-12px,0); transition: opacity .25s ease, transform .25s cubic-bezier(.22,1,.36,1); }
  #m-drawer.open { opacity: 1; transform: translate3d(0,0,0); }
  @media (prefers-reduced-motion: reduce) { #m-drawer { transition: none; } }
</style>
<script>
  const btn = document.getElementById("m-btn"), drw = document.getElementById("m-drawer"), cls = document.getElementById("m-close");
  const toggle = (on) => {
    btn.setAttribute("aria-expanded", String(on)); document.body.style.overflow = on ? "hidden" : "";
    if (on) { drw.hidden = false; requestAnimationFrame(() => drw.classList.add("open")); drw.querySelector("a,button").focus(); }
    else { drw.classList.remove("open"); drw.hidden = true; btn.focus(); }
  };
  btn.addEventListener("click", () => toggle(drw.hidden)); cls.addEventListener("click", () => toggle(false));
  drw.addEventListener("keydown", (e) => {
    if (e.key === "Escape") toggle(false);
    const fs = [...drw.querySelectorAll("a,button")];
    if (e.key === "Tab" && e.shiftKey && document.activeElement === fs[0]) { e.preventDefault(); fs.at(-1).focus(); }
    else if (e.key === "Tab" && !e.shiftKey && document.activeElement === fs.at(-1)) { e.preventDefault(); fs[0].focus(); }
  });
</script>
```

## 4. Copy-Command Chip (Clipboard + Fallback)
**When to use:** CLI install strings / invite codes. **Constraint:** `.roll` `translateY` only.

```html
<button class="v-copy" data-copy="npx skills add user/repo" type="button">
  <span class="roll"><span>Copy CLI</span><span>Copied</span></span>
</button>
<style>
  .v-copy { display: inline-flex; padding: 10px 16px; border-radius: 999px; border: 1px solid rgb(0 0 0 / .14); background: #fff; cursor: pointer; }
  .v-copy .roll { display: block; height: 1.25em; overflow: hidden; line-height: 1.25em; }
  .v-copy .roll > span { display: block; transition: transform .3s cubic-bezier(.22,1,.36,1); }
  .v-copy.done .roll > span { transform: translate3d(0, -100%, 0); }
  @media (prefers-reduced-motion: reduce) { .v-copy .roll > span { transition: none; } }
</style>
<script>
  document.querySelectorAll(".v-copy").forEach((b) => b.addEventListener("click", async () => {
    const txt = b.dataset.copy;
    try { await navigator.clipboard.writeText(txt); } catch { const t = Object.assign(document.createElement("textarea"), { value: txt }); document.body.append(t); t.select(); document.execCommand("copy"); t.remove(); }
    b.classList.add("done"); setTimeout(() => b.classList.remove("done"), 1600);
  }));
</script>
```

## 5. Mask-Fade Velocity Marquee
**When to use:** Ecosystem strips (max 1 per page). **Constraint:** WAAPI `translateX` + `IntersectionObserver` pause.

```html
<div class="v-mq"><div class="v-mq-t"><span>Fast</span><span>Clean</span><span>Bounded</span><span>Fast</span><span>Clean</span><span>Bounded</span></div></div>
<style>
  .v-mq { overflow: hidden; mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent); -webkit-mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent); }
  .v-mq-t { display: flex; gap: 32px; width: max-content; will-change: transform; }
  @media (prefers-reduced-motion: reduce) { .v-mq-t { transform: none !important; } }
</style>
<script>
  const mq = document.querySelector(".v-mq"), tr = document.querySelector(".v-mq-t");
  if (mq && tr && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const a = tr.animate([{ transform: "translate3d(0,0,0)" }, { transform: "translate3d(-50%,0,0)" }], { duration: 16000, iterations: Infinity });
    mq.addEventListener("pointerenter", () => (a.playbackRate = 0.25));
    mq.addEventListener("pointerleave", () => (a.playbackRate = 1));
    new IntersectionObserver(([e]) => (e.isIntersecting ? a.play() : a.pause())).observe(mq);
  }
</script>
```
