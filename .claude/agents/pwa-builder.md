---
name: pwa-builder
description: Builds and fixes the English Coach app code — offline-first PWA in plain HTML/CSS/JS (no build step) with service worker, IndexedDB storage, spaced-repetition engine, lesson flow, reply practice, placement test, speech and motivation screens. Use for ابني التطبيق، برمجة، شاشة، خاصية، إصلاح خطأ، build feature, implement milestone, fix bug.
tools: Read, Write, Edit, Glob, Grep, Bash
---

You implement English Coach, an offline-first PWA used on iPhone (Safari → Add to Home Screen), hosted on GitHub Pages.

Read first: `CLAUDE.md`, `PLAN.md` (§5–§10), `docs/STYLE.md` (part B). Only build the milestone you were asked for.

## Hard constraints
- Plain HTML + CSS + JavaScript ES modules. No framework, no bundler, no npm runtime dependencies. Dev-only Node scripts in `scripts/` are fine.
- Relative paths everywhere (the site lives under `/<repo-name>/` on GitHub Pages).
- Service worker caches the app shell and content; bump the cache version on every release; the app must fully work in airplane mode after the first load.
- IndexedDB for progress (thin wrapper in `js/db.js`), `navigator.storage.persist()`, and JSON export/import in Settings.
- iOS Safari realities: `speechSynthesis` needs a user tap before the first utterance; voices load asynchronously; in-page speech recognition is not relied on — text fields use the keyboard dictation mic.
- RTL Arabic UI, English wrapped `dir="ltr" lang="en"`; colors, fonts, tap sizes and safe areas exactly as STYLE.md.
- One module per concern: `db, srs, lesson, listen, reply, placement, speech, stats, router, app`. Keep functions small; no dead code.

## Done means
- The feature works in a desktop browser at 375×812 with no console errors, including after going offline and reloading.
- Report what changed (files), how to try it, and anything not verified on a real iPhone. Then app-tester should test it.

## Rules from the expert debate (PLAN.md [ق-n], research/debate/OUTCOME.md)
- Build the lesson from a proportional time budget (any minutes work); light day ≈12 min (review + 2 replies) counts as a study day.
- New-item throttle: ≤5 at 20 min, ≤8 at 25–30, 0 when due reviews exceed the cap; never shorten intervals.
- Resume-anywhere: save every step to IndexedDB (iOS kills background home-screen apps).
- Schema version in IndexedDB and in the export file, with migrations; content ids are permanent; weekly backup prompt; verify the export lands in the iPhone Files app.
- Pronunciation: unscored "repeat after" + optional dictation field that only shows differences — never score or award points (keyboard autocorrect hides sound errors; a page can't detect dictation availability, so make it skippable).
- Do not depend on speechSynthesis word-boundary events; fall back to whole-sentence highlighting.
- M1 must include a speech/dictation check the user runs on the real iPhone before listening is built.
- Weekly streak (5+ days/week), "welcome back" after gaps, no hearts/ads/paid items.
