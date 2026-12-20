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

## Rules from debate 2 (PLAN [ت-n], research/debate2/OUTCOME.md) — mostly M2
- Review budget in minutes (`estSec` per card kind); 60-card cap = flashcards only; reply re-tests in the reply step (≤2/day); never show a raw due count.
- Comeback mode (≥5 days away or backlog > 2× review minutes): order by days-overdue ÷ interval, take what fits, leave the rest due (no due rewriting); overdue recall → interval from real elapsed time, never shorter; new items 1 then 2/day.
- Ramadan/travel/pause modes (offered via Intl islamic-umalqura, not automatic): light-day minutes, ≤2 new, unit doesn't advance, streak protected. Ship before ~8 Feb 2027.
- Study day rolls over at 04:00. Streak = fixed 7-day blocks with `weekGoal` 4|5; protected weeks; never show a bare 0 (best streak + studyWeeks).
- Traps: regex flag `i` only, on normalized text; ≤1 shown per attempt (highlight + tip_ar, no corrected form); spelling traps on typed text only; Arabic script → "switch keyboard". Diff green/grey/amber, ≤2 amber. `scripts/check-traps.mjs` fails a trap that matches any model/alternative.
- Type-first young cards (first 3 reviews or interval <21 d) with suggested grade (can lower, never raise a miss); model before attempt → Again + 0 points; "excellent" only on attempt 1; checks auto-scored.
- Record step times from lesson 1 (visible time only, capped) → offer a resized plan after week 1. Learning log in the backup export. Schema v2 migration with defaults; never import `meta.deviceCheck`.
- Service worker: separate shell cache (per version) and content cache (kept); versioned content file names; page downloads current + next phase with progress; no skipWaiting mid-lesson.
