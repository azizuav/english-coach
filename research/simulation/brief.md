# Simulated learner study — brief (2026-12-20)

Goal: stress-test English Coach (PLAN.md + the live M1 app) with **50 simulated Arabic-speaking learners** of different levels, then collect their replies and ratings. These are **model simulations, not real people** — use them to find weak spots, not as proof the method works.

## What exists today
- **Built (M1):** onboarding (minutes 20/25/30 with estimates, fixed study time, iPhone reminder guide), Home (week, disabled lesson buttons), Settings (backup export/import, storage), Speech check (voices, dictation test). Live: https://azizuav.github.io/english-coach/ — local: `node scripts/serve.mjs` → http://localhost:8080.
- **Planned only (M2–M6):** placement test, daily lesson (review → new + own sentence → pattern → listening → reply), SRS, listening stories, reply practice on two attempts, unit checks, phase exams, motivation. Simulate these **from PLAN.md exactly as written** (read §3–§8 carefully) — do not invent features.

## Read first
`PLAN.md` (all), `docs/STYLE.md` (Arab-learner mistakes), `research/notes/arabic-l1-errors.md`, `research/debate/OUTCOME.md`.

## Each learner (persona card)
id (e.g. G2-07), age, job, Gulf country, real level per skill (reading/listening/speaking/writing, CEFR), goal, daily minutes chosen, phone habits, motivation type, life constraints (shifts, kids, Ramadan, travel), personality (perfectionist, impatient, shy…).

## For each learner, simulate the journey
1. **Onboarding** — which minutes and study time they pick and why; anything confusing.
2. **Placement** (PLAN §4.1) — what they'd score per part; is the result right for them?
3. **Weeks 1–4** — typical day; **write 3 real reply attempts in their own English** (with the errors a learner at that level and L1 would really make: articles, missing "be", verb forms, prepositions, word order, spelling) for 3 situations you invent in the plan's style (Arabic prompt → reply → after hint → second attempt). Say what the hint/model comparison would teach them.
4. **Months 2–6 and beyond** — streak, gaps (illness, travel, Ramadan), unit-check results, boredom months 4–9, when/if they quit, where they'd be at month 6 and 12 vs the PLAN §3 estimate.
5. **Ratings 1–5** for: onboarding, placement, daily lesson length, reply practice, hints, listening cycle, pronunciation minute, SRS review load, unit check/strengthen day, weekly streak, "then vs now", Arabic UI, offline use. One-line reason each.
6. **Quote** — 2–3 sentences in Gulf Arabic, what they'd tell a friend about the app.
7. **Top problem + top suggestion.**

Be honest and critical: realistic dropout, frustration, wrong placements, content too easy/hard. Don't flatter the plan.

## Group output
Write `research/simulation/group-<X>.md`: the 10 persona cards and journeys, then a group summary table (id · level · minutes · quit? month · level at 6/12 months · avg rating · top problem), then the group's **top 5 issues ranked by how many learners hit them**, each with a concrete fix that fits PLAN.md's rules. Don't edit any other file.
