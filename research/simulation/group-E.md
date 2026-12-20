# Group E — advanced learners (B2–C1) + edge cases

Simulated 2026-12-20 from `PLAN.md` (§3–§8 as written), `research/debate/OUTCOME.md`, `research/notes/arabic-l1-errors.md`, `docs/STYLE.md` and the live M1 code (`js/backup.js`, `js/speech.js`, `js/stats.js`, `js/profile.js`, `sw.js`, `js/screens/home.js`). **Model simulations, not real people.** Their job is to find weak spots.

Two questions this group was asked to answer:
1. Do the C1 phase, hedging, formal writing and the AWL work for B2–C1 professionals?
2. Can a **self-marked** app take someone to C1 at all?

Short answer to (2): app-only, it is likely to take a motivated B2 to **C1 in reading, vocabulary range and controlled production** (gap-fill, chunk recall, short replies close to a model). It is unlikely to take them to **C1 in free writing or speaking**. At C1 the remaining errors are register, cohesion, hedging strength, collocation and article use in long text. The learner can't see these errors in their own writing, and keyChunk matching can't catch them. All 4 advanced personas stalled at B2+/C1− in free output unless they got outside feedback (supervisor, editor, colleague).

Some assumptions are noted where the PLAN is silent. Each one is listed again under "Open questions" at the end.

---

## E-01 — Dr. Faisal (internal-medicine consultant)

**Card.** 38, Riyadh, Saudi Arabia. Consultant at a government hospital, trained locally. Reading C1 (journals daily), listening B2+, speaking B2 (fluent but full of errors, fossilized), writing B2. **Goal:** present cases at international conferences, write case reports, and lead ward rounds with Filipino, Indian and British staff without "sounding junior". **Minutes:** 20. **Phone:** iPhone 15 Pro, English UI, on it between patients. **Motivation:** professional image (extrinsic, strong). **Constraints:** on-call 1 in 4 nights, 12-hour shifts, conference travel 3×/year, Ramadan. **Personality:** impatient and confident. Hates being taught what he already knows.

**1. Onboarding.** Picks **20 min**. 25 is "recommended", but the estimate text starts from B1 ("B1 خلال 5–6 أشهر"), and he thinks "I'm way past B1, this is for beginners". The **cue time** options are after Fajr / Dhuhr / Isha / custom. He picks custom 22:30, which breaks on on-call nights. **Confusing:** nothing on the first screen says the app goes up to C1, or that the estimates will be different for him once placement is done.

**2. Placement (PLAN §4.1).**
- Part A vocabulary: ~58/60 real words "yes", 1 pseudoword false alarm → top band. The test tops out at C1 words, so there is a **ceiling effect**. It can't tell his C1 range apart from a C2 range.
- Part B grammar: 19/20. The one he misses is an inversion item ("Not only ___ late, but…"). That item is tagged to C1 unit "inversion".
- Part C reply (objective items: word order, tense choice): 4/4. These items are too easy to separate B2 from C1 production. He self-rates against the anchors: "my reply is like the B2 anchor".
- **Result:** "الفهم C1 · الكلام B2 · البداية: المرحلة 3 (C1)، وحدة inversion". Assumption: the PLAN says start at the *production* level, and the grammar-to-unit map points to the first unit with a missed pattern.
- **Is it right?** Partly. His *grammar knowledge* is C1, but his *spoken output* has B1-level articles and prepositions ("we discussed about", "the patient complain from"). The objective items can't see fossilized errors in free production, so he skips Phase 2 units that would still help him. **Wrong placement upward in production.**

**3. Weeks 1–4.** Typical day: 22:40 after the kids sleep, 18–22 min. Review takes 6 min. New: 5 C1 chunks (*it could be argued that*, *to a large extent*, *there is little evidence to suggest*, …). Pattern: inversion. Listening: a C1 story segment of 500–800 words read by the iPhone voice. Reply: 3 situations.

Reply attempts (his real English):

> **R1 (prompt_ar):** "في اجتماع القسم، زميلك اقترح يوقفون دواء معيّن لكل المرضى. أنت تشوف الأدلة ضعيفة. اعترض بأسلوب مهذّب ومتحفّظ."
> **Attempt 1:** "I am not agree with this. The evidences are not strong and we cannot stop the drug for all patients, this is wrong decision."
> **Hint:** missing chunks *I'm not entirely convinced*, *the evidence suggests*, *it might be worth* + tip "*agree* فعل، ما نقول *I am agree*؛ و *evidence* ما لها جمع."
> **Attempt 2:** "I'm not entirely convinced. The evidence suggest that the benefit is small, so it might be worth to review the data before we stop it for all patients."
> **Model:** "I'm not entirely convinced we should stop it across the board. The evidence so far is fairly limited, so it might be worth reviewing the data first."
> **What he learns:** hedging chunks land, and *I am agree* is fixed. **Not caught:** *the evidence suggest* (missing -s) and *worth to review* (should be *worth reviewing*). Both appear in the "difference" view only as raw text differences. The PLAN doesn't say the diff explains *why*. He reads the model, thinks "same meaning", and moves on.

> **R2 (prompt_en):** "A visiting professor asks: 'What do you think caused the deterioration?'"
> **Attempt 1:** "I think the main reason is the sepsis, the patient was having high lactate since the morning and we didn't escalated quickly."
> **Hint:** *the most likely cause*, *had been rising since*, tip "*didn't* + الفعل الأساسي".
> **Attempt 2:** "The most likely cause is sepsis. His lactate had been rising since the morning, and we didn't escalate quick enough."
> **Model:** "The most likely cause was sepsis — his lactate had been rising since the morning, and in hindsight we could have escalated sooner."
> **What he learns:** past perfect continuous and *in hindsight*. **Missed:** *quick* (should be *quickly*). He likes the *in hindsight* softener.

> **R3 (prompt_ar, formal writing):** "اكتب سطرين في خاتمة تقرير حالة (case report) يوضحون حدود التقرير."
> **Attempt 1:** "This report have some limitations. First it is one case only, second the follow up was short."
> **Hint:** *a single case*, *limits the generalisability of*, *a relatively short follow-up period*.
> **Attempt 2:** "This report has several limitations. Being a single case, it limits the generalisability of the findings, and the follow-up period was relatively short."
> **Model:** "This report has several limitations. As a single case, its findings cannot be generalised, and the follow-up period was relatively short."
> **What he learns:** nominal style. **Not caught:** *Being a single case, it limits…* is a dangling participle, and it's exactly the C1 participle-clause error the phase teaches. A keyChunk matcher sees *generalisability* and scores it as used.

**4. Months 2–6 and beyond.** Streak: about 60% of weeks reach 5 days. On-call weeks drop to 3–4 days, and he says the light day "feels like a waste" at C1, so he skips instead. Conference travel in month 3 gives a 9-day gap; "welcome back" is fine and 180 reviews are waiting; new items pause 2 days. Unit checks: 70–85%, never a strengthen day. They're Arabic→English phrase recall + 3 replies, the replies judged by keyChunks, which he always hits. **Boredom from month 4:** the listening cycle with a synthetic voice reading 600-word stories feels "مثل اختبار مدرسة". He skips listening most days (the PLAN allows resume, not skipping, but he just closes the app after replies). Month 5 he writes a real abstract and a native co-author rewrites half of it. He realises the app said his replies were fine. **Quits month 6** and keeps the app only for SRS.
- **Level at 6 months:** reading C1, speaking B2 (articles still wrong), writing B2+.
- **At 12 months:** same, SRS only. The PLAN §3 estimate (cumulative tables start from A2+) has no row for a B2 starter. From Cambridge hours (~200 h B2→C1) at 20 min/day = ~10 h/month he'd need ~20 months even if he stayed.

**5. Ratings.**
| Area | ★ | Reason |
|---|---|---|
| Onboarding | 4 | Fast and clean; estimates read as beginner-only. |
| Placement | 2 | Ceiling at C1; misses fossilized errors; placed too high in production. |
| Daily lesson length | 3 | 20 min fits, but the C1 listening segment eats the budget. |
| Reply practice | 3 | Good prompts; the model shows a better version but not *why* his is wrong. |
| Hints | 2 | Chunk list is useful; tip_ar is one line and misses his real errors. |
| Listening cycle | 2 | Synthetic voice at C1 length is tiring; "predict" in Arabic feels childish. |
| Pronunciation minute | 2 | p/b drills are irrelevant to him; word stress (*deVELopment*) is what he needs. |
| SRS review load | 3 | OK until travel; the 180-card pile after a gap is heavy. |
| Unit check / strengthen | 3 | Always passes, but he doesn't trust a pass he knows is too easy. |
| Weekly streak | 3 | Humane, but shifts make 5/7 hard. |
| "Then vs now" | 3 | Shows growth in chunks, not in accuracy. |
| Arabic UI | 3 | Would prefer an English UI at C1. |
| Offline | 4 | Works in the hospital basement. |

**Avg 2.8.**

**6. Quote.** «التطبيق مرتب ويعلّمك عبارات رسمية حلوة، بس ما يصحح لك. يقولك هذا النموذج وأنت قارن — وأنا ما أشوف غلطي، هذي مشكلتي من الأساس.»

**7. Top problem:** no feedback on accuracy in free output at B2+, and placement can't see fossilized errors. **Top suggestion:** an authored **error-pattern checklist per reply** (e.g. "*evidence* بدون s؟ / *worth* + -ing؟ / *the* للعام؟") plus automatic checker flags from `arabic-l1-errors.md` (#1, #2, #6), shown in the difference step.

---

## E-02 — Noura (PhD candidate writing a journal paper)

**Card.** 31, Kuwait City. PhD candidate in public health, writing her first paper for an international journal. Reading C1, listening B2, speaking B1+, writing B2 (grammar good; hedging and cohesion weak). **Goal:** pass peer review without "language editing required", survive a viva in English. **Minutes:** 30. **Phone:** iPhone 13, uses it on the couch at night. **Motivation:** deadline-driven, anxious. **Constraints:** supervisor meetings, 2 kids, Ramadan in month 3. **Personality:** perfectionist; rewrites everything 3 times.

**1. Onboarding.** Picks **30**. Sets cue "بعد العشاء". Reads the estimate note carefully and asks: "Is C1 'within 2 years' from *my* level or from zero?" The screen doesn't say.

**2. Placement.** Vocab: top band. Grammar 17/20: misses a mixed conditional, a cleft sentence and one passive reporting structure (*is thought to be*). Reply objective items 4/4. She self-rates **B1** because she's harsh on herself. The self-rating is secondary, so the result is still "الفهم C1 · الكلام B1+ · البداية B2 (unit: reporting/passive)". **Fit:** roughly right for writing, too high for speaking. She would like a separate speaking vs writing level, but placement gives one production level.

**3. Weeks 1–4.** 30 min after Isha. She does every optional step and uses "show model now" 0 times. She adds 2 story sentences daily (the cap). She wants **more AWL**: the plan gives AWL lists 1–3 at B2 and 4–10 at C1, but she needs *methodology*, *variable*, *significant*, *underlying* **now**.

> **R1 (prompt_ar, academic):** "اكتب جملة في قسم النتائج تقول إن العلاقة بين النوم والدرجات موجودة بس ما تثبت السبب."
> **Attempt 1:** "The results proves that there is a relation between sleep and grades, but this not mean that sleep cause the grades."
> **Hint:** *is associated with*, *does not necessarily imply*, *a causal relationship*; tip "*results* جمع ← *show*؛ ولا تنسى *does*".
> **Attempt 2:** "The results show that sleep duration is associated with grades; however, this does not necessarily imply a causal relationship."
> **Model:** "Sleep duration was associated with higher grades; however, this does not necessarily imply a causal relationship."
> **What she learns:** *proves* → *show/suggest* (hedging strength), plus the correlation vocabulary. Excellent fit. She copies the model into her own paper draft.

> **R2 (prompt_ar):** "المشرف سألك ليش اخترتي عينة صغيرة. ردي بأسلوب أكاديمي."
> **Attempt 1:** "Because of the time was limited and also the access to the schools was difficult, so we choosed 40 student."
> **Hint:** *due to time constraints*, *limited access to*, *a sample of*; tip "لا تجمعين *because* و *so* في جملة وحدة".
> **Attempt 2:** "Due to time constraints and limited access to schools, we selected a sample of 40 students."
> **Model:** "The sample was relatively small due to time constraints and limited access to schools; this is acknowledged as a limitation."
> **What she learns:** nominalisation (*time constraints*) and dropping *because … so*. **Not caught in attempt 1:** *choosed* and *40 student*. They disappear in attempt 2 because the hint led her to rewrite, so nothing is ever recorded as her error.

> **R3 (prompt_en, viva-style):** "Why didn't you use a control group?"
> **Attempt 1 (dictated):** "Actually we didn't use control group because it was not ethic to don't give the program for some students."
> **Hint:** *it would not have been ethical to*, *withhold*, tip "a قبل *control group*".
> **Attempt 2:** "We didn't use a control group because it would not have been ethical to withhold the program from some students."
> **Model:** "It would not have been ethical to withhold the intervention from some students, so a control group was not used."
> **What she learns:** *withhold … from*, third conditional for justification. Dictation turned *ethical* into *ethic* and she didn't notice. That's a spoken-production signal the app throws away, which is right since it can't score it.

**4. Months 2–6+.** Very consistent: 6 days/week. **Ramadan (month 3):** moves to after Taraweeh, light days for 2 weeks; the streak holds. Unit checks 80–90%. **Month 4:** a phase-exam-style C1 writing task (200+ words) shows up in her head as a need, but the phase exam is a whole-phase gate she reaches only after ~10 C1 units. Assumption: the PLAN doesn't say who grades the 200-word writing part. If it's self-graded against a model, she marks herself down to 60% and retakes after 3 days "for nothing". **Month 5:** paper sent to language editing anyway. The editor's changes match what the app taught, about 40% of the time. She keeps going because the hedging units are useful, and drops listening (uses podcasts outside the app; logs them as external).
- **Quit?** No. Reduces to light days after paper submission (month 7), back up in month 9.
- **Level at 6 months:** writing B2+ (hedging C1 in her own genre), speaking B1+→B2.
- **At 12 months:** writing C1− in academic genre (thanks to her outside editor + supervisor feedback), speaking B2.

**5. Ratings.**
| Area | ★ | Reason |
|---|---|---|
| Onboarding | 4 | Clear, but "from where?" in the estimate is unclear. |
| Placement | 2 | One production level hides her B1 speaking vs B2 writing. |
| Daily lesson length | 4 | 30 min is right; wants a "writing-only" day. |
| Reply practice | 3 | Great for sentence-level hedging; no paragraph-level practice. |
| Hints | 2 | Chunk hints help; misses her errors once she rewrites. |
| Listening cycle | 3 | Story topics fine; voice is flat for academic talk. |
| Pronunciation minute | 2 | Stress on *ANalysis/anALysis* would help; p/b would not. |
| SRS review load | 4 | Manageable with 30 min. |
| Unit check / strengthen | 3 | Fair, but 10 phrases is too thin at C1. |
| Weekly streak | 4 | Ramadan light days kept it — loved that. |
| "Then vs now" | 4 | Seeing *proves* → *suggests* side by side motivated her. |
| Arabic UI | 3 | Fine; she'd like English UI later. |
| Offline | 4 | Never an issue. |

**Avg 3.2.**

**6. Quote.** «للي يكتب بحث: وحدات الـ hedging فادتني فعلاً، صرت أكتب *suggests* بدل *proves*. بس لا تتوقعين يصحح لك فقرة كاملة — لازم أحد يراجع كتابتك.»

**7. Top problem:** no paragraph-level (60–200-word) writing practice with feedback before the phase exam. **Top suggestion:** a weekly "paragraph task" at B2–C1. The learner writes 100–200 words → an authored **checklist of 5–6 features** (hedge used? *the* for general? linker variety? nominalisation? no *because…so*?) → model paragraph with the features highlighted. It stays self-marked, but it's guided.

---

## E-03 — Khalid (operations manager who presents to a board)

**Card.** 44, Abu Dhabi, UAE. Operations manager at an oil-services firm; presents quarterly to a mostly British/Norwegian board. Reading B2, listening B2, speaking B2− (fluent, fossilized errors), writing B1+ (short emails full of errors). **Goal:** present without notes, handle Q&A, write "proper" emails. **Minutes:** 25. **Phone:** Samsung at work, iPhone personal, uses the iPhone. **Motivation:** promotion; impatient. **Constraints:** travel to sites 1 week/month, long meetings, kids' school runs. **Personality:** "just tell me what's wrong"; hates long explanations.

**1. Onboarding.** Picks **25 (recommended)**, cue "بعد الفجر". Skips the reminder guide ("I'll remember"). Speech check: Enhanced voice already there; he says it's the most polished part.

**2. Placement.** Vocab: high B2 band. Grammar 14/20: misses present perfect vs past items, *wish*, reported speech, two relative clauses (he writes *the report that I sent it*). Reply objective 3/4. Self-rates B2. **Result:** "الفهم B2 · الكلام B1+ · البداية B1 (present perfect unit)". **Fit:** good. The grammar-to-unit mapping catches his real gaps. He's annoyed to start at "B1" ("I run a department!").

**3. Weeks 1–4.** 25 min at 5:10 am. He hits "سهل" a lot on reviews (impatient). Replies are where he gets value.

> **R1 (prompt_ar):** "عضو مجلس إدارة سألك ليش تأخر المشروع. اشرح باختصار وبثقة."
> **Attempt 1:** "The project delayed because the supplier didn't delivered the pumps on time, and also we have shortage in the manpower."
> **Hint:** *was delayed*, *a shortage of*, *on schedule*; tip "المبني للمجهول: *was delayed*؛ و *didn't* + فعل أساسي".
> **Attempt 2:** "The project was delayed because the supplier didn't deliver the pumps on time, and we had a shortage of staff."
> **Model:** "The project was delayed mainly because the supplier missed the delivery date for the pumps. We also had a staff shortage, which we've now resolved."
> **What he learns:** passive, *a shortage of*, and ending on a solution (presentation move). He likes the "which we've now resolved" move.

> **R2 (prompt_en):** "A board member asks: 'Are you confident you'll hit Q3 targets?'"
> **Attempt 1 (dictated in the car):** "Yes I'm confident hundred percent, we discussed about it with the team and everything is under control."
> **Hint:** *reasonably confident*, *provided that*, tip "*discuss* بدون *about*".
> **Attempt 2:** "I'm reasonably confident, provided that the new rig arrives in July. We discussed it with the team last week."
> **Model:** "I'm reasonably confident, provided the new rig arrives in July. If it slips, we have a contingency plan."
> **What he learns:** *discuss about* is fixed, and he learns that over-claiming ("hundred percent") sounds weak to a board. This is the C1 lesson he needs.

> **R3 (prompt_ar, email):** "اكتب إيميل قصير لمدير أجنبي تطلب فيه تأجيل الاجتماع يوم واحد."
> **Attempt 1:** "Dear John, Kindly I want to postpone the meeting to tomorrow because I have urgent visit to site. Please revert back."
> **Hint:** *Would it be possible to*, *push the meeting back*, tip "*revert back* و *kindly* في بداية الجملة شائعة عندنا بس تبان غريبة عندهم".
> **Attempt 2:** "Hi John, would it be possible to push our meeting back to tomorrow? I have an urgent site visit. Thanks for understanding."
> **Model:** "Hi John, would it be possible to push our meeting back a day? Something urgent has come up at the site. Apologies for the short notice."
> **What he learns:** Gulf business English (*kindly*, *revert back*, *do the needful*) vs international norms. **Very high value.** Assumption: this Gulf-English register point isn't in `arabic-l1-errors.md` or STYLE.md §4. A content author would only add it by chance.

**4. Months 2–6+.** Site weeks: he does light days in the camp (offline OK). Pressing "سهل" on reviews means items he doesn't really know come back after 3–4 weeks. The **month-2 unit check** drops him to 55% → strengthen day. He's irritated, but it's the first time the app "pushes back", and he respects it. From then on he grades honestly-ish. **Presentation skill:** the app has no long-turn speaking practice. "Say it again" (≤2/week, words-per-minute) is the closest, and he likes seeing WPM go up. He asks for "a 1-minute talk on X" task. **Month 5:** quarterly board presentation goes noticeably better. He credits the reply hedges and *provided that*. **Month 7:** boredom, plus Phase 1 units on hotels and restaurants feel irrelevant. He placed into B1, so he has to go through B1 topics he doesn't need. **Quits month 8.**
- **Level at 6 months:** speaking B2 (fewer fossilized errors in planned speech), writing B2− emails.
- **At 12 months:** stopped at month 8; holds at B2.

**5. Ratings.**
| Area | ★ | Reason |
|---|---|---|
| Onboarding | 3 | Reminder guide skippable, which he regretted in week 3. |
| Placement | 3 | Accurate gaps, but starting at "B1 topics" offends him. |
| Daily lesson length | 3 | 25 min is fine; wants to skip listening on travel days. |
| Reply practice | 3 | Board and email situations are gold; hotel and restaurant ones are a waste for him. |
| Hints | 3 | "*discuss about*" type tips are exactly right. |
| Listening cycle | 2 | Too slow; he wants meeting-style audio, not stories. |
| Pronunciation minute | 3 | Word stress is useful for presentations. |
| SRS review load | 3 | OK; his own "Easy" gaming caused the pile-up later. |
| Unit check / strengthen | 3 | Annoying but honest; caught his gaming. |
| Weekly streak | 3 | Site weeks break it. |
| "Then vs now" | 4 | The "hundred percent" vs "reasonably confident" pair hit home. |
| Arabic UI | 4 | Fine. |
| Offline | 4 | Worked at the site camp. |

**Avg 3.2.**

**6. Quote.** «الردود على أسئلة المدراء والإيميلات أفضل شي فيه، علمني ما أقول *revert back*. بس ودّك تتخطى مواضيع الفندق والمطعم — أنا أبي اجتماعات وعروض.»

**7. Top problem:** a B2 speaker placed at B1 because of grammar gaps must go through B1 *topics* that don't fit his life. Topic and grammar are locked together in units. **Top suggestion:** for learners whose comprehension is ≥ B2, let placement **skip units whose items are all known** (the PLAN already says "skip the chunks the test proved you know"; extend it to whole units/topics). Also add a "work-track" ordering of reply situations inside the same patterns.

---

## E-04 — Maryam (freelance translator)

**Card.** 29, Muscat, Oman. Freelance Arabic↔English translator (legal and marketing). Reading C1, listening B2, speaking B1+ (rarely speaks), writing B2+ (accurate but "translationese": Arabic sentence rhythm, long *and*-chains). **Goal:** C1 writing that reads as native-like; take on English-to-English editing work. **Minutes:** 25. **Phone:** iPhone 12, works mostly on a laptop. **Motivation:** intrinsic, craft-driven. **Constraints:** client deadlines, irregular hours. **Personality:** skeptical and detail-oriented; will check every model answer for errors.

**1. Onboarding.** Picks 25, cue custom 16:00. Asks for the app on her laptop; it works in Chrome on Windows (PWA), so she studies on the PC.

**2. Placement.** Vocab: top band (1 pseudoword false alarm). Grammar 18/20. Reply objective 4/4. Self-rates C1. **Result:** "الفهم C1 · الكلام B2 · البداية C1 hedging". **Fit:** OK for writing; speaking is really B1+. The single production level hides this, like E-02.

**3. Weeks 1–4.** The Arabic prompts trigger **translation mode**. She translates the Arabic situation word for word instead of replying, so her "reply" is a translation of the prompt.

> **R1 (prompt_ar):** "عميل أرسل لك نص تبي تعتذر عن تأخير التسليم يوم. اكتب له رد مهني."
> **Attempt 1:** "Dear client, I would like to apologize for the delay in delivering the text for one day, and this is due to circumstances beyond my control, and I will deliver it tomorrow morning."
> **Hint:** *I'm sorry for the short delay*, *you'll have it by*, tip "لا تربطين كل شي بـ *and*؛ جملتين قصيرة أوضح".
> **Attempt 2:** "I'm sorry for the short delay — something unexpected came up. You'll have the final text by 9 am tomorrow."
> **Model:** "Apologies for the short delay — something unexpected came up on my end. You'll have the final text by 9 am tomorrow."
> **What she learns:** the *and…and* tip (STYLE §4 last line) is exactly her problem. Strong fit.

> **R2 (prompt_en, C1 nuance):** "A client says your translation 'sounds a bit stiff'. Respond."
> **Attempt 1:** "Thank you for your feedback. I tried to be faithful to the source text, however I can make it more natural if you want."
> **Hint:** *stay close to the source*, *I'd be happy to*, *loosen it up*; tip "*however* بعد فاصلة تحتاج ; أو نقطة".
> **Attempt 2:** "Thanks for the feedback. I stayed close to the source text, but I'd be happy to loosen it up so it reads more naturally."
> **Model:** "Thanks for flagging that. I stayed quite close to the source, but I'm happy to loosen it up so it reads more naturally."
> **What she learns:** the *however* comma splice and register softening. She disputes one alternative answer as "too American".

> **R3 (prompt_ar, formal writing):** "اكتب جملة لتقرير تقول إن الشركة يمكن تحتاج تراجع سياستها."
> **Attempt 1:** "The company may need to review its policy."
> **Hint:** none needed (no missing chunks).
> **Attempt 2:** skipped.
> **Model:** "It may be advisable for the company to review its policy."
> **What she learns:** nothing. Her answer is correct and arguably better than the model. The app marks one keyChunk (*it may be advisable*) as "missing". **This is where she loses trust:** keyChunk matching penalises correct, simpler English at C1. Assumption: the PLAN says alternatives are shown, but the "missing chunk" display still flags it.

**4. Months 2–6+.** She finds 2 errors in C1 model answers by month 2 (a dangling modifier and *less* vs *fewer*) and has no way to report them in-app. Unit checks 85–95%. **Month 3:** she realises the app is training her to *produce the model's chunk*, not to write well. **Month 4:** switches to SRS only for AWL 4–10 and collocations, which she rates highly. Stops replies. Doesn't formally quit; **effectively quits the lesson in month 4**, keeps SRS to month 9.
- **Level at 6 months:** writing C1− (her own editing practice, not the app), speaking B1+ (never practised).
- **At 12 months:** writing C1, speaking B2− (from client calls). The app contributed vocabulary range only.

**5. Ratings.**
| Area | ★ | Reason |
|---|---|---|
| Onboarding | 4 | Works on the PC too — a bonus. |
| Placement | 2 | Ceiling, and one production level hides weak speaking. |
| Daily lesson length | 4 | Fine. |
| Reply practice | 2 | Arabic prompts make her translate; keyChunk matching punishes correct C1 variety. |
| Hints | 2 | Sometimes flags "missing" chunks when her answer is fine. |
| Listening cycle | 3 | OK, not her need. |
| Pronunciation minute | 2 | She never speaks during lessons. |
| SRS review load | 3 | Good for collocations. |
| Unit check / strengthen | 2 | Too easy; doesn't test style. |
| Weekly streak | 3 | Neutral. |
| "Then vs now" | 3 | Little visible change. |
| Arabic UI | 2 | Arabic UI + Arabic prompts reinforce translation mode. |
| Offline | 4 | Fine. |

**Avg 2.8.**

**6. Quote.** «للمترجم: المواقف بالعربي تخليك تترجم مو ترد. بطاقات الـ collocations والـ AWL ممتازة، بس التصحيح يعتمد على هل كتبتي العبارة اللي يبونها — مو هل كتابتك صح.»

**7. Top problem:** at C1, keyChunk matching flags correct alternatives as "missing", and Arabic prompts trigger literal translation. **Top suggestion:** from B2 on, make **most prompts English** (`prompt_en` is already in the schema) and present keyChunks as "useful options", not "missing" items, whenever attempt 1 contains an authored alternative. Add a one-tap **"report a problem in this answer"** that stores a note in the backup file for the user to send to the project.

---

## E-05 — Saad (loses his phone and restores a backup)

**Card.** 24, Manama, Bahrain. Sales at a telecom shop. Reading B1, listening A2+, speaking A2, writing A2. **Goal:** talk to expat customers without calling a colleague. **Minutes:** 20. **Phone:** iPhone 11, Arabic UI, WhatsApp all day. **Motivation:** practical, work pressure. **Constraints:** shifts 2–10 pm, football with friends. **Personality:** social, a bit careless.

**1. Onboarding.** 20 min, cue "بعد الفجر" (unrealistic for him; he moves it to 23:00 in week 2). Speech check done.

**2. Placement.** Vocab mid band; grammar 9/20 (misses past simple questions, *going to*, present continuous). Reply objective 2/4. **Result:** "الفهم B1 · الكلام A2 · البداية 0.2". Fit: right.

**3. Weeks 1–4.**
> **R1 (prompt_ar):** "زبون أجنبي يسأل عن باقة إنترنت أرخص. قل له إن فيه باقة بـ 10 دنانير وفيها 50 جيجا."
> **Attempt 1:** "There is package 10 dinar, have 50 giga."
> **Hint:** *We have a package for…*, *it comes with*; tip "*a* قبل *package*؛ وكل جملة تحتاج فعل".
> **Attempt 2:** "We have a package for 10 dinar, it come with 50 giga."
> **Model:** "We have a cheaper package for 10 dinars. It comes with 50 GB of data."
> **Learns:** *comes with* (he notices the -s in the model; it isn't explained), *GB*.

> **R2 (prompt_en):** "What did you do last weekend?"
> **Attempt 1:** "I go to play football with my friends and after we eat shawarma."
> **Hint:** *went*, *afterwards*, tip "الماضي: *go → went*، *eat → ate*".
> **Attempt 2:** "I went to play football with my friends and afterwards we ate shawarma."
> **Model:** "I played football with my friends, and afterwards we had shawarma."
> **Learns:** past irregulars; *had* for food (a collocation, CUP #6).

> **R3 (prompt_ar, ask):** "اسأل الزبون إذا يبي الجهاز بالأقساط."
> **Attempt 1:** "You want the phone with installment?"
> **Hint:** *Would you like to pay*, *in installments*; tip "السؤال يبدأ بـ *Do/Would*".
> **Attempt 2:** "Would you like pay in installments?"
> **Model:** "Would you like to pay in installments?"
> **Learns:** question inversion; *would like **to***. The diff shows the missing *to*.

**4. Months 2–6+ — the phone loss.** Weekly backup prompt: he taps "خذ نسخة احتياطية" → share sheet → **WhatsApp → sends to his own number** (common Gulf habit). `saveBackup` marks it backed up when the share succeeds. Month 3, day 82: **phone stolen**. Last backup was 9 days earlier (he ignored the prompt once).
- **New iPhone (from iCloud restore):** the PWA home-screen icon may come back, but its IndexedDB data does not (web-app storage is not reliably in the iCloud device backup; assumption, needs a real test). He opens it and sees onboarding.
- He taps "عندي نسخة احتياطية — رجّعها" (exists in `onboarding.js`). **Problem:** the file is in WhatsApp, and the iOS file picker shows Files, not WhatsApp. He has to open WhatsApp → the file → Share → "Save to Files" → back to the app → pick it. He needed a friend's help (≈15 min). **The app gives no guide for this path.**
- Restore works (`validateImport` → `replaceAll`). He lost 9 days: ~40 new items never learned, and his streak history for those days is gone (a week drops below 5 days, so the streak resets to 0).
- **Side effects:**
  - (a) `meta.deviceCheck` is restored from the old phone, so Home **doesn't prompt the speech check** on the new device. The saved voice URI isn't on the new phone; `pickVoice` falls back silently to the best voice for the accent, which works. If the new phone has only compact voices, he never gets the "download Enhanced" advice.
  - (b) All SRS due dates from the backup are now in the past + 9 days → ~150 due → over the 60 cap → "المراجعة أول اليوم" for 3 days. That's correct by the PLAN, but demotivating right after a loss.
  - (c) `lastBackupAt` is restored from the file, so the backup prompt fires again immediately. That's fine, maybe even good.
  - (d) Content files must download again on shop Wi-Fi.
- **Month 5:** steady again. **Month 7:** quits during summer football season, returns month 9 ("welcome back").
- **Level at 6 months:** speaking A2+/B1−; **12 months:** B1 speaking (slower than the PLAN's "20 + 20 → B1 in 5–6 months" because he does almost no external listening).

**5. Ratings.**
| Area | ★ | Reason |
|---|---|---|
| Onboarding | 4 | Simple; the restore button is right there. |
| Placement | 4 | Right level. |
| Daily lesson length | 4 | 20 min ok. |
| Reply practice | 4 | Shop situations feel real. |
| Hints | 4 | Short Arabic tips are clear. |
| Listening cycle | 4 | Likes the stories. |
| Pronunciation minute | 3 | p/b drill funny but useful ("*pay*" not "*bay*"). |
| SRS review load | 2 | 3 days of reviews-only after the restore. |
| Unit check / strengthen | 4 | One strengthen day; fine. |
| Weekly streak | 3 | Lost after the restore; the "welcome back" message helped. |
| "Then vs now" | 4 | Restored with his old replies, so the comparison still worked. |
| Arabic UI | 5 | Perfect. |
| Offline | 4 | No issue. |

**Avg 3.8.**

**6. Quote.** «انسرق جوالي وكنت مسوي نسخة بالواتساب، رجعت كل شي تقريباً بس تعبت لين عرفت كيف أفتح الملف. لا تنسى تسوي النسخة كل أسبوع.»

**7. Top problem:** restoring from where Gulf users actually put the file (WhatsApp/iCloud) isn't explained, and days since the last backup are lost. **Top suggestion:** add a 3-step "how to restore from WhatsApp/iCloud" help under the restore button. Recommend "Save to Files → iCloud Drive" at export time. **Don't restore `meta.deviceCheck`** (or reset it when the device's voice list differs), so the speech check runs on a new phone.

---

## E-06 — Hessa (old iPhone, no English voices downloaded)

**Card.** 52, Al-Ahsa, Saudi Arabia. Retired primary teacher. Reading B1 (old school English), listening A2, speaking A2−, writing A2. **Goal:** talk to her daughter's British in-laws, and to doctors abroad on a medical trip. **Minutes:** 20. **Phone:** **iPhone 7, iOS 15.8**, Arabic system language, 32 GB with 1.2 GB free, no Enhanced voices. **Motivation:** family, warm. **Constraints:** grandchildren, weak eyesight (large text). **Personality:** patient, shy about speaking.

**1. Onboarding.** Her son installs the PWA. 20 min, cue "بعد العصر"; there's no Asr preset, so she uses custom 16:30. **Speech check:** `loadVoices` finds only compact voices. On an Arabic-language iOS the English list may be just the default compact voice(s). Plausible risk, not verified: if no `en-US` voice is returned, `pickVoice` is null and `speak()` sends `lang='en-US'` without a voice. iOS then either uses a compact English voice or, worst case, reads English with the Arabic voice. The app's advice "نزّل صوت Enhanced… (مثل Ava أو Zoe)" needs **~200–400 MB** she doesn't have. She skips it.

**2. Placement.** Vocab low-mid band (2 pseudoword false alarms: she guesses "yes" politely). The pseudowords do their job and her vocab estimate is lowered. Grammar 7/20. Reply objective 2/4. **Result:** "الفهم A2+ · الكلام A2 · البداية 0.1". Fit: right.

**3. Weeks 1–4.** 20 min, slow typing with one finger; she switches to the **Arabic keyboard by habit** and types English with Arabic autocorrect fighting her. **Dictation** needs her to switch to the English keyboard first. She didn't know that, and the speech check doesn't teach it.
> **R1 (prompt_ar):** "عرّفي نفسك لأم زوج بنتك: اسمك، وإنك معلمة متقاعدة."
> **Attempt 1:** "My name Hessa, I am techer retired."
> **Hint:** *I'm a retired teacher*, tip "بالعربي نقول (اسمي حصة)، بالإنجليزي: *My name **is** Hessa*".
> **Attempt 2:** "My name is Hessa. I am a retired teacher."
> **Model:** "Hi, I'm Hessa. I'm a retired teacher."
> **Learns:** copula and article (L1 errors #1, #3). Spelling *techer* is fixed by copying from the hint, but it isn't flagged as a danger word.

> **R2 (prompt_en):** "Do you have any children?"
> **Attempt 1:** "Yes, I have four childs and seven grand son."
> **Hint:** *children*, *grandchildren*.
> **Attempt 2:** "Yes, I have four children and seven grandchildren."
> **Model:** same + "They keep me busy!"
> **Learns:** irregular plurals.

> **R3 (prompt_ar, ask):** "اسألي الطبيب متى تقدرين تاخذين الدواء."
> **Attempt 1:** "When I take the medicine?"
> **Hint:** *When should I take*, tip "السؤال يحتاج *should/do* قبل *I*".
> **Attempt 2:** "When should I take the medicine?"
> **Model:** "When should I take this medicine?"
> **Learns:** question inversion with a modal.

**Listening on her phone:** the compact voice is robotic, and on iOS 15 with low RAM it sometimes **cuts off mid-sentence** when Safari is under memory pressure (plausible, not verified). The 4–5 min listening part is the worst part of her day. The **pronunciation minute** is impossible: she can't hear p/b clearly in the compact voice, and dictation needs keyboard switching. She taps skip every day.

**4. Months 2–6+.** Very regular (6 days/week); grandchildren cause some light days. Unit checks 60–75%, one strengthen day. **Month 3:** iOS warns "iPhone storage full". The PLAN depends on `navigator.storage.persist()`; on Safari 15 for a home-screen app persistence may be denied ("غير محمية بعد" shows in Settings). Her son exports a backup monthly. **Month 6:** medical trip to London; she uses 3 learned chunks with the doctor and is thrilled. Continues.
- **Level at 6 months:** speaking A2+, listening A2+ (limited by bad audio).
- **At 12 months:** speaking B1−. Listening lags because the in-app audio is too poor to train it; she watches British cooking shows with Arabic subtitles (logged as "fun").

**5. Ratings.**
| Area | ★ | Reason |
|---|---|---|
| Onboarding | 3 | Son had to install it; no Asr option; voice advice impossible on her phone. |
| Placement | 4 | Right level. |
| Daily lesson length | 3 | 20 min takes her 30 (slow typing). |
| Reply practice | 4 | Family situations feel personal. |
| Hints | 4 | Clear Arabic tips. |
| Listening cycle | 1 | Robotic, cuts off; she guesses the comprehension questions. |
| Pronunciation minute | 1 | Can't hear the difference; dictation unusable. |
| SRS review load | 3 | OK. |
| Unit check / strengthen | 4 | Kind. |
| Weekly streak | 4 | Gentle. |
| "Then vs now" | 4 | Proud of the comparison. |
| Arabic UI | 5 | Large text worked. |
| Offline | 4 | Fine. |

**Avg 3.4.**

**6. Quote.** «التطبيق حلو والشرح بالعربي واضح، بس الصوت في جوالي مثل الروبوت وأحياناً يوقف. إذا جوالك قديم نزّلي صوت إنجليزي أول إذا تقدرين.»

**7. Top problem:** the listening cycle and the phase-exam listening part depend fully on device voice quality, with no fallback. **Top suggestion:** when no Enhanced voice is found, show "low-quality voice" mode. It drops the comprehension score from the level bar, leans on the read-along text, and records one "listening needs a better voice" flag. Move the **optional natural-audio files (~1 MB/story)** in PLAN §5.3 earlier for Bridge/B1 stories. Add an onboarding line: "for dictation, switch to the English keyboard (🌐) first".

---

## E-07 — Abdullah (no internet for 2 weeks at a time)

**Card.** 35, Saudi Arabia (Eastern Province). Instrument technician on an offshore platform: 14 days on (no personal internet), 14 days off. Reading B1, listening B1−, speaking A2+, writing A2+. **Goal:** pass an English interview for a supervisor post with an international contractor. **Minutes:** 25. **Phone:** iPhone 13. **Motivation:** career, disciplined. **Constraints:** 12-hour shifts offshore, family time onshore. **Personality:** methodical.

**1. Onboarding.** 25 min, cue "بعد العشاء". Installs onshore with good Wi-Fi.

**2. Placement.** Vocab mid; grammar 11/20; reply 3/4. **Result:** "الفهم B1 · الكلام A2+ · البداية 0.4". Fit: right.

**3. Weeks 1–4** (first rotation offshore in week 2).
> **R1 (prompt_ar):** "المشرف سألك وش خطتك بعد ما تخلص الصيانة. قل له إنك بتفحص الصمامات وبعدين بتكتب التقرير."
> **Attempt 1:** "After finish the maintenance I will checking the valves and then writing the report."
> **Hint:** *I'm going to*, *once I've finished*; tip "بعد *will* الفعل بدون -ing".
> **Attempt 2:** "After I finish the maintenance I'm going to check the valves and then write the report."
> **Model:** "Once I've finished the maintenance, I'm going to check the valves and then write up the report."
> **Learns:** *will + base* (L1 #2), *write up*.

> **R2 (prompt_en):** "Tell me about a problem you solved at work."
> **Attempt 1:** "One time the pressure sensor give wrong reading, I check the cable and I find it was damage."
> **Hint:** *gave a false reading*, *turned out to be damaged*; tip "الماضي: *give → gave*".
> **Attempt 2:** "One time a pressure sensor gave a false reading. I checked the cable and it turned out to be damaged."
> **Model:** same + "so I replaced it and the readings went back to normal."
> **Learns:** narrative past; *turned out to be*.

> **R3 (prompt_ar, ask):** "اسأل الموظف في الشركة الجديدة كم يوم الإجازة."
> **Attempt 1:** "How many days is the vacation?"
> **Hint:** *How many days off do we get*.
> **Attempt 2:** "How many days off we get?"
> **Model:** "How many days off do we get?"
> **Learns:** do-support (L1 #8). The diff shows the missing *do*.

**Offline behaviour (from `sw.js` and the PLAN):**
- App shell is precached. Content files are **cached only when first fetched** (`cacheFirst` puts them in the cache). Assumption: if a phase file (e.g. `b1.json`) isn't fetched before he goes offshore and he reaches B1 offshore, the lesson can't load. The PLAN says "content split per phase" but doesn't say to prefetch the *next* phase.
- **Bigger risk:** `sw.js` `activate` deletes every old `english-coach-*` cache on a version bump. Content files fetched at runtime live in the old cache and are **deleted**; the new cache holds only `SHELL`. If the update installs on his last onshore evening and he leaves before the app re-fetches content, he has **no content for 14 days**. Should be added to the app-tester checklist.
- External listening logging works offline; links don't. He pre-downloads podcasts in the Podcasts app (PLAN §5.6 says this), which works well.
- Keyboard dictation offline: may or may not work for English on his device (PLAN decision 2 is still open). He types.
- **Backup prompt** fires offshore; export works offline (share → Files). Good.

**4. Months 2–6+.** Excellent consistency: offshore he does full lessons nightly (nothing else to do), onshore mostly light days. Weekly streak: offshore weeks 7/7, onshore weeks 3–5. Unit checks 70–80%. **Month 4:** the SW update problem happens once (simulated): an app update the night before rotation leaves 3 days with only reviews. The rest of the content was still there because the old content had been re-fetched by chance. He's annoyed but continues. **Month 6:** interview; he reports the "tell me about a problem" reply almost word for word, passes. Keeps going to B2.
- **Level at 6 months:** speaking B1, listening B1.
- **At 12 months:** speaking B1+/B2−. He's on track with PLAN §3 (25 min + ~30 min external podcasts offshore).

**5. Ratings.**
| Area | ★ | Reason |
|---|---|---|
| Onboarding | 4 | Smooth with Wi-Fi. |
| Placement | 4 | Right. |
| Daily lesson length | 4 | Offshore he wishes he could do 2 lessons. |
| Reply practice | 4 | Interview-style questions are perfect. |
| Hints | 4 | Short and right. |
| Listening cycle | 4 | Works fully offline with the iPhone voice. |
| Pronunciation minute | 3 | Dictation offline unreliable; "repeat after me" fine. |
| SRS review load | 3 | Onshore light days pile reviews up. |
| Unit check / strengthen | 4 | Fair. |
| Weekly streak | 4 | Offshore weeks always count. |
| "Then vs now" | 4 | Motivating before the interview. |
| Arabic UI | 5 | Good. |
| Offline | 3 | Mostly great; one update wiped cached content. |

**Avg 3.8.**

**6. Quote.** «أفضل شي إنه يشتغل بدون نت في البحر. بس قبل ما تطلع الرحلة افتح التطبيق على الواي فاي وتأكد إنه حمّل الدروس، مرة حدّث نفسه وضاعت عليّ الدروس كم يوم.»

**7. Top problem:** content availability offline isn't guaranteed. The next phase isn't prefetched, and a service-worker update drops runtime-cached content. **Top suggestion:** precache **all content files of the current and next phase** in the SW install step (or copy content entries from the old cache before deleting it). Add a Settings line "الدروس محمّلة للعمل بدون نت حتى الوحدة X ✓".

---

## E-08 — Turki (games the self-rating)

**Card.** 19, Jeddah, Saudi Arabia. Prep-year university student (must pass an English course). Reading A2+, listening A2+, speaking A2, writing A2−. **Goal:** pass prep-year English, look good to friends. **Minutes:** 25 ("recommended"). **Phone:** iPhone 14, TikTok/Snap heavy. **Motivation:** points and streak, external. **Constraints:** exams, late nights. **Personality:** impatient, gamer, looks for shortcuts.

**1. Onboarding.** 25, cue "بعد العشاء". Skips the reminder guide. Skips the speech check.

**2. Placement.** Tries to game it. **Part A:** he says "yes" to almost everything. The pseudoword hits push his vocab estimate down (it works). **Part B:** guesses fast, 8/20. **Part C:** self-rates himself at the **B1 anchor**. The PLAN says self-rating is secondary, so the result is "الفهم A2+ · الكلام A2 · البداية 0.1". Fit: correct. **The placement can't be gamed. ✓**

**3. Weeks 1–4.** His gaming strategy:
- **SRS:** taps "سهل" on every card without trying, because it ends review fastest. Intervals grow to 4 → 10 → 25 days. He sees few reviews and more new items (the cap never triggers). **The SRS can't detect this.** It's Anki-style self-grading (PLAN §5.2).
- **Replies:** types something short, taps **"وريني الجواب الحين"**, reads the model, next. Points: a reply = 5, an "excellent reply" = 8. Assumption: the PLAN doesn't say who decides "excellent". If it's self-tagged or based only on keyChunks, he can farm it by pasting the hinted chunks.
- **Own sentence:** the matcher checks the chunk is used, so he writes "*make a decision* is good."

> **R1 (prompt_ar):** "صديقك سألك وش تدرس. قل له إنك تدرس سنة تحضيرية وتبي تدخل هندسة."
> **Attempt 1:** "I study prep year and want engineer."
> → taps "show model now" (no hint, no attempt 2).
> **Model:** "I'm in my prep year, and I want to study engineering."
> **Learns:** almost nothing. There was no second attempt.

> **R2 (prompt_en):** "What did you do yesterday?"
> **Attempt 1:** "I was study and play PlayStation."
> **Hint (he opens it once to see the chunks):** *I studied*, *played*. **Attempt 2:** pastes "I studied and played PlayStation." → all keyChunks matched → "excellent".
> **Learns:** a little (past *-ed*), but the matcher can't tell copying from producing.

> **R3 (prompt_ar, ask):** "اسأل الدكتور متى الاختبار."
> **Attempt 1:** "When the exam?"
> **Hint:** *When is the exam?* tip "لا تنسى *is*".
> **Attempt 2:** "When is the exam?" → excellent.
> **Learns:** copula (it sticks this once, because it's short).

**4. Months 2–6+.** **Week 3:** the unit 0.1 check (day 3 of unit 0.2): 10 Arabic→English phrases typed. Assumption: auto-matched against `variants`, since the PLAN says "10 عبارات عربي ← إنجليزي" but not how it's scored. If typed and matched, he scores **35%** → strengthen day. If self-graded, he'd score himself 100% and nothing catches him. **This matters a lot.** Simulated with auto-matching: he hits strengthen days on 4 of his first 5 unit checks. The level bar (objective delayed checks only, [ق-16]) **stays flat** while his points climb, and this mismatch is the first honest signal he gets. **Week 6:** a review backlog surfaces. His "Easy" cards come due at 25 days, he forgets them, presses "نسيت" (lapses), and they all come back together, over the 60 cap. New items pause for 4 days ("المراجعة أول اليوم"). He's bored and angry. **Quits month 2** after midterms.
- **Level at 6 months:** A2 (unchanged). **12 months:** A2.

**5. Ratings.**
| Area | ★ | Reason |
|---|---|---|
| Onboarding | 3 | Too much reading. |
| Placement | 3 | "Boring", but it was right and couldn't be gamed. |
| Daily lesson length | 3 | 25 min too long for him. |
| Reply practice | 2 | Two attempts feel slow; he uses "show model now". |
| Hints | 3 | He copies them. |
| Listening cycle | 2 | Too slow. |
| Pronunciation minute | 1 | Skips every time. |
| SRS review load | 4 | Low at first (gamed), then a sudden wall. |
| Unit check / strengthen | 2 | "It punishes me" (it doesn't, but that's how it feels). |
| Weekly streak | 4 | Liked it while it lasted. |
| "Then vs now" | 2 | Showed no change, which was true. |
| Arabic UI | 4 | Fine. |
| Offline | 4 | Fine. |

**Avg 2.8.**

**6. Quote.** «إذا تبي تغش فيه تقدر في المراجعة، بس بعدين يطلع عليك في الاختبار وترجع تراجع كل شي. ما يمشي معاه الاستعجال.»

**7. Top problem:** self-graded SRS + "show model now" + chunk-paste let a learner skip all retrieval. Delayed objective checks catch it, but only after weeks of wasted effort. **Top suggestion:** make SRS item cards **type-first**. The learner types the English, the matcher suggests the grade, and the learner can only grade *down*, never up from a miss. Give the "excellent" reply points only when attempt 1 (not attempt 2) hits the keyChunks. Say in the plan that **unit checks and monthly checks are auto-scored by typing, never self-graded**.

---

## E-09 — Amal (only light days for 2 months)

**Card.** 41, Al Ain, UAE. Nurse on rotating 12-hour shifts, 3 children. Reading B1, listening B1−, speaking A2, writing A2. **Goal:** speak confidently with doctors and patients' families; she's tired of being "the one who understands but doesn't answer". **Minutes:** 20. **Phone:** iPhone 12, uses it in the hospital car park before going home. **Motivation:** wants to improve, but exhausted. **Constraints:** shifts, kids' homework, a sick parent in month 2. **Personality:** conscientious, guilt-prone.

**1. Onboarding.** 20 min, cue custom "in the car after the shift". Loves the line "اليوم الخفيف (~12 د) يُحسب يوم دراسة".

**2. Placement.** Vocab mid-B1; grammar 10/20; reply 2/4. **Result:** "الفهم B1 · الكلام A2 · البداية 0.3". Fit: right.

**3. Weeks 1–4.** Week 1: 3 full lessons + 2 light days. From week 2: **light days only**, 12 min, review + 2 replies.
> **R1 (prompt_ar):** "أهل المريض سألوا متى يطلع الطبيب. قولي لهم إن الطبيب بيمر الساعة 4."
> **Attempt 1:** "The doctor will coming at 4 o'clock for see him."
> **Hint:** *will come round*, *to see him*; tip "بعد *will* الفعل الأساسي، و *to* مو *for* قبل الفعل".
> **Attempt 2:** "The doctor will come round at 4 o'clock to see him."
> **Model:** "The doctor will come round at about 4 to see him."
> **Learns:** *will + base*, *to + verb* (L1 #2).

> **R2 (prompt_en):** "How was your weekend?"
> **Attempt 1:** "It was very busy, I was working and my son he was sick."
> **Hint:** *pretty busy*, *I had to work*; tip "لا تكررين الضمير: *my son was sick*".
> **Attempt 2:** "It was pretty busy. I had to work and my son was sick."
> **Model:** "Pretty busy, to be honest — I had to work, and my son was ill."
> **Learns:** no resumptive *he* (L1 #11); *had to*.

> **R3 (prompt_ar, ask):** "اسألي الطبيب إذا تعطين المريض الدواء الحين أو بعد الأكل."
> **Attempt 1:** "I give the medicine now or after he eat?"
> **Hint:** *Should I give*, *after he eats*.
> **Attempt 2:** "Should I give him the medicine now or after he eats?"
> **Model:** same.
> **Learns:** modal questions, 3rd-person -s.

**4. Months 2–6+ — the light-day loop.** For 8 weeks she does **only light days, 5–6 per week. Weekly streak: 8 weeks in a row ✓.** What happens by the PLAN as written:
- Light day = review + 2 replies. **No new items, no pattern, no listening** (PLAN §5.1).
- So `currentUnit` never advances. Assumption: units advance by finishing their new items. Unit 0.3 never ends, so there's **no unit check** and the level bar doesn't move.
- The review queue shrinks to near zero by week 4. After that her light days are 2 replies + ~5 reviews ≈ 7 min. The app may run out of reply situations from 0.3 (8–12 per unit), and **replies repeat**. Assumption: the PLAN doesn't say what a light day serves when unit replies are used up.
- Nothing tells her she has stopped progressing. The streak (5/7 days) says "great"; points are small but still go up.
- **Month 3 "then vs now":** her first reply next to today's, and they're nearly the same. **"Retention 90%"** (she reviews well). She feels confused, then guilty: "8 weeks for nothing?"
- **Month 3:** her parent recovers; she does one full lesson and new items return. She goes back to light days in week 2. **Month 5:** asks her daughter "is this app working?"; stops in **month 5**.
- **Level at 6 months:** speaking A2+ (gained from replies only). **12 months:** A2+ (quit). PLAN §3 (20 min → B1 in 10–12 months) assumes full lessons. Light days aren't in the table.

**5. Ratings.**
| Area | ★ | Reason |
|---|---|---|
| Onboarding | 4 | The light-day promise is what sold it to her. |
| Placement | 4 | Right. |
| Daily lesson length | 4 | The 12-min light day fits her life. |
| Reply practice | 4 | Hospital situations are her life. |
| Hints | 4 | Clear. |
| Listening cycle | 3 | Barely used. |
| Pronunciation minute | 3 | Barely used. |
| SRS review load | 4 | Light (nothing new). |
| Unit check / strengthen | 3 | Never reached one. |
| Weekly streak | 5 | Kept her coming for 2 months. |
| "Then vs now" | 2 | Showed no progress with no explanation of why. |
| Arabic UI | 5 | Good. |
| Offline | 4 | Fine in the car park. |

**Avg 3.8.**

**6. Quote.** «اليوم الخفيف ينقذك في أيام الدوام الصعبة، بس انتبهي: إذا سويتي بس الخفيف شهرين ما تتقدمين، التطبيق ما يقول لك هالشي.»

**7. Top problem:** a streak built on light days hides that the learner has stopped moving forward. The light day has no path to progress. **Top suggestion:** (a) give the light day **1–2 new chunks** with an own sentence (within the ≤5 cap), so units still advance slowly. (b) After 2 weeks of only light days, show an honest, blame-free note: "اليوم الخفيف يحفظ اللي تعلمتيه؛ عشان تتقدمين تحتاجين درس كامل مرة أو مرتين بالأسبوع — تقدرين تقسمينه على جلستين". (c) Light days should draw replies from **previous units** when the current unit's replies are used up.

---

## E-10 — Yousef (2 hours a day, hits the new-item cap)

**Card.** 27, Doha, Qatar. Between jobs, preparing for an airline ground-staff application (English interview + IELTS 6). Reading B1, listening B1, speaking A2+, writing A2+. **Goal:** B2 in 6 months. **Minutes he *wants*:** 120. **Phone:** iPhone 15. **Motivation:** urgent and intense. **Constraints:** none (lots of time); job-search stress. **Personality:** maximiser, reads every guide.

**1. Onboarding.** Options are **20 / 25 / 30 only** (`MINUTE_OPTIONS`; `validateImport` even rejects any other value in a backup). He picks 30, then asks "how do I do 2 hours?". The estimate text for 30 says "C1 within ~2 years". PLAN §3 has a "ساعة + ساعة → C1 ~1.5 years" row, but the app can't be set to it.

**2. Placement.** Vocab B1+; grammar 12/20; reply 3/4. **Result:** "الفهم B1 · الكلام A2+ · البداية 0.4". Fit: right.

**3. Weeks 1–4.** Day 1: the 30-min lesson ends; he presses "ابدأ درس اليوم" again. Assumption: the PLAN doesn't say whether a second lesson is allowed. If allowed, the new cap (≤8/day) is already used, so lesson 2 is review (few due) + pattern (same) + listening + replies. By day 4 he does 1 lesson + 90 min of external listening (logged) + re-reads stories.
> **R1 (prompt_ar):** "في مقابلة الشغل سألوك ليش تبي تشتغل في المطار. جاوب."
> **Attempt 1:** "Because I like to deal with peoples and I want work in international environment."
> **Hint:** *I enjoy dealing with people*, *an international environment*; tip "*people* جمع أصلاً؛ و *a/an* قبل *environment*".
> **Attempt 2:** "I enjoy dealing with people and I want to work in an international environment."
> **Model:** "I really enjoy dealing with people, and I'd love to work in an international environment like an airport."
> **Learns:** *enjoy + -ing*, articles.

> **R2 (prompt_en):** "Describe a time you dealt with an angry customer."
> **Attempt 1:** "In my last job a customer was very angry because his order was late, I listen to him and I make sorry and I give him discount."
> **Hint:** *listened calmly*, *apologised*, *offered him a discount*; tip "الماضي، و *apologise* بدل *make sorry*".
> **Attempt 2:** "In my last job a customer was angry because his order was late. I listened calmly, apologised and offered him a discount."
> **Model:** same + "and by the end he thanked me."
> **Learns:** past narrative, collocations (*offer a discount*).

> **R3 (prompt_ar, ask):** "اسأل المسؤول متى بيردون عليك بنتيجة المقابلة."
> **Attempt 1:** "When you will tell me the result?"
> **Hint:** *When can I expect*, *hear back*.
> **Attempt 2:** "When can I expect to hear back?"
> **Model:** "When can I expect to hear back from you?"
> **Learns:** inversion; *hear back*.

**4. Months 2–6+.** **The cap problem.**
- 8 new chunks/day × 30 days ≈ 240 chunks/month. That's fast (Bridge + B1 = 18 units × ~32 ≈ 580 chunks → ~2.5 months), but the rest of his 2 hours is *outside* the app's structure.
- **Content pipeline:** under the PLAN, M2 ships units 0.1–0.3 and the rest comes in batches (M5, M6+). He finishes all content that exists in **~2 weeks** and then waits. The PLAN's promise "باقي المحتوى ينزل قبل ما توصله" fails for heavy users.
- **Vocabulary ceiling:** the whole curriculum is 40 units × 25–40 chunks ≈ **1,000–1,600 chunks**. Oxford 3000 + 5000 + AWL is roughly 5,000+ headwords. Even with several headwords per chunk, the app covers a fraction. A 2-hour learner exhausts the app well before C1 vocabulary. Assumption: the AWL and Oxford 5000 are "selection" lists, not a promise to cover them, but the PLAN §3 text reads like coverage.
- He keeps going: 30-min lessons + 90 min external (podcasts, IELTS videos). External minutes give points but not level progress (correct by the PLAN).
- **Month 3:** he applies; the interview goes OK.
- **Month 4:** IELTS writing task 2 (250 words) — the app has nothing for it, and the phase-exam writing (B1 ~60 words) is too short. He moves to IELTS books for writing and keeps the app for SRS and replies. **Does not quit**; uses the app 30 min + external.
- **Level at 6 months:** speaking B1+, listening B2− (from heavy external input). **12 months:** speaking B2−, writing B1+ (no writing feedback). PLAN §3 "ساعة + ساعة → B2 ~8 months" isn't reached for speaking, because the extra time wasn't output practice.

**5. Ratings.**
| Area | ★ | Reason |
|---|---|---|
| Onboarding | 4 | Clear, but no option above 30. |
| Placement | 4 | Right. |
| Daily lesson length | 2 | Can't do more; the cap is a wall. |
| Reply practice | 4 | Interview situations are useful. |
| Hints | 4 | Good. |
| Listening cycle | 3 | Fine; he outgrows the synthetic voice by month 3. |
| Pronunciation minute | 3 | OK. |
| SRS review load | 3 | Fine at 8/day; at 2 lessons/day the reviews would double. |
| Unit check / strengthen | 4 | Passes; feels fair. |
| Weekly streak | 3 | Meaningless for someone who studies daily. |
| "Then vs now" | 4 | Clear growth. |
| Arabic UI | 4 | Fine. |
| Offline | 4 | n/a. |

**Avg 3.5.**

**6. Quote.** «إذا عندك وقت كثير التطبيق ما يكفيك لحاله: 8 عبارات باليوم وخلاص، والباقي لازم تدور له مصادر برا. بس تمارين الرد على أسئلة المقابلة ممتازة.»

**7. Top problem:** no way to use extra time on *output*. The new-item cap blocks more chunks; extra minutes go to input only. **Top suggestion:** keep the new cap (it's research-backed), but add an **"extra practice" mode** after the daily lesson. It gives more reply situations from *already-learned* units, earlier replies to redo ("say it again" without the ≤2/week limit), and the paragraph task (see E-02). Unlimited, no new items, no extra reviews. Allow 45/60 in Settings for the budget split.

---

## Group summary

| id | level at start (R/L/S/W) | minutes | quit? (month) | level at 6 mo (production) | level at 12 mo (production) | avg ★ | top problem |
|---|---|---|---|---|---|---|---|
| E-01 doctor | C1/B2+/B2/B2 | 20 | yes, month 6 (keeps SRS) | S B2 · W B2+ | S B2 · W B2+ | 2.8 | No accuracy feedback in free output; placement misses fossilized errors |
| E-02 PhD | C1/B2/B1+/B2 | 30 | no (dip month 7–9) | S B1+ · W B2+ | S B2 · W C1− (with outside editor) | 3.2 | No paragraph-level writing practice before the C1 exam |
| E-03 manager | B2/B2/B2−/B1+ | 25 | yes, month 8 | S B2 · W B2− | S B2 · W B2− | 3.2 | Placed at B1 for grammar → forced through irrelevant B1 topics |
| E-04 translator | C1/B2/B1+/B2+ | 25 | lesson month 4, SRS to month 9 | S B1+ · W C1− (not from app) | S B2− · W C1 | 2.8 | keyChunk matching flags correct C1 alternatives; Arabic prompts → translation |
| E-05 lost phone | B1/A2+/A2/A2 | 20 | gap months 7–9, returns | S A2+/B1− | S B1 | 3.8 | Restoring from WhatsApp/iCloud not explained; deviceCheck restored |
| E-06 old iPhone | B1/A2/A2−/A2 | 20 | no | S A2+ | S B1− | 3.4 | Listening fully depends on device voice; no fallback |
| E-07 offline 2 wks | B1/B1−/A2+/A2+ | 25 | no | S B1 | S B1+/B2− | 3.8 | SW update drops runtime-cached content; next phase not prefetched |
| E-08 gamer | A2+/A2+/A2/A2− | 25 | yes, month 2 | S A2 | S A2 | 2.8 | Self-graded SRS + show-model + paste lets him skip retrieval |
| E-09 light days | B1/B1−/A2/A2 | 20 | yes, month 5 | S A2+ | S A2+ | 3.8 | Light-day streak hides zero progress; light day has no forward path |
| E-10 2 h/day | B1/B1/A2+/A2+ | 30 (wants 120) | no | S B1+ | S B2− · W B1+ | 3.5 | Extra time can't go to output; content and new cap are a wall |

**Group average ★ 3.3.** Advanced learners (E-01–E-04) average **3.0**; edge cases average **3.5**. 5 of 10 quit or stop the full lesson within a year.

---

## Top 5 issues (ranked by how many learners hit them)

### 1. Free output gets no real feedback; "self-marked" can't see the errors that matter from B2 up — **7 learners** (E-01, E-02, E-03, E-04, E-08, E-09, E-10)
The difference view compares against a model. KeyChunk matching only shows whether a chunk is present. It doesn't catch *the evidence suggest*, *worth to review*, dangling participles, comma splices, *choosed*, or over-claiming. At B2–C1 these are the remaining errors, and the learner can't notice them alone. The matcher can also be gamed by pasting chunks (E-08) and penalises correct alternatives (E-04). The C1 phase exam writing part (200+ words) has no stated grader.
**Fix (within PLAN rules, no AI in v1):**
- (a) Each Reply gets an authored **`checks_ar[]`**: 2–4 yes/no self-check questions tied to the expected Arab-learner errors. Examples: "استخدمت *a/an* قبل الاسم المفرد؟", "الفعل بعد *will/can* بدون -ing؟", "*evidence/information* بدون s؟". They're shown at the difference step.
- (b) Automatic **pattern flags** in `match.js` from `arabic-l1-errors.md` #1–#9 (*I am agree*, *discuss about*, modal + -ing/-ed, resumptive *it* after *that*, danger-word spelling). These are already recommended in that file.
- (c) Score "excellent" on **attempt 1 only**.
- (d) The phase-exam writing is scored with an authored checklist rubric + anchored sample answers, and the app says plainly that it's a self-check.
- (e) Write in PLAN §4 that C1 free writing and speaking need outside feedback, and move the optional AI tutor add-on forward **for B2+ only** when the user approves it.

### 2. Advanced learners: placement ceiling, one production level, and topics locked to grammar — **5 learners** (E-01, E-02, E-03, E-04, E-10)
Placement vocab stops at C1; Part C objective items (word order, tense choice) can't tell B2 from C1 production. A single "production" level hides speaking B1+ vs writing B2+ (E-02, E-04). A grammar gap sends a B2 manager through B1 hotel/restaurant units (E-03). C1 replies are capped at 4 sentences.
**Fix:**
- (a) Add a C1–C2 vocab band and 3–4 harder grammar items (inversion, cleft, mixed conditional) so the top isn't flat.
- (b) Report production as **speaking + writing** separately (`placement.production` becomes `{ speaking, writing }`). Writing comes from a short typed reply, speaking from a dictated one; anchors are self-rated, and the lower one sets the start unit.
- (c) Extend "skip chunks the test proved you know" to **skip whole units** whose pattern items were all correct and whose chunks score known in Part A. The learner still gets the reply situations of a skipped unit as review.
- (d) From B2, author mostly **`prompt_en`** situations, with Arabic only where translation isn't the risk.

### 3. Listening and pronunciation depend completely on the device voice — **4 learners** (E-01, E-04, E-06, E-05)
Compact or robotic voices on older or Arabic-language iPhones, possible cut-offs, and 500–800-word C1 stories in a synthetic voice drive E-01 and E-04 away from listening. E-06 gets almost nothing from listening and pronunciation. The phase exam's listening part uses the same voice.
**Fix:**
- (a) Record the device's best voice quality in `deviceCheck`. If it's below Enhanced, show "صوت جهازك ضعيف" with the download path *and* its size, and let the learner continue in **read-along mode**: text shown from the start, comprehension questions not counted toward the level bar.
- (b) Move the PLAN §5.3 optional natural-audio files earlier: Bridge/B1 stories first (they're short, ~1 MB each), and C1 stories split into shorter segments.
- (c) Make the pronunciation minute's sound list **level-aware**: p/b, clusters → Bridge/B1; word stress and schwa → B2/C1 (per `arabic-l1-errors.md` P5).

### 4. Self-graded review and checks can be gamed, and the PLAN doesn't say checks are auto-scored — **4 learners** (E-08, E-03, E-01, E-10)
"Easy" on every card stretches the intervals, then everything comes due together into a wall of lapses (E-08, partly E-03). "Show model now" with no attempt skips production. If unit and monthly checks were self-graded, the level bar ([ق-16]) would also lie.
**Fix:**
- (a) Item cards become **type-first** (the learner types the English before seeing the answer); the matcher proposes the grade, and the learner can lower it but can't raise a miss to Good/Easy. Sentence cards can stay self-graded.
- (b) Write into PLAN §4.3/§4.4 that **unit checks, monthly re-tests and phase exams are typed and auto-matched**, never self-graded (the writing part uses the rubric in fix 1d).
- (c) "Show model now" still works but stores `attempt1Empty: true` in `Attempt`, so that reply comes back sooner. That's allowed, because it's a missed item, not a shortened interval.

### 5. Offline content and device-change robustness — **4 learners** (E-07, E-05, E-06, E-01)
`sw.js` precaches only the shell. Content is cached on first fetch, and a version bump's `activate` deletes the old cache, **including runtime-cached content** (E-07 lost content offshore). The next phase file isn't prefetched. On a new phone, the restore path from WhatsApp/iCloud isn't explained, `meta.deviceCheck` is restored so the speech check is skipped on new hardware, and on older Safari `persist()` may be denied (E-06).
**Fix:**
- (a) Precache the **content files for the current and next phase** in the SW install step, and during `activate` copy any `content/` entries from the old cache before deleting it.
- (b) Settings: "جاهز للعمل بدون نت حتى الوحدة X ✓".
- (c) Restore: a 3-step help ("من الواتساب: افتح الملف ← مشاركة ← حفظ في الملفات") and an export hint "احفظها في iCloud Drive مو في الجوال".
- (d) Don't import `meta.deviceCheck` (it belongs to the device); run the speech check again on the new phone.
- (e) Add these cases to the app-tester checklist: an SW update while offline, then reload.

**Runners-up:**
- Light-day loop with no progress signal: E-09, E-01, E-06 (3 learners). Fix in E-09 §7.
- No outlet for extra time: E-10, E-07, E-02 (3). An "extra practice" mode with no new items and no extra reviews; allow 45/60 in Settings.
- No in-app "report a wrong model answer": E-04. Add a note field saved in the backup file.

---

## Can a self-marked app take someone to C1? (group verdict)

- **Yes, for:** vocabulary range (AWL and C1 collocations via SRS), reading, grammar knowledge, and **sentence-level** hedging and formal chunks. E-02 and E-04 got real value here.
- **Not on its own, for:** C1 free writing (paragraphs and essays) and C1 speaking (presentations, Q&A). The deciding factor in the simulation was **outside feedback**. E-02 (editor + supervisor) and E-04 (her own professional editing) moved toward C1. E-01 and E-03, with no outside feedback, stayed at B2 in output, and the app's "passes" made them think their errors were fine.
- **What the PLAN should say honestly** (same honesty rule as the time estimates): "التطبيق يوصّلك C1 في المفردات والفهم والجمل؛ الكتابة والكلام الحر في C1 تحتاج تصحيح خارجي (مدرّس، زميل، أو مدرّس الذكاء الاصطناعي الاختياري لاحقاً)."
- Time: the PLAN §3 table is cumulative from A2+ and has **no row for B2 starters**. From ~200 h B2→C1, at 20–30 min/day app-only (~10–15 h/month) a B2 learner needs ~14–20 months, longer than all 4 advanced personas stayed.

## Open questions in the PLAN found by this group
1. How unit checks, monthly re-tests and phase-exam writing are scored (typed + auto-matched vs self-graded).
2. Who or what decides an "excellent reply" (8 points).
3. Whether a second daily lesson is allowed after the new cap is used.
4. What a light day serves when the current unit's replies are used up, and whether units can advance on light days.
5. Whether a learner placed into B2/C1 must pass earlier phase exams for the certificate.
6. Whether the next phase's content is prefetched for offline use.
7. Whether `meta.deviceCheck` should survive a restore to a new device.
