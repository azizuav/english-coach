# Group C — 10 simulated learners matching the real user (2026-12-20)

> **Model simulations, not real people.** Use them to find weak spots, not as proof the method works.
> Profile for all 10: Gulf-Arabic speakers, comprehension A2+/B1, speaking/writing A2, goal C1, iPhone, weak internet.
> Built only from `PLAN.md` §3–§8, `docs/STYLE.md`, `research/notes/arabic-l1-errors.md`, `research/debate/OUTCOME.md`. Features after M1 are simulated **as written in PLAN.md**; where the plan is silent I say "spec gap" and assume the simplest reading.

---

## 0. Assumptions used for every learner (derived from PLAN.md)

**Unit pace.** A unit = 25–40 chunks + 8–12 reply situations + 1 story. New chunks ≤5/day at 20 min, ≤8 at 25–30 (saved story sentences count inside that limit). So a ~32-chunk unit takes **~7–9 study days at 20 min** and **~5–6 at 25–30**, plus a unit check on day 3 of the next unit and a consolidation unit (~4 days) every 3–4 units.
- Bridge (6 units + 2 review units) ≈ 8–10 weeks at 20 min, 6–7 weeks at 25–30.
- B1 (12 units + ~3 review units) ≈ 4–5 months at 20 min, ~3–3.5 months at 25–30.
- So **months 4–9 are almost entirely B1 units** with the same 5-step lesson every day.

**Review load (the most important number in this study).** Cards entering SRS per study day at 20 min: ~5 chunk/sentence cards + 1–2 pattern-drill cards + **3–4 reply re-test cards** ([ق-18]: every reply situation comes back as a spaced card). SM-2 steady state is roughly 5–7 reviews/day per new card/day, so by month 2–3: **~50–70 due cards/day, of which ~15–20 are reply re-tests**. A flashcard takes ~8 s; a reply re-test (type a full reply) takes 45–90 s. That is **~7 min of flashcards + ~15–25 min of reply re-tests** against a review slice of **6 min (20) / 7 min (25)**.
- **Spec gap:** PLAN does not say whether reply re-test cards share the 60-card cap or the 6–7 min slice. Either the lesson silently runs 35–45 min, or the 60 cap hits and new items pause most days from month 3. Both happen to the learners below.
- After any gap of 5+ days the due pile jumps to 150–400. The plan's only rule is "new pauses, intervals never shortened". There is **no catch-up plan**.

**Reply feedback.** The hint = "key chunks you did not use + one Arabic tip" (§5.4). Matching is flexible spelling of **keyChunks only**. Nothing in the plan detects the learner's *other* errors (missing *be*, articles, missing *did*, verb form). The "difference vs model" is a comparison with one model; a free reply that differs in every word gives a noisy diff. I simulate exactly that.

**Speaking.** "Speaking" = keyboard dictation into the reply field. iOS dictation auto-corrects and capitalises, so many speaking errors disappear (*I go yesterday* stays, but *pen/ben*, missing endings, epenthesis vanish). There is no time pressure, no interlocutor. This caps the speaking gains the app can honestly claim.

**Plan estimates to compare against (§3):** 20 min app only → B1 10–12 months, B2 ~2.5 years. 20 + 20 listening → B1 5–6 months. 25 + 30 → B1 ~4 months, B2 ~14 months. All levels below are **production (speaking/writing)** unless marked.

---

## C-01 — Faisal

| Field | |
|---|---|
| Age / job / country | 29, mechanical engineer (contractor at a petrochemical plant), Saudi Arabia (Jubail) |
| Real level | Reading B1, listening B1 (YouTube tech videos), speaking A2, writing A2+ (work emails copied from templates) |
| Goal | Lead meetings with foreign contractors without freezing; IELTS 6.5 later for a master's |
| Minutes chosen | 25 (recommended) |
| Phone habits | iPhone 13, uses it in the car park before shift and in bed; data is fine in city, dead at the plant |
| Motivation | Career, concrete; likes numbers and progress bars |
| Constraints | 6:00–16:00 days, two kids, family visits Thursday night |
| Personality | Disciplined, systematic, slightly impatient with "school" content |

**1. Onboarding.** Picks 25 because it says "recommended" and the estimate for B2 looks reasonable. Fixed time: "بعد صلاة الفجر" — then changes his mind because Fajr is 4:30 and he leaves at 5:30; picks "after Isha". Sets the iPhone reminder following the guide in 2 minutes. Confusion: the estimate table says "B1 in ~4 months" only if he also listens 30 min outside the app; he misses the footnote and assumes 25 min alone gets him there.

**2. Placement.** Part A (vocab yes/no): ~3,500-word estimate, rejects pseudowords correctly — accurate. Part B (grammar gap-fill): 16/20 — he *recognises* present perfect, conditionals, passive. Part C (word order + tense choice + self-rating with anchors): objective items 4/4, self-rates "between A2 and B1".
Output: "comprehension B1, speaking A2+, start at unit 0.5". **Too high for his production.** His free replies (below) are A2 with frequent missing *be*/articles. Part C never asks him to *write* anything, so recognition hides the gap. He skips 0.1–0.4, which include exactly the past-simple question unit (0.3, *Did you…?*) he needs.

**3. Weeks 1–4.** Typical day (after Isha, 27–30 min): review 4 min (few cards yet), 8 new chunks + own sentence 6 min, pattern 2 min, story segment 5 min, 3 replies 8 min. Lesson runs ~3–5 min over the estimate because typing on the iPhone is slow; he does not mind.

Reply 1 — unit 0.5 (requests)
- Prompt: "أنت في اجتماع مع مقاول أجنبي. اطلب منه يرسل لك جدول الصيانة قبل الأحد."
- keyChunks: `Could you send me…`, `by Sunday`. Model: *Could you send me the maintenance schedule by Sunday, please?*
- Attempt 1: *Can you sending me maintenance schedule before sunday please*
- Hint (as planned): missing `Could you send me…`, `by Sunday` + tip "بعد can/could الفعل بدون ing".
- Attempt 2: *Could you send me maintenance schedule by Sunday please.*
- What he learns: polite *could*, *by* for deadlines (big win, he uses *before* everywhere). What he **doesn't** learn: the missing *the*. The hint is chunk-only; the diff shows *the* in green but among four other highlighted differences (capital S, comma, question mark), so he ignores it.

Reply 2 — unit 0.6 (preferences)
- Prompt: "زميلك سألك: تفضّل تشتغل في الموقع ولا في المكتب؟ قل له المكتب لأنه أهدأ وتقدر تركّز."
- keyChunks: `I prefer…`, `because`, `focus on`. Model: *I prefer the office because it's quieter and I can focus on my work.*
- Attempt 1: *I prefer office because it more quiet and I can concentrate.*
- Hint: missing `focus on` + tip "اللغة الإنجليزية تحتاج is: *it's quieter*".
- Attempt 2: *I prefer the office because it is more quiet and I can focus on my work.*
- Learns: *it is* (the tip happened to hit his error). Still *more quiet*; the model shows *quieter* but nothing explains it. Note: *concentrate* was correct and natural but counted as "missing chunk" — he feels punished for a good synonym. **Alternatives list must include it**, or the hint misleads.

Reply 3 — unit b1-08 preview he reaches in week 4 ("work and meetings")
- Prompt: "المدير سألك ليش المشروع تأخر. قل له إن القطع ما وصلت للحين وإنك تتوقع توصل الأسبوع الجاي."
- keyChunks: `haven't arrived yet`, `I expect…`. Model: *The parts haven't arrived yet. I expect them next week.*
- Attempt 1: *The parts not arrive until now, I think it will come next week.*
- Hint: missing `haven't arrived yet`, `I expect` + tip "لا تقول until now، قل yet في آخر الجملة".
- Attempt 2: *The parts haven't arrive yet. I expect it next week.*
- Learns *yet* placement. Persisting: *arrive* (no -ed), *it* for plural. Neither is flagged. He rates this a "good" reply because the chunks are all green.

**4. Months 2–12.**
- Month 2: due cards ~55/day. Review step takes 11–14 min (reply re-tests are slow); lesson = 33–35 min. He keeps going but trims external listening to 0.
- Month 3: unit check on 0.6 → 72% pass. The **first unit check of a unit he never studied (0.5 skipped part)** is fine, but the reply items show the same article/be errors; score is chunk-based so he passes. No signal that his grammar is stuck.
- Month 4–6 (boredom): every evening the same five steps. Stories in the iPhone voice ("Samantha"/"Daniel") are clear but flat; he starts tapping "show text" immediately, skipping the predict and blind-listen steps. Pronunciation minute: skips 80% of days ("no score, no point"). He likes the "then vs now" screen in month 4 — his first reply vs now is visibly better — and that carries him through month 5. Month 6: 4–5 days/week, still above the weekly streak threshold.
- Ramadan (month 8): switches to light days for 3 weeks; review pile tolerable because he never stopped.
- Months 7–9: plateau feeling. The level bar moves one notch in 3 months because it only moves on delayed checks. He wants "something new" — e.g. a long email or a 1-minute voice reply — nothing in the plan changes format inside a phase.
- Month 12: in early B2 units.

**Where he lands.** Month 6: speaking/writing **A2+/B1−** (plan for 25 min without the 30 min listening: between "20 app" and "25+30" → ~B1 at 6–8 months, so slightly behind). Month 12: **B1**, reading B2. Stays.

**5. Ratings**
| Area | /5 | Reason |
|---|---|---|
| Onboarding | 4 | Fast, clear; missed that the estimate assumes outside listening |
| Placement | 3 | Put him in 0.5 — too high for his writing |
| Daily lesson length | 4 | Runs 30+ but he accepts it |
| Reply practice | 4 | The best part; feels like work English |
| Hints | 3 | Good for chunks, blind to his real errors |
| Listening cycle | 3 | Useful early, robotic voice by month 4 |
| Pronunciation minute | 3 | Fine but he skips it |
| SRS review load | 2 | Reply re-tests make review take twice the budget |
| Unit check / strengthen | 4 | Fair, quick |
| Weekly streak | 4 | Humane, fits his life |
| "Then vs now" | 5 | The thing that kept him going in month 5 |
| Arabic UI | 5 | Natural |
| Offline | 5 | Worked at the plant |

**6. Quote.** "التطبيق زين للرد والشغل، تحس إنك تكتب إيميلات حقيقية. بس المراجعة تطوّل، والصوت يملّ بعد كم شهر. والأغلاط حقتي في a و the محد قال لي عنها."

**7. Top problem:** feedback never touches his persistent grammar errors (articles, *be*, -ed). **Top suggestion:** per-reply "error traps" for predictable Arab-L1 errors, shown in the hint.

---

## C-02 — Salem

| Field | |
|---|---|
| Age / job / country | 24, soldier (signals corps, sergeant), Oman |
| Real level | Reading A2+, listening B1 (films, PUBG voice chat), speaking A2, writing A2− (rarely writes English) |
| Goal | Pass an English course required for a training posting abroad in 18 months |
| Minutes chosen | 20 |
| Phone habits | iPhone 11, phone handed in during some duties; barracks Wi-Fi weak; field exercises with no signal or charging for 1–3 weeks |
| Motivation | External (posting), competitive |
| Constraints | Rotating duty: 7 days on base, 3 off; field exercises every ~2 months |
| Personality | Energetic, likes challenges and scores, hates "school" tone |

**1. Onboarding.** Picks 20 ("ما عندي وقت"). Fixed time: "after Isha" — but on duty days Isha is a guard shift. The onboarding allows **one** fixed time; he needs two (base days vs off days). Reminder guide works.

**2. Placement.** Vocab ~2,400 (some pseudowords accepted: he taps "yes" fast — the pseudoword penalty correctly pulls the score down). Grammar 10/20. Part C objective 2/4. Self-rating "B1" (overconfident; his speaking via games is fluent-ish but broken). Output: "comprehension B1, speaking A2, start at 0.2". **Reasonable.** He's annoyed it says A2: "أنا أتكلم مع أجانب في اللعبة".

**3. Weeks 1–4.** Base weeks: light days mostly (12 min in the guard room). Off days: full 20 min.

Reply 1 — unit 0.2 (routine)
- Prompt: "زميلك الأجنبي في الدورة سألك: وش تسوي الحين؟ قل له إنك تشتغل على الراديو وبتخلّص بعد ساعة."
- keyChunks: `I'm working on…`, `in an hour`. Model: *I'm working on the radio. I'll be done in an hour.*
- Attempt 1 (dictated): *I working in the radio now, I finish after one hour.*
- Hint: missing `I'm working on`, `in an hour` + tip "لا تنسى am: *I'm working*".
- Attempt 2: *I'm working on the radio, I finish in an hour.*
- Learns *I'm + -ing*, *in an hour* (vs Arabic "بعد ساعة" → *after one hour*). Model shows *I'll be done*; he copies it next time — good.

Reply 2 — unit 0.3 (past)
- Prompt: "صديقك سألك وش سويت في الإجازة. قل له رحت مسقط وزرت أهلك ولعبت كورة."
- keyChunks: `went to`, `visited my family`, `played football`. Model: *I went to Muscat, visited my family and played football.*
- Attempt 1: *I go to Muscat and visit my family and play football with my friends.*
- Hint: missing `went to`, `visited my family`, `played football` (all three — because the matcher sees present forms) + tip "الماضي: go → went".
- Attempt 2: *I went to Muscat and visited my family and played football with my friends.*
- Learns past forms. The hint reading "you missed all 3 chunks" feels like a zero score; he says "كلها غلط؟" — the hint wording should say "almost: use the past form".

Reply 3 — unit 0.3 (asking)
- Prompt: "اسأل المدرّب: هل وصل الجدول الجديد؟ ومتى بدأت الدورة؟"
- keyChunks: `Did … arrive?`, `When did … start?`. Model: *Did the new schedule arrive? When did the course start?*
- Attempt 1: *The new schedule is arrived? When the course start?*
- Hint: missing both + tip "السؤال في الماضي يحتاج did: *When did the course start?*"
- Attempt 2: *Did the new schedule arrived? When did the course start?*
- Learns *did*-questions. Keeps *did … arrived* — not in the keyChunk variant list as an error, so the flexible matcher **accepts** it ("variants" include *arrived*). **Risk: variants built for flexibility can accept the exact Arab-L1 error.** Authors need a "wrong forms" list too.

**4. Months 2–12.**
- Weeks 5–8: weekly streak fails on base weeks (he manages 3–4 days). The streak is fixed to the calendar week, his rota is 10 days. Streak shows 0, then 1, then 0.
- Month 3: 2-week field exercise, phone off. Returns to **~240 due cards**, "Welcome back" (he likes the no-guilt tone) and "Reviews first today" — no new content for **9 days** while he works the pile at 6 min/day (the light day doesn't touch the pile much). Points barely move. By day 6 he is grading everything "Easy" to clear it — which pushes the forgotten cards out by weeks (silent damage).
- Month 4: second exercise announced. Opens app twice. **Quits month 4.** Last state: unit 0.4.

**Where he lands.** Month 6: **A2** writing, A2+ speaking (from games, not the app). Month 12: same + course on base. Plan estimate (20 min app only → B1 10–12 months) would have been plausible had he stayed.

**5. Ratings**
| Area | /5 | Reason |
|---|---|---|
| Onboarding | 4 | Quick, but only one fixed time |
| Placement | 3 | Right level, but felt insulting |
| Daily lesson length | 3 | 20 fine off-duty, too long on duty |
| Reply practice | 4 | Liked it, especially dictation |
| Hints | 3 | "You missed 3 chunks" felt like zero |
| Listening cycle | 3 | OK, slow for him (his listening is the strong skill) |
| Pronunciation minute | 2 | Felt childish |
| SRS review load | 1 | The 240-card wall killed it |
| Unit check / strengthen | 3 | Only did one |
| Weekly streak | 1 | Calendar week vs 10-day rota |
| "Then vs now" | 3 | Saw it once |
| Arabic UI | 5 | Clear |
| Offline | 4 | Worked, but he never pre-loaded the next phase |

**6. Quote.** "التطبيق حلو بس إذا غبت أسبوعين يطلع لك جبل مراجعات وما تقدر تتعلم شي جديد. للعسكري اللي عنده تمارين ميداني صعب يمشي معه."

**7. Top problem:** post-gap review wall with no return plan. **Top suggestion:** "return mode" — after 5+ days away, show only as many overdue cards as fit the time slice, most-at-risk first, and keep 2–3 new chunks flowing.

---

## C-03 — Maryam

| Field | |
|---|---|
| Age / job / country | 31, staff nurse (medical ward), Kuwait |
| Real level | Reading B1 (charts, protocols), listening B1 (Indian/Filipino colleagues, doctors), speaking A2+, writing A2 (short notes) |
| Goal | Speak confidently with doctors and patients' families; later a master's abroad |
| Minutes chosen | 20 |
| Phone habits | iPhone 14; studies on break or after night shift in the car |
| Motivation | Professional pride, embarrassment in handovers |
| Constraints | 12-h rotating shifts (2 days, 2 nights, 3 off), 2 children, husband works Gulf hours |
| Personality | Conscientious but exhausted; gives up on things that "blame" her |

**1. Onboarding.** Picks 20 — reads the honest estimate ("B1 in 10–12 months") and almost closes the app: "سنة؟". Then sees "20 + 20 listening = 5–6 months" and plans to listen in the car. Fixed time: impossible — her shifts rotate; she picks "after Isha" knowing it's wrong half the time.

**2. Placement.** Vocab ~3,000; grammar 13/20; Part C 3/4; self-rating "A2" (modest). Output "comprehension B1, speaking A2, start 0.3". **About right**, maybe slightly low for speaking (she talks every day at work, with errors).

**3. Weeks 1–4.** Day shifts: light day at break. Night shifts: nothing, or a full lesson at 3 a.m. on a quiet ward. Off days: full lesson + kids interrupt — resume-anywhere is used 2–3 times per lesson and works.

Reply 1 — unit 0.3
- Prompt: "الدكتور سألك: المريض أكل اليوم؟ قل له إنه أكل شوي في الصبح بس رفض الغدا."
- keyChunks: `a little`, `refused`, `this morning`. Model: *He ate a little this morning, but he refused lunch.*
- Attempt 1: *Yes he eat little bit in morning but he refuse the lunch.*
- Hint: missing `this morning`, `refused` + tip "الماضي: eat → ate".
- Attempt 2: *Yes he ate little bit this morning but he refused the lunch.*
- Learns *ate*, *this morning*. Keeps *the lunch* (Arabic generic *al-*) and *little bit* without *a* — both in the top-3 Arab errors, neither flagged. Model has *a little*; she does not notice.

Reply 2 — unit 0.4 (plans)
- Prompt: "زميلتك سألتك: وش بتسوين بعد الدوام؟ قولي لها بتروحين تجيبين عيالك من المدرسة وبعدين بترتاحين."
- keyChunks: `I'm going to`, `pick up`, `get some rest`. Model: *I'm going to pick up my kids from school, then get some rest.*
- Attempt 1: *I will going to take my children from the school and after I will sleep.*
- Hint: missing `pick up`, `get some rest` + tip "will وgoing to لا تجمعهم: *I'm going to…*".
- Attempt 2: *I'm going to pick up my children from the school and then get some rest.*
- Good gain: *pick up* replaces *take*, the tip hits her error. *from the school* stays.

Reply 3 — unit 0.5 (requests, she asks)
- Prompt: "تبين من زميلتك تغطي عنك نص ساعة عشان عندك موعد. اطلبي منها بأدب."
- keyChunks: `Could you cover for me`, `for half an hour`. Model: *Could you cover for me for half an hour? I have an appointment.*
- Attempt 1 (dictated in the car): *Can you cover me for half hour, I have appointment.*
- Hint: missing `Could you cover for me` (*cover me* is a near miss — the matcher rejects it) + tip "*for half an hour* فيها an".
- Attempt 2: *Could you cover for me for half an hour, I have appointment.*
- Learns *cover for me* (real nurse English). Still *have appointment*.

**4. Months 2–12.**
- Weekly streak: her 7-day pattern (2D/2N/3off) gives 4 study days in many weeks → streak fails ~half the weeks even though she studies ~17 days a month. The streak tells her she is failing when she isn't. She stops looking at it by month 3.
- Month 3 unit check (0.4): 58% → strengthen day. She reads "strengthen" as "you failed" ("يعني رسبت؟"). The plan says it never locks — but the message tone matters.
- Months 4–9 (boredom + exhaustion): B1 units "travel", "hotel", "restaurant" — none about hospital. The health unit (B1 "الصحة والطبيب") is written from the **patient** side; she wants nurse-side language (handover, explaining a procedure, calming relatives). Engagement drops to 3 days/week in months 6–8. External listening: tried a graded podcast in the car, couldn't download on weak Wi-Fi at home, gave up.
- She does not quit; she settles into "light days + Friday full lesson". Review pile hovers at 80–120 due, new items paused most days → she sees the same units for weeks. Unit pace halves.
- Month 12: B1 unit 8 of 12.

**Where she lands.** Month 6: **A2+** writing, A2+/B1− speaking (job immersion helps more than the app). Month 12: **B1−**. Plan for 20 min app only: B1 at 10–12 months — she's just behind because effective study ≈ 14 min/day average.

**5. Ratings**
| Area | /5 | Reason |
|---|---|---|
| Onboarding | 3 | Honest estimate scared her; one fixed time doesn't fit shifts |
| Placement | 4 | Felt right |
| Daily lesson length | 3 | 20 too long on shift days; light day saves her |
| Reply practice | 4 | *cover for me* type chunks = real gains |
| Hints | 3 | Good when the tip hits, silent otherwise |
| Listening cycle | 2 | Too many steps when tired at 3 a.m. |
| Pronunciation minute | 2 | Can't do it on a ward or in the car with kids |
| SRS review load | 2 | Pile never clears on a shift rota |
| Unit check / strengthen | 3 | "Strengthen" felt like failing |
| Weekly streak | 1 | Calendar week punishes shift workers |
| "Then vs now" | 4 | Moved her in month 5 |
| Arabic UI | 5 | Warm, clear |
| Offline | 5 | Car, ward — always worked |

**6. Quote.** "حلو ويعلّمك تردين مو بس تحفظين، بس ما فيه شي عن شغلنا في المستشفى. والسلسلة الأسبوعية ما تمشي مع الشفتات، تحسسك إنك مقصّرة وأنتي مو مقصّرة."

**7. Top problem:** streak and fixed time assume a 7-day civilian week. **Top suggestion:** rolling-window streak (any 7 consecutive days with 5) + 2–3 named cue slots ("day shift / night shift / off").

---

## C-04 — Abdullah

| Field | |
|---|---|
| Age / job / country | 19, university student (foundation year, engineering), UAE (Al Ain) |
| Real level | Reading A2+, listening B1+ (gaming, YouTube, Netflix without subtitles), speaking A2+ (casual, slangy), writing A2 |
| Goal | Pass the foundation English exam, then "speak like the YouTubers" |
| Minutes chosen | 30 |
| Phone habits | iPhone 15, on it 7 h/day, TikTok, Discord; strong Wi-Fi at uni, weak at home in the farm area |
| Motivation | Immediate reward; compares everything to Duolingo |
| Constraints | Exams in months 2 and 5, no fixed day |
| Personality | Impatient, bored fast, skips instructions |

**1. Onboarding.** Picks 30 "عشان أخلّص أسرع". Fixed time: "before sleep" (01:00). Skips the reminder guide. Confusion: none — he skips reading.

**2. Placement.** Vocab ~2,800 (listening vocab strong, spelling weak — irrelevant here since yes/no). Grammar 15/20 (good instinct from media). Part C objective 4/4; self-rating "B2". Output "comprehension B1, speaking A2+, start 0.6". **Overplaced for writing** (his written replies are A2, below), but **bored at anything lower** — the bridge content is too slow for his listening either way. The plan's choice "start from production level" is right for learning and wrong for his motivation.

**3. Weeks 1–4.** Does 30 min for 9 days straight, then 3 days nothing, then light days.

Reply 1 — unit 0.6
- Prompt: "صاحبك الأجنبي في الديسكورد سألك وش رايك في اللعبة الجديدة. قل له إنها حلوة بس غالية شوي."
- keyChunks: `I think it's…`, `a bit expensive`. Model: *I think it's really good, but it's a bit expensive.*
- Attempt 1: *its realy good game bro but litle bit expensive*
- Hint: missing `I think it's`, `a bit expensive` + tip "*a bit* أطبع من *little bit*".
- Attempt 2: *I think its really good but a bit expensive*
- Learns *a bit*. *its* vs *it's*: is the apostrophe in the flexible matcher's ignore list (punctuation)? If yes, the error is invisible. **Spec gap** — punctuation-insensitive matching hides a real written error.

Reply 2 — b1-01 (travel/airport)
- Prompt: "في المطار، الموظف قال إن رحلتك متأخرة. اسأله كم بتتأخر وهل تقدر تغيّر الرحلة."
- keyChunks: `How long…delayed?`, `Is it possible to change…?` Model: *How long will it be delayed? Is it possible to change my flight?*
- Attempt 1: *how much late it will be? can I change flight?*
- Hint: missing both + tip "اسأل بـ How long".
- Attempt 2: *How long it will be delayed? Is it possible to change my flight?*
- Learns *Is it possible to…*. Word order *How long it will be* (no inversion — Arab-L1 #8) **passes** because the keyChunk variant `delayed` is there and matching is by chunk. The question-order error is the exact thing the unit should catch.

Reply 3 — b1-03 (restaurant)
- Prompt: "طلبك جا غلط. قل للجرسون بأدب إنك طلبت دجاج مو لحم."
- keyChunks: `I'm afraid…`, `I ordered…`, `not…`. Model: *Excuse me, I'm afraid this isn't what I ordered. I ordered chicken, not beef.*
- Attempt 1: taps **"show model now"** immediately. Copies the model.
- What he learns: nothing produced. By week 3 he uses "show model now" on ~60% of replies. Points still accrue (reply = 5). **Points reward copying.**

**4. Months 2–12.**
- Month 2: exams → 10 days off → ~200 due, new paused. Returns, grades "Easy" on everything to clear the pile.
- Month 3: unit check 0.6 → 55% (copied replies don't stick) → strengthen day. He finds it boring and skips it (allowed). Next check 52%.
- Month 4: boredom peak. Same 5 steps, iPhone TTS voice is "robot" to someone who watches native YouTubers; no variety, no social element (correctly banned leagues — but nothing replaces the "play" feeling). Pronunciation minute: 0 uses.
- **Quits month 5** (exams, then summer). Reinstalls Duolingo.

**Where he lands.** Month 6: writing **A2**, speaking A2+ (unchanged — he never really produced). Month 12: foundation English passes by his course, not the app. Plan estimate at 30 min would have been B1 at ~4–5 months — not reached because he copied.

**5. Ratings**
| Area | /5 | Reason |
|---|---|---|
| Onboarding | 3 | Fine; skipped everything |
| Placement | 2 | "Says A2+, I'm B2" — no proof shown to him |
| Daily lesson length | 2 | 30 min feels endless with the same steps |
| Reply practice | 3 | Fun in week 1, then he copies |
| Hints | 2 | Slow; he'd rather see the answer |
| Listening cycle | 2 | Too easy and robotic for his ear |
| Pronunciation minute | 1 | Never used |
| SRS review load | 2 | Pile after exams |
| Unit check / strengthen | 2 | Boring, skipped |
| Weekly streak | 3 | Didn't care |
| "Then vs now" | 3 | His replies didn't change much |
| Arabic UI | 4 | OK |
| Offline | 4 | Fine at the farm |

**6. Quote.** "التطبيق يعلّم صح بس ممل، كل يوم نفس الشي ونفس الصوت. أحطّ وريني الجواب وأخلّص، ما أحس إني أتعلم."

**7. Top problem:** "show model now" + points let him skip all production. **Top suggestion:** keep the button (plan rule), but require one attempt of ≥3 words before the model shows on days 2+ of a unit, and give 0 reply points for model-first; show the copy-rate in "then vs now".

---

## C-05 — Noura

| Field | |
|---|---|
| Age / job / country | 35, government employee (HR section, ministry), Saudi Arabia (Riyadh) |
| Real level | Reading B1, listening A2+/B1, speaking A2, writing A2+ |
| Goal | Write English emails and attend training courses abroad; long-term C1 "for myself" |
| Minutes chosen | 25 |
| Phone habits | iPhone 12, studies at a quiet desk 7:30–8:00 before work; good Wi-Fi at work, weak at her parents' farm on weekends |
| Motivation | Intrinsic, steady |
| Constraints | 3 children; Ramadan reshapes the whole day; family weekends |
| Personality | Disciplined, calm, follows instructions exactly |

**1. Onboarding.** Picks 25 (recommended) and "before work at the office". Writes the if-then plan as the guide suggests. Sets reminder. Asks: "what if Ramadan?" — no answer in the app.

**2. Placement.** Vocab ~3,200; grammar 13/20; Part C 3/4; self-rating with anchors "A2" (accurate). Output "comprehension B1, speaking A2, start 0.3". **Correct.**

**3. Weeks 1–4.** Textbook user: 25–29 min, all steps, external listening 15 min on the drive.

Reply 1 — unit 0.3
- Prompt: "زميلتك الأجنبية سألتك: كيف كان اجتماع أمس؟ قولي لها إنه كان طويل بس مفيد، وناقشتوا خطة التدريب."
- keyChunks: `It was long but useful`, `we discussed…`. Model: *It was long but useful. We discussed the training plan.*
- Attempt 1: *It was long but it was useful, we discuss about the training plan.*
- Hint: missing `we discussed` + tip "discuss بدون about".
- Attempt 2: *It was long but useful. We discussed the training plan.*
- Learns *discuss* without *about* (classic Arab-L1 extra preposition) and past -ed. Model comparison clean — her reply is close, so the diff is useful.

Reply 2 — unit 0.4
- Prompt: "مديرك سألك: متى بترسلين التقرير؟ قولي له إنك بترسلينه بكرة الصبح."
- keyChunks: `I'll send it`, `tomorrow morning`. Model: *I'll send it tomorrow morning.*
- Attempt 1: *I will send the report in tomorrow morning.*
- Hint: no missing chunk if the matcher accepts *I will send* as a variant of *I'll send it*; tip "tomorrow بدون in".
- Attempt 2: *I will send it tomorrow morning.*
- Fine. Note: here the hint has **no missing chunk**, so whether a hint appears at all depends on the tip. Good design if the tip always shows.

Reply 3 — unit 0.5 (she must ask)
- Prompt: "اتصلي على فندق واسألي إذا عندهم غرفة فاضية من ١٠ إلى ١٢ مارس."
- keyChunks: `Do you have…available`, `from … to …`. Model: *Hi, do you have a room available from March 10th to 12th?*
- Attempt 1: *Hello, there is room empty from 10 to 12 March?*
- Hint: missing `Do you have … available` + tip "السؤال يبدأ بـ Do you have".
- Attempt 2: *Hello, do you have room available from 10 to 12 March?*
- Learns the question frame. Missing *a* again (not flagged). *10 to 12 March* is fine British style; the model uses American date — make sure it's an alternative.

**4. Months 2–12.**
- Month 2–3: due ~60/day; review step 12–15 min with reply re-tests; she does the full queue every day so lessons are 35 min. Notices and mentions it: "قالوا ٢٥ دقيقة".
- **Ramadan (month 3–4):** work hours 10–3, sleep shifts, Taraweeh. The fixed "before work" slot vanishes. No Ramadan setting; she manually chooses light days for 4 weeks, at random times. Reviews pile to ~110 due; new paused **17 of 30 days**. She doesn't break, but loses ~3 weeks of progress. Eid week: zero study (family). Returns to "welcome back" + 190 due.
- Months 5–9: steady 5 days/week, weekly streak 18 weeks. Boredom shows as **mechanical** completion: she answers replies with the shortest acceptable chunk-filled sentence because the hint rewards chunk presence, not length or richness. Her writing doesn't get longer. Then vs now (month 6) shows her first reply was 9 words, now 11.
- Month 9: B1 phase exam — writing part (60 words) is hard: the app never asked her for more than 1–2 sentences. Passes vocab and patterns, **fails writing (68%)**, retakes after 3 days, passes 76%.
- Month 12: B2 unit 2.

**Where she lands.** Month 6: **A2+/B1−**. Month 12: **B1** (writing short texts), B1+ reading. Plan 25 + ~15 listening → between rows, B1 at ~6 months; she is ~3 months behind mostly due to Ramadan + review overflow.

**5. Ratings**
| Area | /5 | Reason |
|---|---|---|
| Onboarding | 5 | Clear; if-then plan works for her |
| Placement | 4 | Right start |
| Daily lesson length | 4 | Honest except the review overflow |
| Reply practice | 4 | Real situations from her job |
| Hints | 4 | Tips usually hit |
| Listening cycle | 3 | Good but long |
| Pronunciation minute | 3 | Does it, unsure it helps |
| SRS review load | 3 | Heavy, but manageable daily |
| Unit check / strengthen | 4 | Fair |
| Weekly streak | 3 | Good, except Ramadan |
| "Then vs now" | 4 | Honest, a bit thin |
| Arabic UI | 5 | |
| Offline | 5 | Farm weekends fine |

**6. Quote.** "تطبيق مرتب ويحترم وقتك ويعلمك تكتب ردود حقيقية. بس في رمضان ما يعرف وش يسوي فيك، والمراجعات تزيد على الوقت اللي قالوه."

**7. Top problem:** no Ramadan/season mode; review overflow after it. **Top suggestion:** a "Ramadan" schedule preset (slot after Taraweeh or before Suhoor, default light day, new items 2/day, reviews spread) chosen in Settings.

---

## C-06 — Hamad

| Field | |
|---|---|
| Age / job / country | 42, small business owner (car spare parts import), Qatar |
| Real level | Reading A2+, listening B1 (deals with Chinese/Indian suppliers), speaking A2+ (functional, fast, broken), writing A2− (WhatsApp, voice notes) |
| Goal | Negotiate with suppliers without his manager translating; travel to Guangzhou trade fairs |
| Minutes chosen | 20 |
| Phone habits | iPhone 15 Pro Max, always busy; uses voice notes, hates typing; travels 5–7 days every 6 weeks |
| Motivation | Practical, ROI-minded |
| Constraints | Irregular days, majlis evenings, travel, roaming data limited |
| Personality | Confident speaker, impatient with grammar, practical |

**1. Onboarding.** Picks 20. Fixed time: "after Fajr" (actually the only quiet time). Doesn't set the reminder ("أنا أتذكر"). Never does.

**2. Placement.** Vocab ~2,200; grammar **8/20** (he speaks but has never studied rules); Part C objective 1/4 (word-order items confuse him); self-rating "B1" via anchors. Output "comprehension A2+, speaking A2, start 0.1". **Underplaced for speaking**: he can do 0.1–0.2 situations orally already. Because objective items decide and his recognition is weak, he gets introductions and routine. He feels insulted ("أعرف أعرّف نفسي").

**3. Weeks 1–4.** Uses dictation for everything (hates typing). iOS keyboard is Arabic by default; he must switch to English each time → first week, 4 replies dictated as Arabic transliteration nonsense.

Reply 1 — unit 0.1
- Prompt: "مورد صيني سألك عن شغلك. قل له إن عندك شركة قطع غيار سيارات في الدوحة من ١٠ سنوات."
- keyChunks: `I run a…company`, `for ten years`. Model: *I run a car parts company in Doha. I've had it for ten years.*
- Attempt 1 (dictated): *I have company for car spare parts in Doha since 10 years.*
- Hint: missing `I run a … company`, `for ten years` + tip "*for ten years* مو *since 10 years*".
- Attempt 2: *I run a car parts company in Doha for ten years.*
- Learns *I run* and *for* + period. The model's *I've had it* (present perfect) is beyond 0.1 — fine as exposure, but the diff lights up the whole second sentence and he doesn't know why. **Bridge models should stay in the unit's pattern.**

Reply 2 — unit 0.2
- Prompt: "قل للمورد إنك عادة تطلب كل شهرين، بس هالمرة تبي الطلب أسرع."
- keyChunks: `I usually order`, `every two months`, `this time`. Model: *I usually order every two months, but this time I need it faster.*
- Attempt 1: *Usually I am order every two month but this time I want more fast.*
- Hint: missing `I usually order` + tip "لا تحط am قبل الفعل العادي".
- Attempt 2: *I usually order every two months but this time I want it more fast.*
- Learns *I usually order*, the *am* + verb error (also listed as a classic). *more fast* stays.

Reply 3 — unit 0.4 (plans), on a trip, dictated in a noisy hotel lobby
- Prompt: "قل لصاحبك إنك بتسافر قوانزو الأسبوع الجاي عشان المعرض، وبترجع يوم الخميس."
- keyChunks: `I'm going to…`, `next week`, `I'll be back on Thursday`. Model: *I'm going to Guangzhou next week for the trade fair. I'll be back on Thursday.*
- Attempt 1 (dictation output): *I'm going to Wang Joe next week for the exhibition I will back Thursday*
- Hint: missing `I'll be back on Thursday` + tip "قل *I'll be back*، لا تنسى be".
- Attempt 2: *I'm going to Guangzhou next week for the exhibition. I'll be back on Thursday.*
- Learns *I'll be back on* (missing *be* + *on* for days — two Arab-L1 classics at once, nicely). Dictation garbled the city name; no harm. *exhibition* is a correct synonym for *trade fair* — should be in alternatives.

**4. Months 2–12.**
- Weekly streak: never more than 2 weeks in a row (travel). Doesn't care.
- Trips: week-long trips → 120–180 due on return. He doesn't do reviews at all after month 3: he opens the app, sees "reviews first today", closes it. **The only thing he values (replies) is behind the review wall.**
- Unit 0.2 check (month 2): 70%. Never reaches another check.
- Month 5: comes back for a trade fair, does replies only via... the plan gives no "replies only" mode (light day = review + 2 replies, review first). Goes dormant **month 6**.

**Where he lands.** Month 6: speaking **A2+** (unchanged, but some chunks like *I'll be back on*, *I usually order*, *Is it possible to* entered his real speech), writing A2. Month 12: same. Plan estimate irrelevant — usage < 8 min/day average.

**5. Ratings**
| Area | /5 | Reason |
|---|---|---|
| Onboarding | 3 | OK, ignored reminder |
| Placement | 3 | Placed him at "introduce yourself" — felt wrong |
| Daily lesson length | 3 | 20 is fine when he does it |
| Reply practice | 4 | The only part he wanted; very practical |
| Hints | 3 | Useful tips; the diff on long models confused him |
| Listening cycle | 3 | Skipped mostly |
| Pronunciation minute | 3 | Did it twice; liked "repeat after me" |
| SRS review load | 2 | Wall after each trip |
| Unit check / strengthen | 3 | |
| Weekly streak | 2 | Travel |
| "Then vs now" | 3 | |
| Arabic UI | 4 | Some words too formal |
| Offline | 5 | Plane and hotel — perfect |

**6. Quote.** "الردود فيه زينة وتنفعك في الشغل، بس كل ما رجعت من سفر يقول لي راجع ١٥٠ بطاقة قبل. أنا أبي أتكلم مو أحفظ بطاقات."

**7. Top problem:** reply practice is locked behind review after gaps; no "speaking-first" path. **Top suggestion:** on light/return days allow "2 replies first, then reviews" (replies use due reply re-test cards, so they still count as review).

---

## C-07 — Khalid

| Field | |
|---|---|
| Age / job / country | 22, pilot trainee (cadet, ground school then flight school), Bahrain |
| Real level | Reading B1+ (manuals), listening B1 (ATC recordings), speaking A2+, writing A2+ |
| Goal | ICAO English Level 4 (operational) within 12 months; long-term C1 |
| Minutes chosen | 30 |
| Phone habits | iPhone 14, studies in the dorm; strict schedule |
| Motivation | High stakes, exam-driven |
| Constraints | Ground-school exams, sim sessions at odd hours, flight phase from month 7 |
| Personality | Ambitious, organised, needs to see that every minute counts toward the exam |

**1. Onboarding.** Picks 30. Fixed time 21:00 after study hall. Reads every word; asks "does it cover aviation / ICAO?" — not answered. He'd like to see the syllabus before committing (the plan shows it only through the progress map in M4).

**2. Placement.** Vocab ~3,600; grammar 17/20; Part C 4/4; self-rating "B1". Output "comprehension B1, speaking B1, start b1-01" (skips the whole bridge). **Overplaced for speaking**: in real interaction he freezes and drops *be*/articles (ICAO raters would put him at 3 for structure). Recognition ≠ production again.

**3. Weeks 1–4.** 30–35 min daily, full cycle, external listening = LiveATC-style recordings he finds himself.

Reply 1 — b1-01 (airport/travel)
- Prompt: "في المطار، قل للموظف إن شنطتك ما وصلت، وإنك جاي من رحلة لندن."
- keyChunks: `My bag didn't arrive`, `I was on the flight from…`. Model: *My bag didn't arrive. I was on the flight from London.*
- Attempt 1: *My luggage not arrived, I came from London flight.*
- Hint: missing both + tip "النفي في الماضي: *didn't arrive*".
- Attempt 2: *My luggage didn't arrive. I was on the flight from London.*
- Learns *didn't* + base verb. *luggage* vs *bag* — correct synonym, should be accepted.

Reply 2 — b1-07 (phone & appointments)
- Prompt: "اتصل على مكتب التدريب وأجّل موعد السيميوليتر من الثلاثاء للخميس لأنك مريض."
- keyChunks: `I'd like to reschedule`, `from Tuesday to Thursday`, `I'm not feeling well`. Model: *Hi, I'd like to reschedule my simulator session from Tuesday to Thursday. I'm not feeling well.*
- Attempt 1: *Hello I want to change my simulator from Tuesday to Thursday because I am sick.*
- Hint: missing `I'd like to reschedule`, `I'm not feeling well` + tip "*I'd like to* أأدب من *I want*".
- Attempt 2: *Hello, I'd like to reschedule my simulator session from Tuesday to Thursday because I'm not feeling well.*
- Very good gain. *I am sick* was correct — the hint implicitly tells him it's wrong; the tip must say "صحيح، بس هذا أطبع".

Reply 3 — b1-11 (problems & complaints), month 4
- Prompt: "قل للمدرّب إن الراديو في الطيارة كان فيه تشويش أمس وما قدرت تسمع البرج زين."
- keyChunks: `There was a problem with…`, `I couldn't hear…clearly`. Model: *There was a problem with the radio yesterday. I couldn't hear the tower clearly.*
- Attempt 1: *Yesterday the radio have a noise, I can't hear the tower good.*
- Hint: missing both + tip "*couldn't* للماضي".
- Attempt 2: *Yesterday there was a problem with the radio, I couldn't hear the tower good.*
- *good* for *well* — not flagged. This is the error an ICAO examiner would mark.

**4. Months 2–12.**
- Months 2–4: excellent discipline, weekly streak every week. Review overflow: at 8 new/day + reply re-tests, due ~80/day by month 3 → cap of 60 triggers "reviews first" 3–4 days a week → his new-content pace halves. He's frustrated because the app is "slowing him down on purpose".
- Months 4–6: realises the content is general life English; ICAO needs aviation phraseology + plain English in non-routine situations. He keeps the app as a "general English" tool at 20 min, adds an aviation course.
- Month 7 (flight phase): sim/flight at odd hours, studies 3–4 days a week with light days.
- Month 9 unit checks fine (75–85%) because they test chunks, not fluency. **The level bar says B1+, his ICAO mock says 3** → trust in the bar drops ("the bar lies" — the exact thing [ق-16] tried to avoid, but the checks only measure chunk recall, not speech).
- Month 12: in B2 units, still uses it ~4 days/week.

**Where he lands.** Month 6: speaking **B1−** (school immersion helps). Month 12: **B1**, writing B1. ICAO 4 reached month 11 via aviation course; the app contributed general chunks. Plan estimate for 30 min + listening ≈ B1 ~4 months — app-measured yes, real speaking no.

**5. Ratings**
| Area | /5 | Reason |
|---|---|---|
| Onboarding | 4 | Clear; wanted to see the syllabus |
| Placement | 2 | Skipped the bridge he needed for speaking |
| Daily lesson length | 4 | 30 is right for him |
| Reply practice | 3 | Good but not his domain |
| Hints | 2 | Silent on *good/well*, *have a noise* |
| Listening cycle | 3 | Good method, TTS voice not like real radio |
| Pronunciation minute | 4 | p/b and clusters actually matter on radio |
| SRS review load | 3 | Cap slowed him |
| Unit check / strengthen | 3 | Too easy vs real speaking |
| Weekly streak | 4 | Liked it |
| "Then vs now" | 3 | Nice; not exam-relevant |
| Arabic UI | 4 | |
| Offline | 4 | Fine |

**6. Quote.** "منهج مرتب ويعلمك عبارات مفيدة، بس ما يقيس كلامك الحقيقي. الشريط يقول B1 وأنا في المقابلة أتلخبط."

**7. Top problem:** level bar measures chunk recall, not spoken production — feels like it overstates. **Top suggestion:** monthly check includes 2 timed replies (60 s each, dictated), compared against anchors and the learner's own self-rating; label the bar "written production" until a spoken measure exists.

---

## C-08 — Reem

| Field | |
|---|---|
| Age / job / country | 27, civil engineer (design office), Saudi Arabia (Jeddah) |
| Real level | Reading B1+, listening B1, speaking A2 (avoids speaking), writing A2+/B1− (slow, careful) |
| Goal | Present designs to foreign consultants; eventually C1 |
| Minutes chosen | 30 |
| Phone habits | iPhone 14 Pro; studies at a desk, would like to use the PC too |
| Motivation | Internal standards, shame-sensitive |
| Constraints | Deadline crunches every 6 weeks |
| Personality | **Perfectionist, hates mistakes**, rewrites everything |

**1. Onboarding.** Picks 30 "عشان أسوي كل شي صح". Fixed time after Maghrib. Asks whether she can use it on her laptop too (plan: same PWA, but progress is per device; she'd need export/import each time).

**2. Placement.** Vocab ~3,800; grammar 15/20; Part C 3/4 (she spent 6 min on Part C, re-reading). Self-rating: "A2" — deliberately low. Output "comprehension B1, speaking A2, start 0.4". **Roughly right**, slightly low for writing.

**3. Weeks 1–4.** Lessons take **45–55 min**: she rewrites reply attempts several times *before* submitting attempt 1, then avoids the hint because "الهنت يعني غلطت".

Reply 1 — unit 0.4
- Prompt: "الاستشاري سألك متى بتخلّصين الرسومات. قولي له إنك بتخلّصينها يوم الأربعاء وبترسلينها بالإيميل."
- keyChunks: `I'm going to finish`, `on Wednesday`, `send them by email`. Model: *I'm going to finish the drawings on Wednesday and send them by email.*
- Attempt 1 (after 4 min of editing): *I will finish the drawings in Wednesday and I will send it by the email.*
- Hint: she refuses it, presses "Next" → attempt 2 identical.
- Model + diff: *in → on*, *it → them*, *the email → email*, *will → going to*. Four red marks. She feels she "failed" a reply she considered careful. She grades herself... (replies aren't self-graded in the plan — **spec gap: how is "weak reply" decided?** I assume chunk coverage; she got 1/3 chunks → marked weak → returns more often → more red.)

Reply 2 — unit 0.4
- Prompt: "زميلتك سألتك وش بتسوين في الإجازة. قولي إنك بتزورين أختك في الرياض وبتاخذين كم يوم راحة."
- keyChunks: `I'm going to visit`, `take a few days off`. Model: *I'm going to visit my sister in Riyadh and take a few days off.*
- Attempt 1: presses **"show model now"** before writing — fear of red. Then types the model from memory.
- Learns the chunk passively. This becomes her pattern on hard days (~40% of replies by week 4). Opposite reason from C-04, same effect.

Reply 3 — unit 0.5 (asks)
- Prompt: "في الاجتماع، اطلبي من الاستشاري يعيد النقطة الأخيرة لأنك ما فهمتيها."
- keyChunks: `Could you repeat…`, `I didn't quite catch…`. Model: *Sorry, could you repeat the last point? I didn't quite catch it.*
- Attempt 1: *Sorry, could you repeat the last point again? I didn't understand it very good.*
- Hint (she takes it this time): missing `I didn't quite catch` + tip "*repeat* لحالها كافية بدون *again*".
- Attempt 2: *Sorry, could you repeat the last point? I didn't quite catch it.*
- Perfect second attempt. She's happy — **the two-attempt design works when she trusts it.** *very good* (for *well*) disappeared because she copied the chunk, not because she learned it.

**4. Months 2–12.**
- SRS self-grading: she presses **"نسيت/صعب"** whenever a card isn't 100% (a missing article counts as "forgot"). Lapses explode → due ~95/day in month 2 → cap triggers new pause most days → 50-min lessons with nothing new.
- Month 3: unit check 0.4 → 81%. She is sure she failed until the score shows.
- Month 4: **burnout**. Switches to 20 min (better), but the queue she built doesn't shrink. Takes a 2-week break at a project deadline → 300 due.
- Months 5–9: comes back after a manager asks her to present in English. Uses light days. The **"then vs now"** screen in month 6 is the turning point: her first reply (Reply 1 above, 4 red marks) next to her current one with 0–1 — she screenshots it. Stays.
- Month 9–12: steady 20 min, 5 days/week. Still overuses "Again".

**Where she lands.** Month 6: writing **B1−**, speaking A2+ (she never dictates). Month 12: writing **B1**, speaking A2+/B1−. Plan for 30 min ≈ B1 at ~4–5 months; behind due to burnout and self-inflicted review load.

**5. Ratings**
| Area | /5 | Reason |
|---|---|---|
| Onboarding | 4 | Clear; wished for PC sync |
| Placement | 3 | Fine, too long for her |
| Daily lesson length | 2 | Became 50 min |
| Reply practice | 2 | Red diffs felt like failure |
| Hints | 3 | Great when she used them |
| Listening cycle | 3 | Liked the transcript step |
| Pronunciation minute | 2 | Too shy even alone |
| SRS review load | 1 | Her own grading + reply cards = flood |
| Unit check / strengthen | 2 | Anxiety, though she passed |
| Weekly streak | 4 | Kept it before burnout |
| "Then vs now" | 4 | Saved her in month 6 |
| Arabic UI | 5 | |
| Offline | 5 | |

**6. Quote.** "التطبيق ممتاز بس الأحمر في المقارنة يحبط. لو مثلي تحبين كل شي صح بتتعبين، خليه ٢٠ دقيقة وبس."

**7. Top problem:** the diff shows every deviation in red, equal weight; self-grading has no guidance. **Top suggestion:** diff in 3 colours — green "you used the chunk", grey "also fine (alternative/synonym/punctuation)", amber "one thing to fix" (max 2 shown); and a one-line guide on grading ("small slip = صعب, not نسيت").

---

## C-09 — Fahad

| Field | |
|---|---|
| Age / job / country | 33, government employee (municipality, permits office), Kuwait |
| Real level | Reading A2+/B1, listening B1, speaking A2, writing A2 |
| Goal | "I want to finally learn English properly" (3rd attempt in life) |
| Minutes chosen | 20 |
| Phone habits | iPhone 12, studies at the office during quiet hours |
| Motivation | Fragile; ties self-worth to streaks |
| Constraints | Seasonal workload, family, diwaniya evenings |
| Personality | **Quits after missing a week** — all-or-nothing |

**1. Onboarding.** Picks 20. Fixed time 10:00 at the office. Likes the honest estimate ("أول تطبيق ما يكذب"). Sets reminder.

**2. Placement.** Vocab ~2,700; grammar 11/20; Part C 2/4; self-rating "A2". Output "comprehension B1, speaking A2, start 0.2". **Right.**

**3. Weeks 1–4.** Perfect weeks: 6 days each. Proud of the weekly streak (4).

Reply 1 — unit 0.2
- Prompt: "مراجع أجنبي سألك: متى يفتح المكتب؟ قل له إنه يفتح الساعة ٧:٣٠ ويقفل الساعة ٢."
- keyChunks: `It opens at`, `closes at`. Model: *It opens at 7:30 and closes at 2.*
- Attempt 1: *The office open in 7:30 and close in 2 o'clock.*
- Hint: missing `It opens at`, `closes at` + tip "مع الساعة نستخدم at، ومع it الفعل ياخذ s".
- Attempt 2: *The office opens at 7:30 and closes at 2 o'clock.*
- Learns *at* + time and 3rd-person -s in one go — the tip covered both. A good example of what a well-written tip does.

Reply 2 — unit 0.3
- Prompt: "المراجع سألك: وصلت أوراقي؟ قل له إنها وصلت أمس بس ناقصها توقيع."
- keyChunks: `They arrived yesterday`, `need a signature`. Model: *Yes, they arrived yesterday, but they need a signature.*
- Attempt 1: *Yes it arrive yesterday but it need signature.*
- Hint: missing `They arrived yesterday`, `need a signature` + tip "الماضي arrived".
- Attempt 2: *Yes they arrived yesterday but it need a signature.*
- Learns *arrived*. *it need* (pronoun + -s) stays — not flagged.

Reply 3 — unit 0.3 (asks)
- Prompt: "اسأل المراجع: متى قدّمت الطلب؟ وهل دفعت الرسوم؟"
- keyChunks: `When did you submit…?`, `Did you pay the fee?` Model: *When did you submit the application? Did you pay the fee?*
- Attempt 1: *When you submit the application? You paid the fees?*
- Hint: missing both + tip "السؤال بالماضي: When did you…? / Did you…?".
- Attempt 2: *When did you submit the application? Did you pay the fees?*
- Learns *did*-questions fully. *fees* vs *fee* — should be accepted.

**4. Months 2–12.**
- Week 7: flu, 8 days in bed. The plan's "welcome back" appears on day 9 — he likes it. But: weekly streak reset to 0 (he had 6), and **140 cards due**, "reviews first today", new paused.
- Day 9: does 6 min of reviews, sees 120 still due. Day 10: 110 due. He feels "behind". The app has no way to say "you're X days from caught up" or to cap what it shows.
- Day 12: misses (diwaniya). Week 9 starts with 0 streak again. **Quits in month 2, week 9.** The penalty-free design avoided guilt text, but the *numbers* (streak back to 0, 140 due) carried the guilt anyway.

**Where he lands.** Month 6: **A2** (unchanged, a few chunks kept). Month 12: same. If he had stayed: plan says B1 at 10–12 months.

**5. Ratings**
| Area | /5 | Reason |
|---|---|---|
| Onboarding | 4 | Honest estimate earned trust |
| Placement | 3 | Fine |
| Daily lesson length | 4 | 20 fit well |
| Reply practice | 4 | Office situations felt real |
| Hints | 4 | Tips hit his errors often |
| Listening cycle | 3 | OK |
| Pronunciation minute | 3 | OK |
| SRS review load | 1 | 140 due after the flu |
| Unit check / strengthen | 3 | Did one |
| Weekly streak | 1 | Reset to 0 felt like losing everything |
| "Then vs now" | 3 | Never reached the monthly one with data |
| Arabic UI | 5 | |
| Offline | 5 | |

**6. Quote.** "بدايته حلوة وصادق معاك، بس يوم مرضت أسبوع رجعت لقيت كل شي صفر وكومة مراجعات. حسيت إني رجعت للبداية فتركته."

**7. Top problem:** streak reset + visible review backlog after one missed week. **Top suggestion:** keep "best week streak" and "total study weeks" prominent (not just current streak); hide the raw due count during return mode — show "today's review: 6 min" instead.

---

## C-10 — Latifa

| Field | |
|---|---|
| Age / job / country | 21, nursing student (3rd year), Kuwait |
| Real level | Reading A2+, listening A2+/B1−, speaking A2−/A2, writing A2− (spelling weak) |
| Goal | Pass English-taught courses and clinical placements; C1 "one day" |
| Minutes chosen | 20, later 25 |
| Phone habits | iPhone SE (small screen), studies on the bus/at home; home Wi-Fi fine, campus weak |
| Motivation | Grades and fear of clinical rounds; responds well to visible progress |
| Constraints | Exams; clinical placement in month 6 |
| Personality | Shy, careful, consistent |

**1. Onboarding.** Picks 20, fixed time "after Asr at home". Reads everything; the Arabic UI makes her comfortable. On an iPhone SE, the onboarding options fit but the estimate table is cramped — **test 320px width too**, not only 375.

**2. Placement.** Vocab ~2,000; grammar 9/20; Part C 1/4; self-rating "A2" (with anchors). Output "comprehension A2+, speaking A2−, start 0.1". **Correct** — she is the learner the bridge was built for.

**3. Weeks 1–4.** 20–24 min. Uses the hint every time. Spelling is the main issue.

Reply 1 — unit 0.1
- Prompt: "الدكتورة في التدريب سألتك عن نفسك. قولي اسمك وإنك طالبة تمريض في سنة ثالثة."
- keyChunks: `I'm a … student`, `in my third year`. Model: *I'm Latifa. I'm a nursing student in my third year.*
- Attempt 1: *My name Latifa, I am nurse studant in the thierd year.*
- Hint: missing `I'm a … student`, `in my third year` + tip "لا تنسين is/am: *My name is…*".
- Attempt 2: *My name is Latifa, I'm a nursing studant in my third year.*
- Learns *My name is*, *I'm a*, *in my third year*. `studant` — does the flexible matcher (which tolerates "spelling from dictation") accept it? If spelling tolerance is broad, **typing spelling errors are hidden** (Arab-L1 #7, high confidence). She needs spelling feedback *because* she types.

Reply 2 — unit 0.2
- Prompt: "صديقتك الأجنبية سألتك وش تسوين كل يوم الصبح. قولي إنك تصحين ٦ وتروحين الجامعة بالباص."
- keyChunks: `I wake up at`, `take the bus to`. Model: *I wake up at six and take the bus to university.*
- Attempt 1: *I wakeup 6 and I go to the univercity by bas.*
- Hint: missing `I wake up at`, `take the bus to` + tip "مع الساعة at".
- Attempt 2: *I wake up at 6 and I take the bus to the university.*
- Learns both chunks; *bas/bus* fixed by copying the chunk (p/b–style vowel confusion in spelling too). *the university* — acceptable in many contexts; should be an alternative.

Reply 3 — unit 0.3
- Prompt: "زميلتك غابت أمس وسألتك وش صار في المحاضرة. قولي لها إن الدكتور شرح عن الضغط وعطاكم واجب."
- keyChunks: `explained`, `gave us homework`. Model: *The doctor explained blood pressure and gave us homework.*
- Attempt 1: *The doctor explain about the blood presure and he give us a homeworks.*
- Hint: missing `explained`, `gave us homework` + tip "*homework* ما تنجمع ولا ياخذ a".
- Attempt 2: *The doctor explained about the blood presure and gave us homework.*
- Learns *gave us homework* (uncountable — a classic). *explained about* (extra preposition) and *presure* not flagged.

**4. Months 2–12.**
- Months 1–3: the bridge is perfectly pitched for her. Weekly streak 11 weeks. Unit checks 64–78%. Switches to 25 min in month 3.
- Exams (month 4): light days only for 3 weeks — keeps the streak (light day counts). This design works for her.
- Months 4–9 (boredom): B1 units. She doesn't get bored the way others do — she *needs* the repetition — but she gets **stuck on listening**: B1 stories (150–300 words) at normal TTS rate are too fast; she uses slow speed always. The plan has no "listen again at sentence level" count, so she doesn't know she's improving.
- Month 6 clinical placement: wants nurse-patient phrases. The health unit (patient side) helps a little. Reads the outside-listening list; podcasts need downloads on campus Wi-Fi that fails.
- Month 7 then-vs-now: her first reply (*My name Latifa, I am nurse studant*) next to a current 2-sentence reply — she cries a bit. Strongest moment in the group.
- Month 12: B1 unit 9.

**Where she lands.** Month 6: writing **A2+**, speaking A2+. Month 12: writing **B1−**, speaking A2+/B1−. Plan (20→25 min app only, starting lower than the target profile): B1 at 10–12 months — she's roughly on track from a lower start.

**5. Ratings**
| Area | /5 | Reason |
|---|---|---|
| Onboarding | 4 | Clear; cramped on SE |
| Placement | 4 | Right start |
| Daily lesson length | 3 | Grows past 25 with reviews |
| Reply practice | 4 | She learns most here |
| Hints | 4 | Uses them always |
| Listening cycle | 3 | B1 speed hard; slow mode saves it |
| Pronunciation minute | 4 | Shy, but alone it's safe |
| SRS review load | 3 | Heavy in month 3–5 |
| Unit check / strengthen | 4 | Strengthen days helped her |
| Weekly streak | 4 | Light days kept it alive in exams |
| "Then vs now" | 5 | The best screen |
| Arabic UI | 5 | Made her comfortable |
| Offline | 4 | Bus fine; external listening needs Wi-Fi |

**6. Quote.** "أحسن شي فيه إنك تكتبين الرد بنفسك وبعدين تشوفين الصح، وشاشة قبل وبعد تفرّح. بس الإملاء حقي ما ينصلح لأنه يقبل الكلمة حتى لو غلط."

**7. Top problem:** spelling errors are invisible (tolerant matcher, no spelling feedback). **Top suggestion:** separate "spelling tolerance" (dictation variants) from "typing mode": when typed, mark misspelt high-frequency words in amber (CUP danger-word list, already in the research note).

---

## Group summary table

Levels = production (speaking/writing). "Quit?" = stopped using it.

| id | Start level (C/P) | Minutes | Quit? (month) | Level month 6 | Level month 12 | Avg rating | Top problem |
|---|---|---|---|---|---|---|---|
| C-01 Faisal, engineer | B1 / A2 | 25 | No | A2+/B1− | B1 | 3.8 | Feedback blind to his own grammar errors (articles, *be*, -ed) |
| C-02 Salem, soldier | B1 / A2 | 20 | **Yes (4)** | A2 | A2 (+ base course) | 3.0 | Post-exercise review wall (240 due), no return plan |
| C-03 Maryam, nurse | B1 / A2+ | 20 | No (3 days/wk from m6) | A2+ | B1− | 3.2 | Calendar-week streak + single fixed time vs shift rota |
| C-04 Abdullah, student | B1+ / A2+ | 30 | **Yes (5)** | A2 | A2 (unchanged) | 2.5 | Same 5 steps daily + "show model now" copying; bored |
| C-05 Noura, govt | B1 / A2 | 25 | No | A2+/B1− | B1 | 3.9 | No Ramadan mode; review overflow after it |
| C-06 Hamad, business | A2+ / A2+ | 20 | **Dormant (6)** | A2+ | A2+ | 3.2 | Replies locked behind review wall after each trip |
| C-07 Khalid, pilot cadet | B1+ / A2+ | 30 | No (reduced m7) | B1− | B1 | 3.3 | Placement + level bar measure recognition, not speech |
| C-08 Reem, perfectionist | B1+ / A2 | 30→20 | No (burnout m4, back m5) | B1− (writing) | B1 (writing) | 3.1 | All-red diff + harsh self-grading → review flood |
| C-09 Fahad, govt | B1 / A2 | 20 | **Yes (2)** | A2 | A2 | 3.3 | Streak reset + 140 due after one sick week |
| C-10 Latifa, nursing student | A2+ / A2− | 20→25 | No | A2+ | B1− | 3.9 | Spelling errors invisible to the matcher |

**Group:** 3 quit + 1 dormant by month 6 (40%); 6 active at month 12, of whom 2 at reduced frequency. Average rating **3.3/5**. Nobody reaches the plan's B1 estimate on time except arguably C-07 (and that via outside immersion). Best-rated areas: Arabic UI (4.8), offline (4.6), "then vs now" (3.7), reply practice (3.6). Worst: **SRS review load (1.9)**, weekly streak (2.7), pronunciation minute (2.7), hints (3.1), listening cycle (2.8).

---

## Top 5 issues (ranked by learners affected)

### 1. Review load exceeds the time budget, and there is no return plan after gaps — 9 / 10 (all but C-04, who also hit it but quit for boredom first; arguably 10/10)
**What happens.** Reply re-test cards ([ق-18]) take 45–90 s each but sit in the same queue as 8-second flashcards, so the "6–7 min review" step becomes 12–25 min by month 2–3. After any 5+ day gap (exercise, flu, trip, Ramadan, Eid, exams) the learner meets 120–300 due cards and "reviews first today" for 1–2 weeks with nothing new. Two learners quit on exactly this screen (C-02, C-09), one went dormant (C-06); C-02 and C-04 started grading "Easy" to clear the pile, which silently damages SRS.
**Fix (fits PLAN rules — intervals never shortened):**
- Budget the review step in **minutes, not cards**: flashcards fill the review slice; reply re-tests get their **own slot inside the reply step** (max 2/day, they *are* the day's replies on light/return days). Spec the 60-card cap as "flashcards only".
- **Return mode** after ≥5 days away: show only what fits the slice, ordered most-overdue / lowest ease first; the rest stays due (no interval change). Keep **2 new chunks/day** flowing instead of 0 so the learner sees progress. Show "today's review: ~6 min", not "140 due".
- Pre-warning: before a known trip/exercise/Ramadan, a "pause week" toggle that stops *new* items 3 days earlier so the pile on return is smaller.

### 2. Reply feedback only checks key chunks — the learner's own Arab-L1 errors pass unseen — 9 / 10 (all except C-06, whose dictated replies were mostly chunk errors)
**What happens.** Missing *a/the* (C-01, C-03, C-05), generic *the* (C-03), *did … arrived* accepted as a variant (C-02), question word order *How long it will be* (C-04), *good* for *well* (C-07), *it need* (C-09), spelling *studant/presure* (C-10), *discuss about/explain about* — the top-ranked errors in `arabic-l1-errors.md` — are exactly what the hint ignores. Correct synonyms (*concentrate, luggage, exhibition, fees*) are flagged as "missing", which teaches the wrong lesson. The single-model diff paints every difference red (C-08).
**Fix (deterministic, no AI, in the Reply schema):**
- Add `traps[{ match, tip_ar }]` per reply: author-written patterns for the predictable errors of that situation (e.g. `did \w+ed`, `\bI am (agree|order)`, `the (lunch|money)`, `How long it`, `good` after a verb, missing `a` before the countable keyChunk noun). Show at most **one** fired trap in the hint, before the chunk list. The content-reviewer checks that every reply has ≥2 traps.
- Variants list = **correct forms only**; add `wrongForms[]` so flexibility never accepts *did … arrived*.
- Alternatives must cover common correct synonyms; the hint says "صحيح، بس هذي أطبع" when a synonym is used.
- Diff in three tones: green (chunk used), grey (alternative/punctuation/case — ignore), amber (max 2 things to fix).
- Same trap check on the daily "own sentence".

### 3. Boredom in months 4–9: identical lesson every day, one TTS voice, generic topics — 7 / 10 (C-01, C-03, C-04, C-05, C-07, C-08, C-10)
**What happens.** B1 = 12 units + review units ≈ months 3–8 at 20–30 min, all in the same 5-step format. Replies stay 1–2 sentences, so writing never lengthens (C-05 failed the 60-word phase-exam writing part on the first try). The iPhone voice is flat after month 3; learners jump to "show text" and skip predict/blind-listen. None of the B1 topics fit their jobs (nurse, soldier, pilot, engineer, business). "Then vs now" is monthly — it was the main thing that kept C-01, C-08, C-10 going, but it comes too rarely.
**Fix (within plan rules — no leagues/gems):**
- **Rotate reply formats inside each B1 unit**: one email/WhatsApp message (40–60 words) per unit, one "ask 3 questions" reply, one "retell the story in 3 sentences", one dictated voice reply. Same Reply schema, `format` field. This also prepares the phase-exam writing part.
- **Optional job packs** (content only, reviewed like other units): 6–8 reply situations each for health, engineering/site, military/security, business/import, aviation — chosen at onboarding, slotted as the 4th reply on 2 days/week, reusing the unit's chunks.
- Bring "say it again" (M4) and a **fortnightly mini then-vs-now** (one old reply beside today's) forward; it is cheap and was the strongest motivator in this group.
- Allow choosing between 2–3 iPhone voices per story (Enhanced/Premium already supported in the current build) and alternate male/female per speaker in dialogues.

### 4. Placement and level bar measure recognition, so production is misjudged — 6 / 10 (C-01, C-04, C-07 overplaced; C-06 underplaced; C-08 wary; C-07 "the bar lies")
**What happens.** Part B (gap-fill) and Part C (word order, tense choice) are recognition tasks. Learners with strong input (gaming, Netflix, manuals) skip bridge units (0.1–0.4, including *Did you…?* and *be* chunks) whose patterns they cannot yet produce; the confident but untutored speaker (C-06) is put on "introduce yourself". Later, unit checks score chunk recall, so the level bar rises faster than real speaking (C-07).
**Fix:**
- Part C: add **2 short typed replies** (30–60 s each) scored by keyChunk + trap match (issue 2) against the anchors; **start unit = the lower** of the grammar-based unit and the reply-based unit.
- **Calibration week:** if reply chunk-coverage on first attempts is < 50% over the first 6 replies, offer (not force) a step back one unit: "نرجع وحدة؟ أغلب الردود احتاجت تلميح."
- Label the level bar "written replies (delayed checks)" until a spoken measure exists; add 2 timed dictated replies to the monthly check and show words-per-minute beside it (honest, unscored for pronunciation).

### 5. Fixed civilian week: calendar-week streak, one cue time, no Ramadan/travel mode — 6 / 10 (C-02, C-03, C-05, C-06, C-07, C-09)
**What happens.** Shift rotas (2D/2N/3off, 7-on/3-off) and trips give 4 study days in many calendar weeks even when the learner studies ~17 days a month; the streak reads 0 and teaches "you're failing" (C-03, C-02). Reset to 0 after one sick week pushed C-09 to quit. One fixed time can't cover day/night shifts or Ramadan; Ramadan cost C-05 ~3 weeks.
**Fix (keeps [ق-4] penalty-free and [ق-20] cue anchoring):**
- Weekly streak on a **rolling 7-day window** (any 7 consecutive days with 5 study days counts), and show **best streak + total study weeks** with the same weight as current streak.
- Allow **2–3 named cue slots** ("دوام صباحي / دوام ليلي / إجازة") with one if-then plan each.
- **Ramadan preset** in Settings: suggested slot after Taraweeh or before Suhoor, light day as the default lesson, new items 2/day, return mode on Eid. **Travel/exercise week** toggle: pauses new items, reminds to open the app once on Wi-Fi to cache the next phase.

---

### Other issues seen (fewer learners)
- "Show model now" + 5 points per reply rewards copying (C-04, C-08 — opposite motives, same result). Keep the button; give 0 points when the model is shown before any attempt, and show "replies written yourself" in then-vs-now.
- Self-grading has no guidance; perfectionists over-press "نسيت" (C-08), rushers over-press "سهل" (C-02, C-04). One-line guide under the buttons.
- "Strengthen day" reads as failure (C-03). Rename "يوم تثبيت" with a neutral line.
- Bridge model answers sometimes go beyond the unit's pattern (C-06 Reply 1) — keep models inside the pattern; put richer versions in alternatives.
- Arabic keyboard default breaks English dictation (C-06) — the speech-check screen should show how to add/switch the English keyboard.
- iPhone SE (320 px) width should be in the tester's checklist (C-10).
- Progress is per device; a learner who wants PC + iPhone (C-08) must export/import each time — say so in Settings.
- Outside listening needs downloads on good Wi-Fi; three learners never managed it (C-03, C-10, C-02). Add "download on Wi-Fi this week" to the weekly backup reminder.
