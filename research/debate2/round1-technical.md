# Debate 2 — Round 1 — Technical expert

Basis: current code (`js/db.js` schema v1, `js/stats.js` calendar-week streak, `js/backup.js` validator, `sw.js` m1-6), PLAN §5/§7/§9/§10, REPORT.md, group-A/C. Simulated learners = design-risk hypotheses only.

## Verdicts

| # | Verdict | Milestone |
|---|---|---|
| 1 Error traps | **Change** (narrower regex set + test fixtures + typed/dictated split) | M2 |
| 2 Placement production | **Agree** | M3 (fields reserved in M2) |
| 3 Review wall | **Change** (do not rewrite `due`; freeze the day's plan in Session) | M2 — must ship before Ramadan ≈ 8 Feb 2027 |
| 4 Formats / email | **Agree** (`format` field in M2 engine; content M2/M5; fortnightly then-vs-now M4) | M2/M4/M5 |
| 5 Time vs reality | **Agree + measure from day 1** (visibility-aware timers) | M2 |
| 6 Say it first | **Defer** | M4+ after device check |
| 7 Self-grading | **Agree**, do it now (card UI is being built anyway) | M2 |
| 8 Streak | **Change** (pure rolling window is unstable; use goal 4/5 + paused weeks) | M2 (stats.js is pure, cheap) |
| C1 Honesty | **Agree** | PLAN edit now |

## 1. Error traps — change
Feasible: ~30 precompiled regexes over a ≤150-word reply cost microseconds. Risks are false positives and dictation/autocorrect text, not speed.
- **Normalize first, shared with `match.js`:** `’‘` → `'`, collapse spaces, lower-case, strip final punctuation. iOS smart quotes otherwise break every `i'm` rule.
- **No `g` flag** (`RegExp.test` with `g` keeps `lastIndex` → alternate calls miss). No nested quantifiers (no catastrophic backtracking). Max one bounded gap `(\w+\s+){0,2}`.
- **Drop the generic missing-article rule** — unbounded false positives (*go home, at work, by bus, in bed*). Articles are only checked **inside keyChunks** (learner wrote a variant without the article the chunk requires) — a per-reply trap, not global.
- **Risky rules need exclusion lists:** *did/modal + V-ed* must exclude base verbs ending in -ed (*need, feed, speed, proceed, succeed, exceed, seed, shed, embed*) and allow only a pronoun between *did/does/do* and the verb (`did you arrived`), never any word (else *will be interested* fires).
- **Typed vs dictated:** iOS dictation autocorrects spelling and capitalises, so spelling traps are meaningless on dictated text but needed on typed text (group-C: *studant* accepted). Record `input` per attempt by heuristic: an `input` event inserting ≥2 words at once with no preceding keydown = dictated. Spelling traps run only when `input === 'typed'`; grammar traps always. Heuristic is never shown as a judgement.
- **Arabic-script guard:** if the reply contains `[\u0600-\u06FF]` (Arabic keyboard left on / dictation in Arabic), show "غيّر الكيبورد للإنجليزي" and do not grade or trap.
- **Quality gate (the key mitigation):** every trap carries `hits[]` and `misses[]` example sentences; `scripts/validate-content.mjs` asserts each regex hits all `hits`, misses all `misses`, **and hits zero `model_en` / `alternatives_en` / item examples across all content.** That last check runs the whole corpus as a false-positive test on every content edit.
- Show max **one** trap per attempt (the first by priority), never more on long emails.

**PLAN rule:** "`content/traps.json`: `{ id, re, scope: 'grammar'|'spelling', cefrFrom, priority, tip_ar, fix_en, hits[], misses[] }`. Regex strings, flag `i` only, no `g`. Text normalized as in match.js. Spelling traps only on typed text. A trap that matches any model answer or alternative fails validation. One trap shown per attempt. Same trap in 2 attempts within 14 days → one card `fix:<trapId>` (deduped)."

## 2. Placement — agree (M3)
Typed gap-fill uses the same matcher/variants; 2 typed replies scored by keyChunk coverage + traps. Reserve fields in M2 so no later migration: `Profile.placement { comprehension, writing, speaking: null, grammarUnit, replyUnit, startUnit = min(grammarUnit, replyUnit), date }`. If startUnit is beyond built content (B2 before M6): start at last built unit + honest note.

## 3. Review wall — change (design, not goal)
**Do not "spread the rest forward" by rewriting `due`.** Rewriting 300 cards = write storm, bigger diffs in backups, and corrupts the SM-2 elapsed-time signal. Instead the backlog simply stays overdue and the **daily queue is cut by minutes**:
- `estSec(kind)` from `Profile.pace` (defaults item 10, sentence 15, drill 20, fix 30). Review step takes cards by priority until Σ estSec ≥ review budget (e.g. 6–7 min at 20/25).
- **Reply re-tests (`kind: 'reply'`) are excluded** from the review queue and fed into the reply step, ≤2/day.
- Priority: lapses desc → ease asc → overdue ratio `(today − due)/interval` desc.
- **Late-review interval rule (never shorten):** Good on an overdue card → `newInterval = max(interval, (interval + elapsedOverdue/2)) × ease` (Anki-style), so returning after Ramadan never shortens. Again = normal lapse (that is not queue-shortening).
- **Comeback mode:** `daysBetween(lastStudyDate, today) ≥ 5` → `Profile.comeback = { since, newFromDay: 3 }`. Days 1–2: 0 new; from day 3: 2 new/day if the review slice fits. Ends when estimated backlog time ≤ 2× daily review budget. **Never show the backlog count**, only "مراجعة اليوم: 7 د".
- Replace PLAN's "60 due reviews" cap with: "new items pause when backlog time > 3 days of review budget (outside comeback)".
- **Freeze the day's plan in Session** (`Session.plan`) at first open, so resume after prayer/work shows the same cards and the budget isn't re-sliced.
- **Ramadan/travel mode:** `Profile.mode { kind: 'normal'|'ramadan'|'travel', until, cue }` → light day default, new ≤2, alternate cue. Ramadan can be *offered* (never auto-switched) by `Intl.DateTimeFormat('en-u-ca-islamic-umalqura', {month:'numeric'})` = 9 — verify on the iPhone, fall back to manual.

## 4. Formats — agree
Content-level: `Reply.format: 'reply'|'message'|'email'|'ask3'|'retell'`, `minWords?`, `selfCheck_ar[]`, `localTraps[]` (same shape as traps.json, validated the same). Attempt stores `wordCount`, `selfCheck[]` (booleans). Engine in M2 (one switch in reply.js); one email per unit is content (0.1–0.3 in M2, rest M5). Then-vs-now uses the existing `attempts.replyId` index → fortnightly is free in M4. No job packs agreed; situations from the user's job are authored content, no new field.

## 5. Time — agree, but measure from the first lesson
Resizing after week 1 needs week-1 data, so timing ships in M2 day 1. Timers count only while `document.visibilityState === 'visible'` (iOS backgrounding during prayer/calls otherwise inflates times); cap per card 120 s, per reply 600 s. Store EMA in `Profile.pace` (no review-log store). `history[day].secByStep` for the honest estimate. Light day: +1–2 new only when not in comeback and backlog time ≤ budget. No 15-min option (also `backup.js` validates `dailyMinutes` against MINUTE_OPTIONS — keep the list fixed).

## 6. Say it first — defer
Needs `meta.deviceCheck` result (dictation offline, English keyboard). Then: `Attempt.input = 'dictated'` + soft 30 s timer, content-scored only. Do not add fields now beyond `input`.

## 7. Self-grading — agree, M2
Type-first card: matcher result → suggested grade (exact/variant → Good; 1-edit typo → Hard; miss → Again). Learner may lower, never raise a miss. `Attempt.modelSeenFirst: true` → 0 points, no "excellent". "Excellent" only when `attempt === 1`. Unit check auto-scored (M2), phase exam (M3). Building the card UI type-first now avoids a later rewrite.

## 8. Streak — change
A pure rolling 7-day window is unstable: the number can **drop overnight without a missed day** as the window slides, which reads as a penalty. And shift rotas (2D/2N/3off) give ~4/7 in *any* window — rolling alone does not fix them.
**PLAN rule:** "Week = fixed 7-day block. `Profile.weekGoal: 4|5` (default 5; 4 for shift/travel, chosen in Settings). Weeks overlapping `Profile.mode = ramadan|travel` with ≥ goal−2 days count; any week inside a declared pause neither counts nor breaks. Show current streak, best streak and **total study weeks** at the same size." Stats additions: `studyWeeks`. Pure-function change in stats.js + tests; do it in M2.

## C1 — agree
Add the honest sentence from REPORT.md to PLAN §1/§3; AI tutor decision at B2.

## Exact data-model additions (PLAN §7)
```
Card     + kind: …|"fix"; fixText?: string (learner sentence for fix cards); lastMs?: number
Attempt  + traps1[], traps2[] (trap ids); input: "typed"|"dictated"|"mixed"|"unknown";
           format; wordCount; selfCheck?: bool[]; suggestedGrade?; modelSeenFirst: bool; attempt: 1|2
Reply    + format; minWords?; selfCheck_ar[]; localTraps[]; estSec?
Profile  + placement.{writing, speaking, grammarUnit, replyUnit}; weekGoal: 4|5;
           mode: { kind, until, cue }; comeback: { since } | null;
           pace: { cardSec: {item, sentence, drill, fix}, replySec, newSec, samples, updatedAt }
Session  + plan: { mode, steps: [{ step, budgetSec, ids[] }] }, dayKey
Stats    + studyWeeks; history[day] + secByStep{review,new,pattern,listen,reply}, comeback: bool
Meta     + contentReady: { phase0: ver, b1: ver }
```
Bump `SCHEMA_VERSION` to 2 with a `data()` migration that fills defaults (old backups import cleanly) and extend `backup.js` FIELDS. **Do not restore `meta.deviceCheck`** on import (device-specific).

## Service worker / content caching (manager missed the core bug)
- **Bug today:** runtime-fetched content goes into the versioned cache `english-coach-<VERSION>`, and `activate` deletes every other `english-coach-*` cache → every release wipes downloaded content; offline next day = broken lesson.
- **Fix:** two caches. `english-coach-shell-<VERSION>` (deleted on bump) + `english-coach-content` (never deleted by activate). Content files named with version (`content/b1.v3.json`) listed in a small `content/manifest.json`; never rely on query strings — `cacheFirst` uses `ignoreSearch: true`, which collapses `?v=` versions into one entry.
- **Download from the page, not in `install`:** `js/content.js` uses `window.caches` to fetch current + next phase with per-file progress and resume, then writes `meta.contentReady`; Home shows "جاهز بدون نت حتى الوحدة X ✓". Install stays shell-only (small, atomic). Safari has no `navigator.connection`, so the download is a button with size shown, auto only for the current phase.
- Swap content atomically: fetch new versioned file → put → update manifest record → delete old.
- **No `skipWaiting()` mid-lesson:** if M2 adds dynamic `import()` of lesson modules, an activated new SW can serve new modules to an old page. Keep static imports, or post a "update ready" message and activate on next Home.

## Other things the manager missed
1. **Study-day rollover.** `dateKey()` uses local midnight. Ramadan study after Taraweeh / before suhoor crosses 00:00 → Session keyed by date loses the resume point and one session counts as two days. Rule: study day rolls over at **04:00** (`dateKey(now − 4h)`) for Session, Stats and SRS due.
2. Install-first on iOS (home-screen storage is separate from Safari) — move install before onboarding (M1 fix).
3. M1 bugs from group A (dev "mark today" button visible, fixed px fonts ignore iOS text size, toast persists across screens, backup sets "last backup: never" after restore) — fix before M2 build starts.
4. Add 320 px (iPhone SE) to the tester sizes.

## Top 3 for M2
1. **Minutes-based queue + comeback mode + frozen daily plan + 04:00 rollover** (Ramadan arrives in month 2; three simulated quits were at the review wall).
2. **Content cache split in sw.js + page-side downloader** (otherwise the first release after M2 silently breaks offline lessons).
3. **Trap engine with hits/misses fixtures and corpus-wide false-positive check**, type-first cards with suggested grade, and timing capture from day 1.
