# Debate outcome — 2026-12-19

Participants: Evidence (source-researcher), Curriculum (curriculum-designer), Technical (pwa-builder), Learner & Motivation (general-purpose). Two rounds. Records: `round1-*.md`, `round2-*.md`. Manager's synthesis below. **Not yet applied to PLAN.md — awaiting the user.**

## Agreed by all four
| # | Decision | Milestone |
|---|---|---|
| 1 | SRS Arabic → English; intervals never shortened; when due reviews exceed the cap, new items pause ("reviews first today") | M2 |
| 2 | Reply in two attempts: write → optional hint (missing key chunks + Arabic tip) → retry → model + differences; "show model now" always available; keyChunks need authored variant spellings; `Attempt` stores text1, text2, hintShown | M2 |
| 3 | Encounters: count only retrieval/production events on author-tagged IDs; authoring target ≥4 SRS reviews + ≥3 later uses (≈8), script-checked at review; stories = separate "exposure" count; shown on item screen only, never a gate | M2 + content |
| 4 | Penalty-free motivation: no hearts, ads, gems, leagues, paid repairs; "welcome back" after a gap, no guilt | M4 |
| 5 | Save a whole story sentence → Arabic→English card hiding the chunk; counts toward new-item limit (max 2/day) | M2 |
| 6 | Placement: objective items set the level, self-rating with anchored examples is secondary; grammar items tagged to the unit that teaches them; estimate shown as a range, recalculated monthly from real pace | M3 |
| 7 | Lesson built from a proportional time budget: any minutes work; onboarding shows the honest time estimate for 20 / 25 / 30 so the learner chooses informed | M2 |
| 8 | **Minimum day ≈ 12 min** (review + 2 replies) keeps the streak | M2 |
| 9 | New-item throttle: ≤5 at 20 min, ≤8 at 25–30, 0 when reviews exceed the cap | M2 |
| 10 | Own sentence: for 2 new chunks/day at 20 min, every new chunk at 25+; matcher checks the chunk is used | M2 |
| 11 | Listening: predict → listen → check → re-listen cycle replaces daily shadowing | M2 |
| 12 | Pronunciation: 1 min on 2–3 brief-tagged target-sound sentences — unscored "repeat after" (normal/slow) → optional dictation field showing what the phone wrote vs the target; **never scored**, one-tap skip (a web page can't detect whether dictation works). Hard-sound list from T1 Arabic-L1 studies | M2 |
| 13 | "Say it again": after M2 (M4), ≤2×/week, same reply from ~7 days earlier (previous unit), typed or spoken, words-per-minute vs last time, framed "faster than last week" | M4 |
| 14 | Unit check: soft gate; unit N checked on day 3 of unit N+1 so items are ≥7 days old; <60% → one "strengthen" review day (weak items boosted, no new); phase exam stays a gate, retake after 3 days with different items | M2/M3 |
| 15 | Outside listening: level-tagged list in content JSON; Bridge/B1 graded podcasts with transcripts first, TED/documentaries from B2; films/series logged as "fun" input minutes (half weight in the input ratio), never vocabulary or level progress | M2 |
| 16 | Two progress displays: level bar + time estimate only from objective delayed checks; separate monthly "then vs now" (first reply beside a current one + retention from a monthly delayed re-test) | M4 |
| 17 | Consolidation (mixed-review) unit every 3–4 units mixing competing patterns; `type: "review"` in unit schema now, content later | schema M1, content M5 |
| 18 | Built-in delayed measurement (spaced reply re-tests) | M2 |
| 19 | Resume-anywhere: every step saved to IndexedDB (iOS kills background apps) | M2 |
| 20 | Cue anchoring at onboarding: fixed slot (e.g. after Fajr or Isha) + guide to set an iOS reminder | M1/M2 |
| 21 | Prove iPhone speech on a real device in M1: voices, first-tap unlock, silent switch, word-boundary events (else highlight per sentence) | M1 |
| 22 | Data versioning (schema version in IndexedDB + export) + migrations; content IDs never change; weekly backup prompt; verify export saves to iPhone Files | M1 |
| 23 | Arabic-L1 T1 research (articles, p/b, vowels, copula…) before Phase 0 briefs are final | before content |
| 24 | Deferred: hear→type cards, AI chatbot (later optional add-on). Dropped: leagues/extra points | — |

## Minor disagreement — manager's call
- **Streak form.** Technical, Curriculum, Evidence: a week with 5+ study days counts (no freeze needed). Learner: keep a daily streak + free weekly freeze, and add a "weeks with 5+ days" record. → **Manager's call: the weekly streak is the main one (5 of 7 days, minimum day counts), and the daily-day count shows as secondary info.** Simple, humane, no freeze to manage.
- **Minimum day 10 vs 12 min.** Evidence said 10; three said 12 → 12.

## Decisions left to the user
1. Daily minutes: default 20, or 25 (shown as "recommended" with its estimate). Experts flipped sides during the debate — it is a personal habit choice.
2. Test now: does iPhone keyboard dictation work in airplane mode? (Affects only the optional step 12.)
