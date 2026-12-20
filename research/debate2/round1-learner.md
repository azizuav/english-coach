# Round 1 — Learner advocate (debate 2)

Speaking for the one real user: Gulf Arabic, comprehension A2+/B1, production A2, iPhone, weak internet, 20–25 min/day, Ramadan in ~2–3 months (starts ~early Feb 2027).
Main evidence: group C (learners like him: 3 quit + 1 dormant of 10, SRS load rated 1.9/5) and group A (real M1 app: 5/10 quit, SRS load lowest at 2.6). Simulations are hypotheses, but the dropout points are concrete screens, and that is what I weigh.

Core reading: nobody in C quit because the English was too hard. They quit at a **number**: "240 due" (C-02), "streak 0 + 140 due" (C-09), "replies locked behind reviews" (C-06), or from **sameness** (C-04). C-09: "the numbers carried the guilt anyway", even though the copy was penalty-free. Every fix below is judged by one test: does it remove a moment where the app feels like punishment, without adding taps to a 20-minute day?

## Verdict per row

**1. Error traps — AGREE, with change (M2).**
9/10 in C had their own errors pass as "excellent" (C-01 articles, C-02 *did … arrived* accepted by variants, C-10 spelling). That is false praise, and C-07/C-10 felt cheated later when the level bar didn't match reality. The risk is the opposite one: a trap that fires on a correct sentence is worse than no trap, and C-08 (perfectionist) burned out on an all-red diff. C-02 read "you missed all 3 chunks" as a zero score.
Rule: "Each reply/own sentence is checked against the global trap list + per-reply traps. Show **at most one** trap, in the hint, worded as 'almost' + a ≤1-line Arabic tip. Every trap regex must be run against the model and all alternatives and must not fire on them (script-checked). The model diff uses three tones: green = chunk used, grey = alternative/punctuation/case (ignored), amber = max 2 things to fix. Never red. A trap repeated on 2 different days becomes one 'fix the sentence' card. These cards count inside the review minutes (max 1/day). Correct synonyms are shown as 'صحيح، وهذي أشهر'."

**2. Placement measures production — AGREE, with change.** M3 is fine for the placement itself; the week-1 check should come sooner.
GA-03 (target learner) was overplaced at 0.5 and should have been at 0.3. C-01/C-04/C-07 were also overplaced. But "start = lower" carries a motivation cost: C-02 found "A2" insulting, and C-04 quit from boredom. An underplaced learner bored in week 1 is also a dropout.
Rule: "Start = lower of grammar and typed-reply results. The result screen shows the strong side first ('فهمك B1 — نقطة قوتك') and then 'نبدأ الكلام من A2 لأن الهدف الإنتاج'. Week-1 calibration is **two-way**: <50% first-attempt chunk coverage over 6 replies → offer 'نرجع وحدة؟'; ≥85% with no hints → offer 'نتقدّم وحدة؟'. It is only an offer, one tap, and it never appears twice." The real user already did M1 placement, so ship the two-way week-1 offer in M2.

**3. Review wall after gaps — AGREE strongly; widen it (M2, first priority).**
This is the #1 killer: 9–10/10 in C, 8/10 in A, 3 quits at exactly this screen. Two learners (C-02, C-04) started pressing "Easy" to clear it, which silently damages the SRS, so the wall also causes the gaming in row 7.
Rule additions: "The learner never sees a raw due count. The home screen shows 'مراجعة اليوم ~6 د' and, in comeback mode, 'الباقي موزّع على X أيام'. Comeback mode starts after ≥5 days away **or** when due > 2× the review slice. New items: 1 on comeback day 1, 2/day from day 2 (not day 3). C-09 quit within days of return because 'everything was zero'. Add a **pre-pause toggle** ('عندي سفر/تمرين/رمضان'): it stops new items 3 days before, so the pile on return is smaller. The Ramadan preset uses the light day as default, a cue after Taraweeh or before Suhoor, 2 new/day, and auto-comeback on Eid. **The Ramadan preset must ship before Ramadan**, or the real user meets the wall in month 2–3 exactly as C-05 and GA-04 did."

**4. Variety + long writing — AGREE, with change.**
7/10 in C were bored in months 4–9, and C-04 quit. C-05 failed the 60-word phase writing because it was her first long text. The manager's own-job situations are right for one user. Job packs are not needed, but the situations must exist by month 3.
Changes: "'Then vs now' every 2 weeks, with the first one in **week 2**. It was the strongest single reason to stay (C-08 screenshotted it; C-01, C-10, GA-03). The per-unit email is never a gate, is skippable on light days, and has a self-check list of ≤4 lines. At least 3 practised emails before any phase exam with a writing part. Rotate 2–3 iPhone voices per story." The flat single voice pushed learners to skip the listening cycle.

**5. Time vs reality — AGREE, with change.**
The "no 15-min option" is fine, because the light day (~12 min) already covers it. Two learner risks:
(a) A silent auto-resize feels like the app judging you.
(b) Living on light days with zero new items means standing still while the streak says "fine".
Rule: "After week 1 the app **offers** the resized plan with the measured minutes ('دروسك تاخذ ~28 د — نخففها؟'). It never changes the plan silently. The light day includes 1–2 new chunks when there is no backlog. Add 'خلصت؟ تمرين إضافي' (mixed replies + reviews) for spare time; it's optional and gives no streak pressure."

**6. Speaking ("say it first") — DEFER, with a date.**
His gap is speaking, so "later" must not mean never. The toggle is cheap. Rule: "The user does the iPhone dictation check during M2. If it passes, 'قلها أول' ships in the next milestone, with **no visible countdown**: a soft 30 s cue only, scored on content only." A red timer would feel like an exam to a shy speaker (GA-03, C-06).

**7. Self-grading — CHANGE.**
Type-first item cards make every flashcard 2–3× slower. That **rebuilds the wall from row 3** at 20 min. The cause of "Easy" spam was the wall (C-02, C-04), and the cause of "Again" spam was perfectionism (C-08). Neither is fixed by typing.
Rule: "Typing on review cards is optional (keyboard icon). If the learner types, the app suggests a grade (can lower, not raise a miss). A one-line guide sits under the grade buttons: 'سهل = طلعت فوراً · تمام = طلعت بتفكير · صعب = ناقصة شوي · نسيت = ما طلعت'. Unit/phase checks are always auto-scored. 'Excellent' is only possible on attempt 1. Model shown before any attempt = 0 points, no message. Keep points." Review the wall's effect after 4 weeks before forcing typing.

**8. Streak — AGREE (M2, before Ramadan).**
6/10 in C and 8/10 in A were hit; C-09 quit on a reset to 0. Rule: "Rolling 7-day window (5 of the last 7 days, light days count). Best streak and total study weeks are shown the same size as the current streak. After a gap the home screen says 'أفضل سلسلة: N — محفوظة' and never shows a bare 0. Add 2–3 named cue slots (صباحي/ليلي/إجازة)."

**C1. Honesty about C1 — AGREE, with change in timing and wording.**
Say it in PLAN now. In the app, show it **at B1 completion**, not at onboarding, because it would demotivate an A2 learner on day 1. Wording: "التطبيق يوصلك C1 في الفهم والمفردات والجمل؛ للكتابة والكلام الحر في C1 تحتاج أحد يصحح لك." Also add one real-world output task per month from B1 (e.g. "send this email to a real colleague"). That is outside feedback at zero app cost.

## What the manager missed (learner side)
1. **Numbers as punishment.** Hide raw due counts and bare zeros everywhere (home, review, streak). This is the cheapest anti-dropout fix of all.
2. **Install before onboarding (iPhone).** The home-screen app has storage separate from Safari. Losing setup or progress is the most certain way to lose him. Add a backup reminder after each comeback.
3. **Short-term visible wins** (GA-08 quit in month 2 with "no progress"): a weekly line, "هالأسبوع ثبّتت X عبارة" (chunks that reached 4 reviews). It must be objective, never inflated.
4. **"Strengthen day" reads as failure** (C-03). Rename it "يوم تثبيت" with a neutral line.
5. **Hint copy tone.** "Almost: use the past form", not "missed 3/3" (C-02).
6. **Pre-load offline content** for the current + next phase. Weak internet + a trip = an empty app, which is another dropout screen.
7. **The pronunciation minute was rated 2.6–2.7.** Let it shrink after repeated skips instead of nagging.

## Top 3 priorities for M2
1. **"A gap never punishes" package, shipped before Ramadan:** review in minutes, no raw counts, comeback mode, pre-pause + Ramadan preset, rolling streak with best streak saved. This removes the exact screens where C-02, C-06 and C-09 left.
2. **Trap feedback with gentle tone:** max 1 trap, three-tone diff, "almost" wording, regex tested against models. This stops false "excellent" without recreating C-08's all-red burnout.
3. **Months 4–9 hooks:** fortnightly "then vs now" from week 2, own-job situations, rotating reply formats with a short email per unit. This keeps him past the boredom quit point (C-04, months 4–5).

Not in M2: forced type-first review (adds friction) and the placement rebuild (M3; ship only the two-way week-1 offer now).
