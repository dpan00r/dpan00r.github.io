# Rounds

Ledger. One entry per round. Measured numbers come from a command and say so.

## Round 0 — harness
- Start 2026-11-13 23:28. Screenshot preset: 1440x900 (S01-S03), 390x844 (S04). agent-browser sessions `cook-refs`, `cook-site`.
- Refs: cook/refs/R01-sammy-desktop.png, R02-emil-desktop.png. Tokens mined from sammy's CSS: bg #fffbef, ink #171717, body #4b5563, primary #0f47b6, Inter, 14px/1.625, rail 8rem at left 3rem, column 36rem, reading window 5rem with bottom mask, 3px scrollbar.
- Harness: no subagent tool in this session, so scores below are self-scored, not fresh-context critics. Stated everywhere it matters.

## Round 1 — first complete build
Time: 23:28 to 23:41 (13 min).

Built: centered rail+column grid (board reads as one centered composition), 4 anchored sections, violet tokens, recently-read window with mask and thin scrollbar, load stagger, scrollspy, mobile sticky strip.

Changed after first look:
- reading list: removed the 0.55 opacity on the panel. Measured contrast of muted text at 0.55 was about 2.1:1. Now color-only quietness, 4.51:1.
- numbers 9px to 11px, "recently read" 10px to 11px (detector floor).
- column 36rem to 34rem, about 72ch measure.
- removed below-fold scroll reveal: it hid content from full-page capture and added nothing here.
- scrollspy: clicked section stays active until the visitor scrolls by hand (wheel/touch/key).
- worst case: long unbroken email overflowed 165px at 390 wide; `overflow-wrap: anywhere` fixed it, measured overflowX 0.

Measured:
- overflowX 0 at 390x844 and 1440x900.
- contrast: body 7.30, violet 6.43, muted 4.51, ink 17.33 on #fffbef (node script).
- impeccable detect: 10 findings to 3, the 3 remaining are intentional: Inter (reference face), flat type hierarchy (reference language, hierarchy by weight/color), cream palette (brief).
- reading list scroll: clientHeight 82, scrollHeight 328 (scrolls).
- motion: 420ms rise, 45ms stagger, measured from document.getAnimations() (delays 40/60/105/150/195/240/320ms); no console errors.
- touch: viewport-fit=cover added so env(safe-area-inset-*) applies on iOS; mobile rail 60px, hairline separator.

Scores (self-scored, calibrated: none yet): composition 92, type 94, color 96, spacing 93, motion 8/10. All below the 99.9 / 9 bar.

Open / below bar:
- no independent critics, no user estimate yet.
- name and content still sammy's placeholders.
- violet hex is my pick, user has their own.
- no dark mode (not requested), no page for individual posts.

Best so far: round 2.

## Round 2 — four views, click only
User: "i want sammy, build blog and contact in different views that you cannot just scroll towards the bottom and see the next part but you have to click instead." Time budget 6 min, bar stays 99.9.

Changed:
- sections became mutually exclusive views. JS router keyed on the hash: one `hidden` view at a time, `aria-current="page"`, `document.title` per view, back/forward works, scroll reset to top, no page scroll between views.
- view hand-off: 240ms opacity/6px rise, restarted on every switch; reduced motion unaffected (no animation).
- `role="status"` announces the view name for screen readers.
- no-JS: all views render stacked, so content is never trapped behind a dead click.

Measured: only one section visible after each click (`sami`, `build`, `contact`, `blog`), scrollY 0, document height 900 at 1440x900, overflowX 0 at 390, mobile bar 60px, deep link `#blog` opens blog view, no console errors.

Scores: routing and states verified; composition unchanged from round 1. Still self-scored, still below 99.9: the short views (build, blog, contact) are sparse with placeholder content, and no independent critic has seen it.

## Round 3 — view choreography, every tab
Bar stays 99.9. Budget 5 min.

Bug found and fixed: the round 2 view entrance targeted `.view.view-in`, but sections had no `view` class, so tab switches had no content animation at all. Only the rail animated.

Changed:
- one choreography for every tab: content items in reading order, 240ms opacity plus 6px rise, strong ease-out, 35ms stagger, 40ms base delay. Rail numbers keep their one-time 45ms load stagger and never replay.
- stagger is computed per view from DOM order, so sammy (10 items) runs 40 to 355ms, blog and build (6) 40 to 215ms, contact (4) 40 to 145ms. Same curve and step everywhere.
- re-switching a tab restarts its cascade from zero; the previous view is removed instantly, no exit animation.
- reduced motion removes all view animation, keeps color states.

Measured: `document.getAnimations()` per view returns view-in delays 40/75/110/145/180/215 for blog, sorted; mid-frame still shows the cascade partway through; page height 900, scrollY 0; no console errors.

Honest: 240ms view entrance is within the UI range, but its feel was checked from a mid-frame still and animation timings, not by watching a recording or on a device.

## Decisions
- 2026-11-13 / violet unspecified: #5b3fd9, hover #4a2fc4, soft #e3dcff. One token block to swap.
- 2026-11-13 / nav as in-page sections with scrollspy, not separate pages.
- 2026-11-13 / "15 minutes" treated as first-pass checkpoint; quality bar unchanged.
- 2026-11-13 / no scroll reveal; motion limited to one load stagger and state feedback.

## Round 4 — Astro rewrite (user request)
User: "I already have this site. I want you to rewrite it into Astro that editing for me is easier. UI should remain same. It should feel even more polished and the animations and site should feel 99.9 percent perfect." Time: 20 minutes.

Changed:
- Astro 5 static project: `src/data/site.ts` holds every editable string (rail, bio, socials, reading, work, posts, contact); one component per view; `src/layouts/Base.astro` for the shell and rail; `src/scripts/router.ts` for the hash router. Rail numbers generated from `sections`.
- Removed the load flash: a head script sets `data-view` on `<html>` before first paint, generated `html[data-view="x"] .view:not(#x){display:none}` rules hide the other views. Previously all four views painted, then JS hid three (and a deep link could show the home view first).
- No-JS behavior kept: without the attribute every view renders stacked.
- Router now no longer needs a `hidden` attribute sweep; title/status/aria-current/scroll behavior unchanged. Entrance cascade unchanged (220ms, 28ms step, 20ms base), restart via one reflow read.
- Old static files moved to `legacy/`, untouched.

Measured (agent-browser, same viewport):
- Astro home vs legacy home screenshot diff: 0 different / 738,560 pixels (0%).
- `#think` deep link: data-view=think, only think visible, title "think · daniel", status "think view", hash kept.
- Click to build: data-view=build, only build visible, title updated, scrollY 0, item delays 20/48/76/104ms (h2 then rows), running animation `view-in` 220ms.
- Contact click: only contact visible, overflowX 0, no console errors.
- `npm run build` passes.

Honest: not verified on a real phone or by watching a recording this round; the "more polished" claims are the flash fix and the unchanged-by-design motion, not a measured animation score. Pixel parity covers view 01 at 1280x577 only.
