# Motion Budget & Page Choreography

## Hard Ceiling
- **Max 3 signature effects per page** (from [signature-motion.md](./signature-motion.md)).
- **Max 1 signature effect per viewport** — never stack two competing centerpiece animations on screen simultaneously.
- **Quiet everywhere else:** Non-signature sections use restrained `opacity` + `translate3d(0, 16px, 0)` reveals or stay static so visual hierarchy stays clear.
- **Zero decorative clutter:** Never add ambient infinite loops to informational cards, and ensure every effect degrades cleanly under `prefers-reduced-motion`.

## Page-Type Mapping

| Page Type | Allowed Budget | Recommended Signature Picks | Keep Quiet |
|---|---|---|---|
| **Portfolio / Studio** | 2–3 effects | 1. Text Reveals (Hero) · 2. Hinged Fold Cards or Cursor-Spotlight Bento · 3. Cross-Doc View Transitions | Client logo wall, biography prose, footer |
| **SaaS Landing** | 2–3 effects | 1. Copy-Command Chip or Terminal Typewriter · 2. Before/After Drag-Compare · 3. Mask-Fade Marquee | Pricing matrix text, FAQ items, legal footer |
| **Dashboard / App UI** | 0–1 effect | 1. Verification Ledger (or zero signature effects; micro-state transitions only) | Data tables, filter bars, form inputs |
| **Editorial / Manifesto** | 1–2 effects | 1. Pinned Scrollytelling Section · 2. Text Reveals (Line-Mask) | Footnotes, bylines, article body |
