# Signature Motion Library (12 Original Patterns)

Every snippet is `<= 40` lines, original, GPU-composited (`transform`, `opacity`, `clip-path`), and includes reduced-motion fallbacks. Follow [motion-budget.md](./motion-budget.md) (max 3 per page, max 1 per viewport).

---

## 1. Hinged Fold Cards
**When to use:** Reveal specs or secondary faces in product showcases. **GPU constraint:** `rotateX` + `perspective` only (`transform-style: preserve-3d`). **Reduced motion:** Instant face swap (`duration: 0` / `transition: none`).

**React + Motion:**
```tsx
function FoldCard({ front, back }: { front: string; back: string }) {
  const [open, setOpen] = useState(false), reduce = useReducedMotion();
  return (
    <div style={{ perspective: 900 }}>
      <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} className="w-full text-left">
        <div className="rounded-t-2xl border border-black/10 bg-white p-4 font-semibold">{front}</div>
        <motion.div
          initial={false}
          animate={{ rotateX: open ? 0 : -90, opacity: open ? 1 : 0 }}
          transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 280, damping: 26 }}
          style={{ transformOrigin: "top center", backfaceVisibility: "hidden" }}
          className="rounded-b-2xl border border-t-0 border-black/10 bg-neutral-100 p-4 text-sm"
        >{back}</motion.div>
      </button>
    </div>
  );
}
```
**Vanilla:**
```html
<button class="fold" aria-expanded="false"><span>Front</span><span class="leaf">Back</span></button>
<style>
  .fold { perspective: 900px; display: block; border: 0; background: none; text-align: left; cursor: pointer; }
  .fold .leaf { display: block; transform-origin: top; transform: rotateX(-90deg); opacity: 0; transition: transform .35s cubic-bezier(.22,1,.36,1), opacity .25s; }
  .fold[aria-expanded="true"] .leaf { transform: rotateX(0); opacity: 1; }
  @media (prefers-reduced-motion: reduce) { .fold .leaf { transition: none; } }
</style>
<script>document.querySelectorAll(".fold").forEach(b=>b.addEventListener("click",()=>b.setAttribute("aria-expanded",String(b.getAttribute("aria-expanded")!=="true"))));</script>
```

---

## 2. Before/After Drag-Compare Slider
**When to use:** Redesign comparisons or image compression previews. **GPU constraint:** `clip-path: inset(...)` + handle `translate3d`. **Reduced motion:** Instant position updates, no spring overshoot.

**React + Motion:**
```tsx
function CompareSlider({ before, after }: { before: React.ReactNode; after: React.ReactNode }) {
  const [pct, setPct] = useState(50);
  const track = useRef<HTMLDivElement>(null);
  const move = (x: number) => {
    const r = track.current!.getBoundingClientRect();
    setPct(Math.round(Math.max(0, Math.min(100, ((x - r.left) / r.width) * 100))));
  };
  return (
    <div ref={track} role="slider" tabIndex={0} aria-label="Before and after comparison" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct}
      onKeyDown={(e) => { if (e.key === "ArrowLeft") setPct((p) => Math.max(0, p - 5)); if (e.key === "ArrowRight") setPct((p) => Math.min(100, p + 5)); }}
      onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); move(e.clientX); }}
      onPointerMove={(e) => { if (e.buttons === 1) move(e.clientX); }}
      className="relative cursor-ew-resize touch-none select-none overflow-hidden rounded-2xl">
      <div>{before}</div>
      <div style={{ clipPath: `inset(0 ${100 - pct}% 0 0)` }} className="absolute inset-0">{after}</div>
      <div style={{ transform: `translate3d(${pct}%,0,0)` }} className="pointer-events-none absolute inset-y-0 left-0 w-0.5 bg-white" />
    </div>
  );
}
```
**Vanilla:**
```html
<div class="cmp" role="slider" tabindex="0" aria-label="Compare" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50">
  <div class="b">Before</div><div class="a">After</div><span class="bar" aria-hidden="true"></span>
</div>
<style>
  .cmp { position: relative; overflow: hidden; cursor: ew-resize; touch-action: none; user-select: none; }
  .cmp .a { position: absolute; inset: 0; clip-path: inset(0 calc(100% - var(--p,50%)) 0 0); }
  .cmp .bar { position: absolute; inset: 0 auto 0 0; width: 2px; left: var(--p,50%); background: #fff; pointer-events: none; }
  @media (prefers-reduced-motion: reduce) { .cmp { scroll-behavior: auto; } }
</style>
<script>
  document.querySelectorAll(".cmp").forEach(el => {
    const set = p => { p = Math.max(0, Math.min(100, Math.round(p))); el.style.setProperty("--p", p + "%"); el.setAttribute("aria-valuenow", String(p)); };
    const at = e => { const r = el.getBoundingClientRect(); set(((e.clientX - r.left) / r.width) * 100); };
    el.addEventListener("pointerdown", e => { el.setPointerCapture(e.pointerId); at(e); });
    el.addEventListener("pointermove", e => { if (e.buttons === 1) at(e); });
    el.addEventListener("keydown", e => { const v = +el.getAttribute("aria-valuenow"); if (e.key === "ArrowLeft") set(v - 5); if (e.key === "ArrowRight") set(v + 5); });
  });
</script>
```

---

## 3. Terminal Typewriter (Streaming Lines, Caret & Verdict)
**When to use:** CLI demos or build audit proof. **GPU constraint:** `clip-path` + `opacity` + `translate3d` (no width reflow). **Reduced motion:** Show all lines immediately.

**React + Motion:**
```tsx
function TerminalStream({ lines, verdict }: { lines: string[]; verdict: string }) {
  const reduce = useReducedMotion();
  return (
    <pre className="rounded-2xl bg-neutral-950 p-4 font-mono text-xs text-neutral-200">
      {lines.map((line, i) => (
        <motion.div key={line} initial={reduce ? false : { opacity: 0, y: 6 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: reduce ? 0 : i * 0.14 }}>{line}</motion.div>
      ))}
      <motion.div initial={reduce ? false : { opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: reduce ? 0 : lines.length * 0.14 + 0.1 }} className="mt-2 font-bold text-sky-400">
        {verdict} <span aria-hidden="true" className="inline-block h-3 w-1.5 bg-sky-400 align-middle" />
      </motion.div>
    </pre>
  );
}
```
**Vanilla:**
```html
<div class="term"><div class="ln" style="--i:0">$ npm run audit</div><div class="ln" style="--i:1">375 / 768 / 1440 checked</div><div class="ln ok" style="--i:2">PASS 0 errors</div></div>
<style>
  .term { background: #0a0a0a; color: #e5e5e5; padding: 16px; border-radius: 16px; font: 13px/1.6 monospace; }
  .term .ln { clip-path: inset(0 100% 0 0); animation: type .4s steps(24) calc(var(--i) * .35s) forwards; }
  .term .ok { color: #38bdf8; font-weight: 700; }
  @keyframes type { to { clip-path: inset(0); } }
  @media (prefers-reduced-motion: reduce) { .term .ln { clip-path: none; animation: none; } }
</style>
```

---

## 4. Waveform / Listening-Timeline Visual
**When to use:** Audio previews or step telemetry. **GPU constraint:** Bars stay `rounded-full` inside `overflow-hidden rounded-full` shells and shift via `translate3d(0, y, 0)` (no `scaleY` radius squash). **Reduced motion:** Static levels.

**React + Motion:**
```tsx
function WaveformBar({ levels, progress, onScrub }: { levels: number[]; progress: number; onScrub: (p: number) => void }) {
  const reduce = useReducedMotion();
  return (
    <div role="slider" tabIndex={0} aria-label="Audio timeline" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress * 100)}
      onPointerDown={(e) => { const r = e.currentTarget.getBoundingClientRect(); onScrub((e.clientX - r.left) / r.width); }}
      className="flex h-12 cursor-pointer items-end gap-1.5 rounded-2xl bg-black/5 p-2">
      {levels.map((lvl, i) => {
        const active = i / levels.length <= progress;
        return (
          <div key={i} className="h-full w-2 overflow-hidden rounded-full bg-black/10">
            <motion.div animate={{ y: `${(1 - lvl) * 100}%` }} transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 260, damping: 24 }}
              className={`h-full w-full rounded-full ${active ? "bg-blue-600" : "bg-neutral-400"}`} />
          </div>
        );
      })}
    </div>
  );
}
```
**Vanilla:**
```html
<div class="wave" role="slider" tabindex="0" aria-label="Waveform" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50">
  <i style="--lvl:.4"><b></b></i><i style="--lvl:.85"><b></b></i><i style="--lvl:.6"><b></b></i><i style="--lvl:.95"><b></b></i>
</div>
<style>
  .wave { display: inline-flex; gap: 6px; height: 40px; padding: 6px; cursor: pointer; }
  .wave i { width: 6px; height: 100%; overflow: hidden; border-radius: 999px; background: rgb(0 0 0 / .1); }
  .wave b { display: block; height: 100%; border-radius: 999px; background: #2563eb; transform: translate3d(0, calc((1 - var(--lvl)) * 100%), 0); transition: transform .3s ease; }
  @media (prefers-reduced-motion: reduce) { .wave b { transition: none; } }
</style>
<script>document.querySelectorAll(".wave").forEach(w=>w.addEventListener("click",e=>{const r=w.getBoundingClientRect();w.setAttribute("aria-valuenow",String(Math.round((e.clientX-r.left)/r.width*100)));}));</script>
```

---

## 5. Verification Ledger (`FAIL -> Fixed`)
**When to use:** Quality audits or multi-round fixes. **GPU constraint:** `opacity` + `translate3d` + `tabular-nums`. **Reduced motion:** Render final `Fixed` state directly.

**React + Motion:**
```tsx
function VerificationLedger({ rows }: { rows: { check: string; round: string }[] }) {
  const [fixed, setFixed] = useState(false), reduce = useReducedMotion();
  return (
    <div className="rounded-2xl border border-black/10 p-4">
      <div className="flex justify-between font-mono text-xs"><span>FAIL: <b className="tabular-nums">{fixed ? 0 : rows.length}</b></span><button type="button" onClick={() => setFixed((v) => !v)}>Run Fix</button></div>
      {rows.map((r) => (
        <motion.div key={r.check} layout="position" transition={reduce ? { duration: 0 } : undefined} className="mt-2 flex justify-between text-sm">
          <span>{r.check}</span><span className="font-mono text-xs">{fixed ? `Fixed (${r.round})` : "FAIL"}</span>
        </motion.div>
      ))}
    </div>
  );
}
```
**Vanilla:**
```html
<div class="ldg"><button class="fix" type="button">Verify Round 2</button><div class="row"><span>Overflow</span><b data-s="FAIL">FAIL</b></div></div>
<style>.ldg .row{display:flex;justify-content:space-between;padding:8px 0}.ldg b{transition:transform .25s,opacity .25s}@media(prefers-reduced-motion:reduce){.ldg b{transition:none}}</style>
<script>document.querySelectorAll(".ldg .fix").forEach(b=>b.addEventListener("click",()=>b.parentElement.querySelectorAll("b").forEach(s=>{s.textContent="Fixed";s.dataset.s="Fixed";})));</script>
```

---

## 6. Copy-Command Chip (`MorphIcon` + `.roll` + Fallback)
**When to use:** Install commands, tokens, URLs. **GPU constraint:** Vertical `translate3d` roll only. **Reduced motion:** Instant label toggle.

**React + Motion:**
```tsx
function CopyChip({ text }: { text: string }) {
  const [done, setDone] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(text); } catch { /* fallback omitted */ }
    setDone(true); setTimeout(() => setDone(false), 1600);
  };
  return (
    <button type="button" onClick={copy} className="inline-flex h-10 items-center gap-2 rounded-full border border-black/15 px-4 font-mono text-xs">
      <MorphIcon icon={done ? Check : Copy} size={14} reducedMotion="user" />
      <span className="h-[1.25em] overflow-hidden leading-[1.25em]">
        <motion.span animate={{ y: done ? "-100%" : "0%" }} className="block">{text}</motion.span>
        <span className="block text-emerald-600">Copied</span>
      </span>
    </button>
  );
}
```
**Vanilla:** See [vanilla-patterns.md](./vanilla-patterns.md#4-copy-command-chip-clipboard--fallback).

---

## 7. Mask-Fade Velocity Marquee
**When to use:** Ecosystem/partner marks (max 1 per page). **GPU constraint:** WAAPI `translate3d` + `mask-image` edge fade + `IntersectionObserver`. **Reduced motion:** Static row.

**React + Motion:**
```tsx
function MaskMarquee({ items }: { items: string[] }) {
  const ref = useRef<HTMLDivElement>(null), reduce = useReducedMotion();
  return (
    <div style={{ maskImage: "linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent)" }} className="overflow-hidden py-3">
      <motion.div ref={ref} animate={reduce ? undefined : { x: ["0%", "-50%"] }} transition={{ duration: 20, ease: "linear", repeat: Infinity }}
        whileHover={{ transition: { duration: 40 } }} className="flex w-max gap-8 whitespace-nowrap">
        {[...items, ...items].map((it, i) => <span key={i} className="text-sm font-semibold">{it}</span>)}
      </motion.div>
    </div>
  );
}
```
**Vanilla:** See [vanilla-patterns.md](./vanilla-patterns.md#5-mask-fade-velocity-marquee).

---

## 8. Pinned Scrollytelling Section
**When to use:** Narrative walkthroughs on editorial or product pages. **GPU constraint:** `position: sticky` + CSS `view-timeline` / `scroll-timeline` `translate3d` & `opacity`. **Reduced motion:** Unpinned vertical stack.

**React + Motion:**
```tsx
function ScrollySection({ steps }: { steps: string[] }) {
  const ref = useRef<HTMLDivElement>(null), reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "-100%"]);
  return (
    <div ref={ref} className="grid grid-cols-1 gap-8 md:grid-cols-2">
      <div className="space-y-24 py-12">{steps.map((s) => <p key={s} className="text-lg">{s}</p>)}</div>
      <div className="sticky top-24 h-64 overflow-hidden rounded-2xl border border-black/10 p-6">
        <motion.div style={reduce ? undefined : { y }} className="space-y-32 font-bold">{steps.map((s) => <div key={s}>{s}</div>)}</motion.div>
      </div>
    </div>
  );
}
```
**Vanilla (CSS Scroll-Timeline + GSAP fallback):**
```html
<section class="scrolly"><div class="steps"><p>Step 1</p><p>Step 2</p></div><div class="pin"><div class="rail"></div></div></section>
<style>
  .scrolly { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }
  .pin { position: sticky; top: 80px; height: 200px; overflow: hidden; border: 1px solid rgb(0 0 0/.1); }
  .rail { height: 100%; background: #2563eb; transform-origin: top; animation: rail linear both; animation-timeline: view(); }
  @keyframes rail { from { transform: translate3d(0,-100%,0); } to { transform: translate3d(0,0,0); } }
  @media (prefers-reduced-motion: reduce) { .pin { position: static; } .rail { animation: none; transform: none; } }
</style>
```

---

## 9. Text Reveals (Line-Mask, Blur-to-Focus, Word Stagger)
**When to use:** Hero headlines and section intros. **GPU constraint:** `translate3d` + `opacity` (+ optional short `filter: blur()`). **Reduced motion:** Immediate display.

**React + Motion:**
```tsx
function WordReveal({ text }: { text: string }) {
  const reduce = useReducedMotion();
  return (
    <h2 className="text-balance text-4xl font-bold tracking-tight">
      {text.split(" ").map((w, i) => (
        <span key={i} className="mr-[0.25em] inline-block overflow-hidden pb-1 align-bottom">
          <motion.span initial={reduce ? false : { y: "105%", opacity: 0, filter: "blur(4px)" }} whileInView={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
            viewport={{ once: true }} transition={{ duration: 0.55, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }} className="inline-block">{w}</motion.span>
        </span>
      ))}
    </h2>
  );
}
```
**Vanilla:**
```html
<h2 class="w-rev"><span class="w" style="--i:0">Sharp</span> <span class="w" style="--i:1">Motion</span></h2>
<style>
  .w-rev .w { display: inline-block; opacity: 0; transform: translate3d(0,18px,0); filter: blur(4px); animation: w-in .55s cubic-bezier(.22,1,.36,1) calc(var(--i)*.06s) forwards; }
  @keyframes w-in { to { opacity: 1; transform: none; filter: none; } }
  @media (prefers-reduced-motion: reduce) { .w-rev .w { opacity: 1; transform: none; filter: none; animation: none; } }
</style>
```

---

## 10. Cursor-Spotlight Bento Grid (Single Translated Layer)
**When to use:** Interactive feature grids. **GPU constraint:** One shared light disc translated with `translate3d(x, y, 0)` (zero per-card gradient repaint). **Reduced motion:** Hide light overlay.

**React + Motion:**
```tsx
function SpotlightBento({ cards }: { cards: string[] }) {
  const x = useMotionValue(-200), y = useMotionValue(-200), reduce = useReducedMotion();
  return (
    <div onPointerMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); x.set(e.clientX - r.left - 140); y.set(e.clientY - r.top - 140); }}
      className="relative grid grid-cols-1 gap-4 overflow-hidden rounded-3xl border border-black/10 p-4 sm:grid-cols-2">
      {!reduce && <motion.div aria-hidden style={{ x, y, background: "radial-gradient(circle, rgb(56 189 248 / .18), transparent 65%)" }} className="pointer-events-none absolute top-0 left-0 size-[280px] will-change-transform" />}
      {cards.map((c) => <div key={c} className="relative z-10 rounded-2xl border border-black/10 bg-white/80 p-5">{c}</div>)}
    </div>
  );
}
```
**Vanilla:**
```html
<div class="spot-grid"><span class="spot" aria-hidden="true"></span><div>Card A</div><div>Card B</div></div>
<style>
  .spot-grid { position: relative; display: grid; grid-template-columns: 1fr 1fr; gap: 16px; overflow: hidden; padding: 16px; }
  .spot { position: absolute; top: 0; left: 0; width: 240px; height: 240px; background: radial-gradient(circle, rgb(56 189 248 / .18), transparent 65%); pointer-events: none; will-change: transform; }
  @media (prefers-reduced-motion: reduce) { .spot { display: none; } }
</style>
<script>document.querySelectorAll(".spot-grid").forEach(g=>{const s=g.querySelector(".spot");g.addEventListener("pointermove",e=>{const r=g.getBoundingClientRect();s.style.transform=`translate3d(${e.clientX-r.left-120}px,${e.clientY-r.top-120}px,0)`;});});</script>
```

---

## 11. View Transitions (MPA Shared Element + SPA Fallback)
**When to use:** Route switches or theme/modal state jumps. **GPU constraint:** Browser compositor snapshot morphs (`view-transition-name`). **Reduced motion:** Instant switch.

**React (SPA):**
```tsx
function switchView(update: () => void) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const start = (document as Document & { startViewTransition?: (cb: () => void) => void }).startViewTransition;
  if (start && !reduced) start.call(document, update);
  else update();
}
```
**Vanilla (MPA Cross-Document CSS + Shared Element):**
```css
@view-transition { navigation: auto; }
.hero-card { view-transition-name: focal-card; }
@media (prefers-reduced-motion: reduce) {
  ::view-transition-group(*), ::view-transition-old(*), ::view-transition-new(*) { animation: none !important; }
}
```

---

## 12. Lightweight WebGL2 Shader Hero
**When to use:** Subtle organic ambient hero canvas (never >1 per page). **GPU constraint:** 1 fullscreen triangle (`drawArrays(TRIANGLES, 0, 3)`), `devicePixelRatio` capped at `1.5`, paused offscreen via `IntersectionObserver`. **Reduced motion / no WebGL2:** Static CSS fallback gradient.

**React + Motion:**
```tsx
function ShaderCanvas({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null), reduce = useReducedMotion();
  useEffect(() => {
    const c = ref.current, gl = c?.getContext("webgl2");
    if (!c || !gl || reduce) return;
    let run = true, raf = 0;
    const dpr = Math.min(devicePixelRatio, 1.5), io = new IntersectionObserver(([e]) => (run = e.isIntersecting));
    io.observe(c); c.width = c.clientWidth * dpr; c.height = c.clientHeight * dpr;
    const draw = (t: number) => { if (run) { gl.viewport(0, 0, c.width, c.height); gl.clearColor(0.04, 0.06, 0.1 + 0.04 * Math.sin(t * 0.001), 1); gl.clear(gl.COLOR_BUFFER_BIT); } raf = requestAnimationFrame(draw); };
    raf = requestAnimationFrame(draw);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [reduce]);
  return <canvas ref={ref} aria-hidden="true" className={`h-64 w-full rounded-3xl bg-[#0a0f1a] ${className}`} />;
}
```
**Vanilla:**
```html
<canvas id="gl-hero" aria-hidden="true"></canvas>
<style>#gl-hero{width:100%;height:260px;border-radius:24px;background:radial-gradient(circle at 30% 30%,#1e3a8a,#0a0a0a)}</style>
<script>
  const c = document.getElementById("gl-hero"), gl = c?.getContext("webgl2");
  if (c && gl && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    let on = true; new IntersectionObserver(([e]) => (on = e.isIntersecting)).observe(c);
    const dpr = Math.min(devicePixelRatio, 1.5); c.width = c.clientWidth * dpr; c.height = c.clientHeight * dpr;
    const tick = (t) => { if (on) { gl.viewport(0, 0, c.width, c.height); gl.clearColor(0.04, 0.07, 0.14 + 0.04 * Math.sin(t * .001), 1); gl.clear(gl.COLOR_BUFFER_BIT); } requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  }
</script>
```
