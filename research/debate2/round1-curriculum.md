# Debate 2 — Round 1 — Curriculum (curriculum-designer)

Read: brief, simulation REPORT + group-C (closest to our user) + greps of A/B/D/E, PLAN, OUTCOME, arabic-l1-errors, methods-evidence.
Fact that shapes my answers: **`curriculum/` does not exist yet** (no SYLLABUS, no briefs). Every content rule below is cheap *now* and expensive after units 0.1–0.3 are authored. The Arabic-L1 research [ق-23] is in, so Phase 0 briefs can be finalised once these rules are settled.
Simulated learners = hypotheses; I weigh them by how directly they hit authoring and sequencing.

## Verdict per row

| # | Verdict | One-line reason |
|---|---|---|
| 1 | **Change** (agree on M2, split the trap system in two layers, cap the authoring) | Per-reply traps without a shared library = ~25 regexes per unit hand-written and untested |
| 2 | **Change** (agree on M3 + exact unit mapping now) | "Lower of grammar and reply" needs the items tagged to units before content is written |
| 3 | **Agree** | Biggest quit cause; curriculum impact = unit length must be stated in study days, not "a week" |
| 4 | **Change** (agree on formats; fix the numbers and the Bridge gap) | Bridge has no long-writing target at all; one email/unit fits only if it replaces, not adds |
| 5 | **Agree** | No content effect except light-day new items |
| 6 | **Defer, but add `format` field now** | Avoids rewriting replies later |
| 7 | **Agree** | Auto-scored checks add authoring load (variants + traps on check items) — budget it |
| 8 | **Agree** | No curriculum effect |
| C1 | **Agree + add** | Put the AI-tutor decision at the B1 phase exam, not "at B2" |

## Row 1 — error traps → CHANGE
Risk in the manager's version: "~30 global + per-reply traps while authoring" has no cap, no test, no level gate. Concrete failures I expect:
- A trap whose `tip_ar` explains grammar not yet taught (e.g. *since two months* fires in 0.1 but present perfect is B1) → confuses an A2 learner.
- Regex false positives on correct synonyms (the exact complaint in C, issue 2) — learner stops trusting hints.
- Missing-article regex in general is unreliable; it only works for authored nouns.
- `variants` accepting wrong forms (C-02 *did … arrived*).
**Rule for PLAN §5.4 / §7:**
> Traps live in `content/traps.json` (global library, ~30 at launch, ranked from arabic-l1-errors #1–#8 + CUP danger words). Each trap: `{ id, match, tip_ar, fromUnit, examplesBad[≥2], examplesGood[≥2] }`. `validate-content.mjs` fails if a trap matches any `examplesGood`, any reply `model_en`/`alternatives_en`, or misses an `examplesBad`. A trap fires only when the learner's current unit ≥ `fromUnit`; its `tip_ar` may name only chunks/patterns already taught (before the pattern's unit, the tip gives the correct **chunk**, e.g. "قل: *for two months*", no grammar term).
> Replies reference traps by id: `Reply.trapIds[]` (≥1, ≤3). Authors write a **new** reply-local trap only when no library trap fits (expected ≤3 per unit). Article traps are generated from keyChunks with an article (`a/an/the` + noun) — no free-text article regex.
> `Item.variants` = correct forms only; `Item.wrongForms[]` = known wrong forms (never accepted; each maps to a trap).
> Hint shows ≤1 trap (highest rank), then missing chunks. Repeated trap (2 replies in 7 days) → one "fix the sentence" card built from the learner's own sentence, ≤1/day, counted in the review budget, not the new-item limit.
Authoring load: ~+15–20 min per unit (trapIds + ≤3 local traps + wrongForms), vs ~1–2 h if every reply gets 2–3 hand regexes. Reviewer checks trap tests pass, not regex quality by eye.

## Row 2 — placement → CHANGE (mapping fixed now)
The manager's rule is right; what is missing is *which* unit each item points to, and the item spread. D-07: 20 grammar items over 40 units can't place anyone reliably. Our user is production A2 — precision matters in Bridge/B1, not C1.
**Rule for PLAN §4.1:**
> Part B = 20 **typed** gap-fills: 12 for Bridge (2 per unit 0.1–0.6), 6 for B1 (present perfect, past continuous, comparatives, should/have to, first conditional, indirect questions), 2 for B2 (second conditional, passive). Every item has `unitId`. Grammar start = first unit with ≥1 of its 2 items wrong.
> Part C = 2 typed replies: R1 "introduce yourself and your job" (tests be, a/an, 3rd -s → 0.1/0.2), R2 "what did you do last weekend? ask me one question back" (tests past simple + did-question → 0.3). Scored by keyChunks + traps. A trap from unit X fired, or <50% chunks → reply start = X.
> Start = lower of grammar start and reply start. Known chunks (correct in placement) are marked "seen" but still get ≥2 SRS reviews — not skipped silently.
> Floor: all Bridge items wrong → start 0.1 + honest Arabic line that the course begins at A2. Ceiling: start beyond the last shipped unit → start at the last shipped unit and say so.
> Week-1 offer "نرجع وحدة؟" if <50% chunk coverage on first attempts over the first 6 replies (C, issue 4).
Content consequence: units 0.1–0.6 must each own exactly the pattern its placement items test (already true in PLAN §3), and placement items are written by content-author from the briefs, not separately.

## Row 3 — review wall → AGREE
Curriculum consequence only: unit length is planned in **study days at each minute choice** (≈32 new items → 7–9 days at 20 min, 5–6 at 25–30, per group-C pace), and the unit check stays "day 3 of the next unit" *counted in study days*, so a comeback period does not trigger a check on stale items. In Ramadan/travel mode, the curriculum position is frozen (no unit advance on light days with 0–2 new items).

## Row 4 — formats / email → CHANGE
Agree: rotate formats, one longer written piece per unit, Arabic self-check list, no job packs, fortnightly then-vs-now. Changes:
1. **Bridge has no target.** PLAN §4.4 gives B1 ~60 words but nothing for Bridge (group-B GB-02 hit this). Set lengths to match the phase-exam writing part so daily work prepares the exam: **Bridge message ~30–40 words, B1 ~60, B2 ~120–150, C1 ~200**.
2. **Replace, don't add.** Unit = 10 replies: 6 short situation replies, 1 "ask 2–3 questions" (already author rule #4 in arabic-l1-errors), 1 "retell the story in 3 sentences" (reuses the listening step), 1 message/email (extended), 1 "say it first" slot authored as normal reply (`format: "voice"` honoured only after row 6). The extended reply is scheduled on the **last 2 study days** of the unit (all chunks and the pattern already met) and takes the time of 2 short replies.
3. Self-check list: **one Arabic template per level** (4 lines: opening/closing, linker, the unit pattern, article/be check) + **1 unit-specific line** in the brief. Not a new 4-line list per unit — authoring load stays ~10 min.
4. The extended reply is still scored by keyChunks + traps (row 1); the checklist is self-marked and never moves the level bar.
5. Job: no packs, but **≥2 of 10 situations per unit set at the user's own workplace**, written from a 5-line job profile the user fills once (job, place, who he talks to in English, 3 typical tasks). The manager must ask the user for this before Phase 0 briefs are final.
6. Models stay inside the unit's pattern; richer versions go into alternatives (C-06: a 0.1 model using present perfect painted the whole diff red).
**Schema:** `Reply.format: "short"|"ask"|"retell"|"message"|"voice"`, `Reply.minWords?`, `Reply.checklistId?`.

## Rows 5–8, C1
- **5 Agree.** Light day new items (1–2) come from the current unit in brief order; no 15-min option.
- **6 Defer**, but write `format: "voice"` replies now (row 4.2) so content needs no rework.
- **7 Agree.** Load: each unit check = 10 items + 3 new situations, all needing variants/wrongForms/trapIds; budget ~45 min per unit check in the authoring plan. Phase exams need a second item set for the retake.
- **8 Agree.** No curriculum effect.
- **C1 Agree.** Wording proposed in REPORT is fine. Change the trigger: decide on the AI tutor **at the B1 phase exam**, because B2 extended replies (~150 words) are where the trap+checklist method runs out (group-E, issue 1). Deciding at B2 is one phase late.

## What the manager missed (curriculum side)
1. **Consolidation units in Bridge are not placed.** Proposal: `r0-a` after 0.3 (present simple vs continuous vs past simple; *be* + -ing traps) and `r0-b` after 0.6 (going to / will / present continuous future; can / could / would like). ~4 days each. Consolidation units carry the "fix the sentence" backlog and the phase's first two extended replies (D-02 said mixed review "feels real").
2. **Trap curriculum order.** The 8 ranked L1 errors must enter units in order: be/a-an (0.1), 3rd -s (0.1–0.2), do/does questions (0.1–0.2), past form after did (0.3), modal + base (0.5), prepositions in chunks (all). Without `fromUnit` the hint system teaches out of sequence.
3. **Retell needs stories that recycle.** Retell replies only work if the story uses ≥5 of the unit's chunks + ≥5 earlier ones (already a brief field); reviewer must check it.
4. **"Then vs now" needs anchor replies.** Tag 1 reply per unit `anchor: true`; it returns ~14 days later as the then-vs-now pair. Without authoring tags, M4 has nothing to compare.
5. **Authoring throughput.** With rows 1, 4, 7 a unit grows ~+30% (≈ 32 items, 10 replies incl. 1 extended, trapIds, story, check). M2 should ship 0.1–0.3 + traps.json; M5 scope (rest of Bridge + 12 B1 + review units) needs re-estimating.
6. **Bridge phase exam** writing length (~30–40 words) and the Bridge exam itself are undefined in PLAN §4.4.

## Top 3 priorities for M2 (curriculum)
1. `traps.json` (~30, tested by script, `fromUnit`) + `Reply.trapIds`, `Item.wrongForms` — before any unit content is written.
2. Reply `format` field + unit reply mix (6/1/1/1/1) + level checklist templates + Bridge/B1 length targets in PLAN.
3. Write SYLLABUS + briefs 0.1–0.3 and `r0-a` with the placement-item mapping above, after the user gives his 5-line job profile.
