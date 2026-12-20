# Debate 2 — fixes from the 50-learner simulation (2026-12-20)

Read: `research/simulation/REPORT.md` (combined findings), the group file most relevant to your role in `research/simulation/`, `PLAN.md`, `research/debate/OUTCOME.md` (the 24 decisions already in force), `research/notes/arabic-l1-errors.md`, `research/notes/methods-evidence.md`.

The learners are **AI simulations**, not people — weigh their findings as hypotheses about design risk.

## The manager's starting position (challenge it)
| # | Issue | Manager's position |
|---|---|---|
| 1 | Reply feedback ignores the learner's own errors | **Do now (M2).** Global error-trap list (~30 regex + Arabic tip, from arabic-l1-errors.md) checked on every reply and own sentence; first hit shown in the hint; repeated trap → "fix the sentence" card; per-reply traps added while authoring units. Correct synonyms not flagged. |
| 2 | Placement measures recognition | **Do (M3).** 2 short typed replies scored by matcher + traps; start = lower of grammar and reply; speaking/writing separate; typed gap-fill; estimate shown only after placement; soft "go back a unit?" offer in week 1. |
| 3 | Review wall after gaps | **Do now (M2).** Review budget in minutes; reply re-tests live in the reply step (≤2/day); comeback mode after ≥5 days (fit the slice, most-overdue/weakest first, rest spread forward, 2 new/day from day 3); Ramadan/travel mode. Intervals never shortened. |
| 4 | Same lesson daily, no long writing | **Smaller.** Rotate reply formats (message/email, ask 3 questions, retell); one short email per unit (B1 ~60 words, B2 ~150) with Arabic self-check list; "then vs now" every 2 weeks. **No job packs** — use the user's own job for situations. |
| 5 | Time doesn't match reality | **Smaller.** Measure week-1 step times and resize the lesson; light day includes 1–2 new items when no backlog; estimate shown app-only vs with-listening side by side. **No 15-min option.** |
| 6 | Speaking not trained | **Later.** "Say it first" toggle (dictation first attempt, soft 30 s timer, content-scored only) — after the user's iPhone dictation check. |
| 7 | Self-grading can be gamed | **Smaller.** Type-first item cards with suggested grade (can lower, not raise a miss); unit/phase checks auto-scored; "excellent" only on attempt 1. Keep points (single user, no competition). |
| 8 | Calendar-week streak vs shifts | **Do.** Rolling 7-day window; show best streak and total study weeks. |
| C1 | App can't take writing/speaking to C1 alone | State it honestly in PLAN; AI tutor decision deferred to B2. |

Constraints that stay: offline PWA, no build step, no AI in v1, penalty-free, never score pronunciation, intervals never shortened, Arabic→English production direction, single real user (Gulf Arabic, comprehension A2+/B1, production A2, iPhone, weak internet).

## Your output
Write `research/debate2/round1-<role>.md` (≤ 120 lines): for each of the 9 rows say **agree / change / reject / defer**, with the reason (cite evidence or concrete risk) and the exact rule you'd write into PLAN.md. Then list anything important the manager missed, and your top 3 priorities for M2. Don't edit any other file.
