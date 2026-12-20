# Debate 2, round 1: Evidence (source-researcher), 2026-12-20

Base: `research/notes/methods-evidence.md` (cited as ME#n). I added new sources from public pages and abstracts only, checked 2026-12-20, and list them at the end as [N1]…[N9]. The 50 learners were AI simulations, so I treat their findings as design-risk hypotheses. Where the evidence is thin I say so.

## Verdicts

### 1. Error traps on every reply: **AGREE, with 3 changes**
- **Evidence.** Written corrective feedback has a moderate effect that lasts, and direct, indirect and metalinguistic feedback work about equally well (ME#6, high). Prompts that push the learner to self-correct beat recasts, most clearly in free production (ME#7, medium-high). Explicit feedback helps most on complex features such as articles [N3, abstract]. For timing, immediate and delayed feedback show no clear difference [N1, N2], so feedback inside the reply step is fine.
- **Change a (prompt first).** On attempt 1, show the trap as a prompt: the Arabic tip and the problem word highlighted. Do not show the corrected form. Show the corrected form only with the model after attempt 2. A ready-made correction is a recast, and recasts are the weaker type.
- **Change b (precision).** One wrong flag on a correct sentence teaches the learner something false and erodes trust. Each trap ships only with **≥5 authored positive and ≥5 negative test sentences** and must pass them in a script (0 false positives). If a trap is ambiguous, leave it out.
- **Change c (focused).** Show **1 trap per attempt**. Learner errors are often counted as "excellent" today, but one targeted correction gives a manageable load and matches the focused-feedback designs in ME#6.
- **"Fix the sentence" card.** Agree. Its next review should be the **Arabic→English production** of the corrected sentence, not the correction task again. Spotting an error is a recognition task; our target is free production (ME#5, Laufer & Goldstein hierarchy [N5]).
- **PLAN rule:** "Traps: regex + `tip_ar`, high-precision only (each ships with ≥5 positive and ≥5 negative test sentences, 0 false positives). At most 1 trap shown per attempt, as a prompt (tip + highlighted word, no corrected form). Corrected form only with the model. A trap hit blocks 'excellent'. The same trap hit twice gives a fix-the-sentence card, whose next review is the Arabic→English production."

### 2. Placement by production: **AGREE, with 1 change**
- **Evidence.** Vocabulary knowledge has a strength hierarchy: passive recognition is easiest and active recall hardest, and this holds at every frequency level (Laufer & Goldstein 2004, N = 435 [N5]). Recognition items therefore overestimate output. A typed gap-fill is a recall item, so it is the right format. Self-ratings correlate only about r ≈ .47 with tests (ME#21), so they stay secondary.
- **Risk.** Two short replies are a very small sample, so the reply score is unreliable alone. "Lower of the two" means any noise places the learner too low.
- **Change.** The week-1 calibration must work **in both directions**. If week-1 first-attempt accuracy is ≥85%, offer "skip ahead a unit?"; if it is <50%, offer "go back a unit?". Both are offers, not forced moves. Starting one unit too low costs little, because known items earn "Easy" and spread out quickly.
- **PLAN rule:** "Start = lower of typed-grammar level and reply level. Speaking and writing are reported separately. The yes/no vocabulary test sets comprehension only. The estimate is shown after placement. Week-1 check: first-attempt accuracy ≥85% → offer to skip ahead; <50% → offer to go back."

### 3. Comeback and minute-based review: **AGREE, with a scheduling change**
- **Evidence.** In L2 learning, longer gaps help delayed retention (Kim & Webb 2022, ME#1, high), so a backlog is not lost learning. In FSRS-type models fitted to large Anki review logs, a recall at lower retrievability gives a **bigger** stability gain [N6, T3 community model; Ye et al. KDD 2022 not read]. For habits, missing one occasion did not materially slow habit formation, but repeated misses lowered the plateau and very inconsistent people did not form the habit (Lally et al. 2010, N = 82 [N7]). So the goal after a gap is a quick return, not clearing the backlog.
- **Change (order).** Sort the backlog by **overdue ratio = days overdue ÷ current interval**, not by raw days overdue: a card 5 days late on a 3-day interval is at more risk than one 5 days late on a 60-day interval. Break ties by weakness (lapses).
- **Change (interval).** When a recalled card was overdue, compute the next interval from the **actual elapsed days**. It must never be shorter than the previous interval.
- **Ramadan/travel mode** should lower the daily minutes (light day), not pause study. Lally's data show that consistency matters more than amount.
- **PLAN rule:** "Review budget is set in minutes (reply re-test ≈ 60 s, card ≈ 10 s). Reply re-tests run inside the reply step, ≤2 a day. Comeback mode after ≥5 days away: show what fits, ordered by overdue ratio then lapses; spread the rest over the next 7 days; from day 3, 2 new items a day. A recalled overdue card's next interval uses actual elapsed days (never shorter than the previous one). Ramadan/travel mode = light-day minutes, not a pause."

### 4. Rotating formats and one email per unit: **AGREE, add one repetition**
- **Evidence.** Writing task repetition: overall g = 0.25, fluency g = 0.51, best with about a **one-week gap**, and one repetition is enough (Liu & Tang 2025, k = 17, ME#9). Self-assessment becomes more accurate with explicit criteria (ME#21), which supports the checklist. Direct evidence that a long-writing *amount* helps L2 learners is **thin**: I found no L2 meta-analysis on extra writing, and L1 school reviews say "write, but writing is not enough" [N9, low relevance].
- **Add.** The unit-N email is **rewritten once in unit N+1** (about 7 days later), with the first version hidden, then shown side by side with the new one. This is cheap and evidence-backed. Traps run on the email automatically. The checklist has ≤4 concrete items in Arabic (e.g. greeting/closing, 3 key chunks used, articles checked, ≥60 words).
- **"Then vs now" every 2 weeks.** Show it as a side-by-side writing sample only, **no score**. Keep the level/retention numbers on the monthly delayed re-test (OUTCOME #16). Two-week changes are small and noisy, and a flat score shown as "progress" would mislead.
- **Job situations instead of job packs.** Agree. Personal relevance raises "need" and "evaluation" in involvement load (Yanagisawa & Webb 2021, ME notes).
- **PLAN rule:** "Each unit rotates reply formats (message/email, ask 3 questions, retell). One email per unit (B1 ≈60 words, B2 ≈150) with a ≤4-item Arabic checklist and automatic traps; it is rewritten once in the next unit and shown side by side. The fortnightly 'then vs now' is unscored; scored retention stays monthly."

### 5. Time estimates: **AGREE**
Measuring real step times is the honest fix. Consistency predicts habit formation better than session length (Lally [N7]), so 1–2 new items on a light day with no backlog is fine. I found no evidence that a 15-min plan improves retention or adherence over the existing 12-min light day plus the proportional budget, so I don't recommend adding it.
**PLAN rule:** "After 7 study days, recompute each step's median time and resize the default lesson; tell the learner. Light day: +1–2 new items if no backlog. Show the estimate as app-only and app + outside listening, side by side."

### 6. Speaking: **CHANGE, split it**
- **Evidence.** Skills are practised in the mode you use them. Speaking fluency gains came from repeating the **same spoken task**, and the gains came from reusing the same word sequences (de Jong & Perfetti 2011; Suzuki et al. 2022, ME#9, low-medium). Chatbot speaking studies show fluency gains (ME#18). A writing-only app trains writing.
- **Now (M2, costs nothing).** An optional "say it aloud first" prompt before typing a reply: no recording, no timer, no score. Saying the reply aloud is oral production even when nothing is captured.
- **Later (M4).** Dictation-based "say it first" with a soft 30-s timer, content-scored only, **after** the user's airplane-mode dictation check (OUTCOME, user decision 2). Combine it with "say it again" (OUTCOME #13), so the same spoken task is repeated about a week later, which is the condition that made fluency gains last.
- **PLAN rule:** "M2: optional 'say it aloud, then type' toggle (no capture, no score). M4: dictation first attempt with a soft 30-s timer, scored on content only, never on pronunciation; repeated in 'say it again' about 7 days later."

### 7. Self-grading: **AGREE, with 1 addition**
- **Evidence.** In tutoring systems, "gaming the system" (help abuse) was the off-task behaviour most strongly linked to lower learning (Baker et al. 2004 [N8]). Early hint requests and skimming hints also predict poorer outcomes (An et al., LAK 2026 [N8]). Generating a guess before seeing the answer helps memory for that item: prequestion effect g = 0.54, k = 97 (St. Hilaire et al. 2023 [N4]). Retrieval beats re-reading on delayed tests (ME#2, high).
- **Add.** If the model is shown before any attempt, the item is scheduled as **Again** for the SRS. This is not a penalty: no retrieval happened, so it was not a success. Add a one-line nudge in Arabic: "حاول ولو بكلمة: المحاولة الغلط تعلّمك". "Show model now" stays available (CLAUDE.md).
- **PLAN rule:** "Item cards are type-first and the app suggests the grade; the learner may lower it but cannot raise a miss. Model shown before any attempt → SRS grade Again, no points. 'Excellent' only on attempt 1 with no trap. Unit and phase checks are auto-scored."

### 8. Rolling 7-day streak: **AGREE**
- **Evidence.** In seven studies, showing an **intact** streak increased later engagement compared with showing a broken one. The effect was stronger when people blamed themselves for the break and weaker when the streak could be repaired (Silverman & Barasch, *J. Consumer Research* 2023 [N8b]). Lally: one miss does not hurt habit formation [N7]. So the design should make a break both rare and not prominent.
- **PLAN rule:** "Streak = 5+ study days in any rolling 7 days (a light day counts). When it breaks, do not show '0' prominently: show total study weeks, best streak and 'welcome back' with equal weight."

### C1. Honest limit: **AGREE**
- **Evidence.** Chatbot speaking studies found no significant gain in grammatical accuracy (Hou & Min 2025, ME#18). Writing was the weakest outcome in MALL (g = 0.28, ME#19). Writing accuracy improves with real feedback: WCF (ME#6) and AWE g ≈ 0.59 (ME#8). The C1 limit statement is supported.
- **Addition.** When the AI decision comes, evaluate **writing feedback (AWE-style) before conversation**: it has the stronger accuracy evidence. Revisit the decision at the **end of B1** if the delayed re-tests show writing accuracy has plateaued, not automatically at B2.
- **PLAN rule:** "The app alone targets C1 in vocabulary, comprehension and controlled sentences. Free writing and speaking at C1 need outside feedback (teacher, peer, or the optional AI tutor later). AI decision: review at the end of B1 using delayed re-test data; consider writing feedback first."

## What the manager missed
1. **Real-learner data beats simulated data.** M2 should log locally (in the export too): step times, hint use, how often the model is shown before an attempt, trap hit rates per trap, first- vs second-attempt success, and delayed re-test accuracy. After 4 weeks these replace the simulation as the basis for decisions 3, 5 and 7.
2. **Trap false positives** are the biggest new risk (rule 1b). Precision first.
3. **Overdue scheduling maths** (rule 3): elapsed-time intervals and ordering by overdue ratio. Without them, comeback mode either piles up reviews or reschedules too timidly.
4. **Guess-first** (rule 7): a wrong attempt is useful [N4]. The UI text should say so in Arabic.
5. **The timeline is optimistic.** I agree with the report: show a range and recalculate it from delayed checks, not from lessons completed.

## Top 3 for M2
1. Error traps as prompts, with a precision test set (row 1).
2. Minute-based review + comeback mode with elapsed-time scheduling (row 3).
3. Type-first grading, "model before attempt = Again", and local learning logs (row 7 + missed #1).

## New sources (public pages/abstracts only, checked 2026-12-20)
- [N1] Cambridge Handbook of Corrective Feedback, chapter on CF timing and L2 grammar (narrative; both timings show benefits): https://resolve.cambridge.org/core/books/cambridge-handbook-of-corrective-feedback-in-second-language-learning-and-teaching/corrective-feedback-timing-and-second-language-grammatical-development-research-theory-and-practice/B55C0024292324FBEC86F50C6375C669 (search summary only)
- [N2] Xu & Zeng 2023, *Frontiers in Psychology*, systematic review (no clear immediate-vs-delayed difference): https://www.frontiersin.org/articles/10.3389/fpsyg.2023.1026174 (search summary)
- [N3] Explicit feedback helps complex features (articles, conditionals): CMCF meta-analysis 2022, *J. Educ. Computing Research*, k = 14, N = 1,220: https://journals.sagepub.com/doi/abs/10.1177/07356331211064066 (abstract; pooled g not seen) — low-medium
- [N4] St. Hilaire, Chan & Ahn 2023, *Psychonomic Bulletin & Review*, prequestion meta-analysis, specific g = 0.54 (k = 97), general g = 0.04: https://doi.org/10.3758/s13423-023-02353-8 — medium-high (not L2)
- [N5] Laufer & Goldstein 2004, *Language Learning* 54, N = 435, strength hierarchy: https://doi.org/10.1111/j.0023-8333.2004.00260.x (abstract via index)
- [N6] FSRS algorithm explainer (community, T3: modelled on Anki logs; lower R at a successful review → larger stability gain): https://expertium.github.io/Algorithm.html (undated page) — low-medium
- [N7] Lally et al. 2010, *Eur. J. Social Psychology* 40, N = 82, median plateau about 66 days (range 18–254); one missed occasion did not matter: https://doi.org/10.1002/ejsp.674 ; UCL summary https://www.ucl.ac.uk/news/2009/aug/how-long-does-it-take-form-habit — medium (one study)
- [N8] Baker et al. 2004, gaming the system: https://www.cs.cmu.edu/~rsbaker/BCK2004MLFinal.pdf ; An et al., LAK 2026, hint use: https://www.cs.cmu.edu/afs/cs.cmu.edu/Web/People/bmclaren/pubs/AnEtAl-RevisitingTheHintButton-LAK2026.pdf — medium (math tutors, not L2)
- [N8b] Silverman & Barasch 2023, *J. Consumer Research* 49(6), 7 studies: https://vivo.colorado.edu/display/pubid_328380 — medium (not learning apps)
- [N9] Collins et al. 2024, K–5 writing meta-analysis ("write, but writing is not enough"): https://files.eric.ed.gov/fulltext/ED659639.pdf (search summary; L1 children, low relevance)
