# Automated Playwright Audit Workflow (`scripts/audit.mjs`)

Run the browser audit after every build or UI edit — **max 3 fix/re-run rounds** before reporting.

## 1. Run Command

Start the local dev/preview server first, then run against the live URL:

```bash
node scripts/audit.mjs http://127.0.0.1:5173/
```

Optional: pass `--json` for raw JSON only (`node scripts/audit.mjs http://127.0.0.1:5173/ --json`).
Requires Node 22+ and `playwright` (or `playwright-core` with Chrome/Edge installed).

## 2. What It Checks (at `375`, `768`, `1440`)

- **HTTP & Runtime:** HTTP status `>= 400`, console errors, uncaught page errors -> `FAIL`
- **Horizontal Overflow:** `scrollWidth > innerWidth` -> `FAIL`
- **Edge Bleed:** Visible text bounding box within `12px` of viewport left/right edges -> `WARN`
- **Uneven Margins:** Main container left vs right viewport delta `> 16px` -> `WARN`
- **Vertical Blank Gaps:** Gap `> 320px` between consecutive visible sections -> `WARN`
- **Images:** `<img>` missing `width`, `height`, or `alt` -> `FAIL`
- **Dead Controls:** `<a href="#">` or `<button>` without click/submit/aria-controls/form role -> `FAIL`
- **Motion Traps:** `transition: all`, animated `width`/`height`/`box-shadow`, or hover `font-weight` shift -> `FAIL`
- **Forbidden Tokens:** `Sparkles`, `WandSparkles`, or Unicode emojis in visible DOM -> `FAIL`

## 3. Agent Loop (Max 3 Rounds)

1. Run `node scripts/audit.mjs <url>`.
2. If exit code is `1` (`FAIL` present) or actionable `WARN` items appear, read the exact JSON selectors/messages.
3. Fix root causes in CSS/components (never mask errors), rebuild, and re-run.
4. After passing (`0 FAIL`, exit code `0`) or reaching 3 rounds, summarize results per Rule 9.
