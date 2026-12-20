# Group D — B1–B2 learners with uneven profiles (simulation, 2026-12-20)

> **Model simulations, not real people.** Used to find weak spots in PLAN.md (as written) and the live M1 shell, not to prove the method works.
> Brief: `research/simulation/brief.md`. Sources read: `PLAN.md` (all), `docs/STYLE.md`, `research/notes/arabic-l1-errors.md`, `research/debate/OUTCOME.md`, `js/profile.js` (M1 onboarding text).

## Assumptions used for this group
1. **All content exists** (Phase 0, B1, B2, C1). PLAN §10 ships B2 only in M6+ "on batches", so a learner placed at B2 in the first months after launch would land on **empty units** — flagged separately below, but the journeys assume content is there so the rest of the design can be judged.
2. **Placement start rule.** PLAN §4.1 says grammar items are "tagged to the unit that teaches them" and that the result sets the start unit "precisely", but does not say *how* (first failed item? a threshold per phase?). I simulate the most plausible reading: **start = the phase where the learner falls below ~70% of tagged items, at the first unit of that phase with a failed item; production level (Part C objective items) caps it from above.** Where a different reading changes the outcome, it is noted.
3. **Reply checker = PLAN §5.4 only:** flexible matching for *missing keyChunks* (+ authored variant spellings) → hint shows missing chunks + the situation's one authored `tip_ar` → second attempt → model + alternatives + highlighted difference. **No grammar/error detection** beyond that (none is specified).
4. Unit check = 10 Arabic→English chunks + 3 new situations, scored by the same matcher.

---

## D-01 · Noura — the good reader who freezes when speaking
- **Card:** 27, pharmacist (hospital outpatient pharmacy), Riyadh, KSA. Reading **B2**, listening **B1+**, writing **B1**, speaking **A2+** (knows the words, freezes, long silences). Goal: talk to foreign doctors and patients without panic. Chooses **25 min**. iPhone all day, studies on the 20-min break after Dhuhr. Motivation: intrinsic + embarrassment at work. Constraints: rotating shifts (2 evening weeks/month), Ramadan. Personality: **shy perfectionist**, hates being wrong.
- **Onboarding:** picks 25 (recommended) after Dhuhr. Confusion: the estimates (M1 `js/profile.js`) say "B1 خلال ~4 أشهر" — she already reads at B2 and thinks "هذا مو لي؟". The estimate is shown **before** placement, assuming an A2 start.
- **Placement:** A (vocab) ≈ B2, 0 pseudowords ticked (careful). B (grammar) 16/20 — misses one conditional and one reported-speech item. C: objective items all correct; **self-rating A2** (honest, shy). Objective items win → "comprehension B2 · speaking B1 · start **B1 unit 6 (phone & appointments)**". Is it right? **Half.** Her *typed* production really is B1; her *spoken* production is A2+. Part C has no timed or spoken task, so the freeze is invisible. Typed reply practice at B1 is a good fit for her; it just will not cure the freeze.
- **Weeks 1–4:** 25-min lessons, finishes almost every day, never uses "show model now" (perfectionist). Skips the dictation field in the pronunciation minute — too shy to talk even to the phone.
  1. *"مريض سألك إذا الدواء يسبب نعاس. قولي له إيه، ولا يسوق بعد ما ياخذه، وياخذه مع الأكل."*
     - Try 1: `Yes, it can make you sleepy. Don't drive after you take it. Take it after eat.`
     - Hint: missing `you shouldn't drive`, `with food` · tip_ar: "should + فعل بدون to".
     - Try 2: `Yes, it can make you sleepy, so you shouldn't drive after you take it. Take it with food.`
     - Model teaches: `might make you drowsy`, `after taking it`. *after eat* disappeared only because she swapped in the chunk — the error itself was never named.
  2. *"اتصلتي على عيادة الأسنان تبين تغيرين موعد الأحد لأي يوم بعد العصر الأسبوع الجاي."*
     - Try 1: `Hello, I want change my appointment from Sunday. Is there any time after 3 in next week?`
     - Hint: missing `I'd like to reschedule`, `Do you have anything` · tip_ar: "next week بدون in".
     - Try 2: `Hello, I'd like to reschedule my Sunday appointment. Do you have anything after 3 next week?`
     - Good: the tip matched her error. *want change* (missing *to*) vanished by chunk swap, not by learning.
  3. *"مديرك سألك في الاجتماع عن رأيك بالجدول الجديد. قولي إنه زين بس الصيدلية تحتاج شخص زيادة يوم الخميس."* (she tries the keyboard mic, stops after 3 words, types)
     - Try 1: `I think the schedule is good but the pharmacy need one more person in Thursday.`
     - Hint: missing `we need an extra person`, `on Thursday` · tip_ar: "on مع الأيام".
     - Try 2: `I think the new schedule is good, but we need an extra person on Thursday.`
     - 3rd-person *-s* (*pharmacy need*) never flagged — she rephrased around it.
- **Months 2–6+:** Weekly streak holds 5/7 most weeks; evening-shift weeks become light days. Unit checks 70–85%, no strengthen days. Ramadan (month 4): light days after Taraweeh, streak survives. Months 5–7 boredom is real but the "then vs now" screen (first typed reply beside a current one) hits hard — she sees her writing improve. Speaking anxiety barely changes; "say it again" (2×/week, words per minute) is the only spoken-ish task and she does it typed. **Does not quit.**
- **Level:** m6 writing B1+, speaking A2+/B1−; m12 writing B2−, speaking B1. PLAN §3 (25+30) says B2 at ~14 months from A2 — her writing tracks it, her speaking lags ~6 months.
- **Ratings:** onboarding 4 (clear; estimate not for her level) · placement 3 (no spoken task) · lesson length 4 · reply practice 4 · hints 3 (fix by chunk swap, error not named) · listening cycle 4 · pronunciation minute 3 (skipped dictation) · SRS load 4 · unit check 4 · weekly streak 4 · then vs now 5 · Arabic UI 4 · offline 5 (hospital basement, no signal).
- **Quote:** "التطبيق حلو للكتابة وصرت أرد بجمل أحسن، بس الكلام نفسه للحين أتجمد. يعلّمك تكتب، ما يعلّمك تتكلم قدام أحد."
- **Top problem:** typed practice never trains spoken speed or courage. **Top suggestion:** a "speak first" mode in reply practice (keyboard mic, soft timer, unscored).

## D-02 · Faisal — fluent but inaccurate speaker
- **Card:** 33, car salesman, Kuwait City. Listening **B2**, speaking **B1+ fluency / A2+ accuracy**, reading B1, writing **A2+**. Talks to expat customers all day: `He don't have`, `yesterday I go`, `people is`, no articles. Goal: "sound professional", promotion to fleet sales. Chooses **20 min**. Phone-heavy, studies in showroom quiet hours (10–11 am). Motivation: career, impatient. Constraints: 6-day work week, weekends busiest. Personality: **impatient, confident**, hates being "taught like a kid".
- **Onboarding:** picks 20; skips reading the estimate text. Sets "custom 10:30". Fine.
- **Placement:** A ≈ B1 (ticks 3 pseudowords → penalty). B 9/20 — fails *did* questions, *will + base*, present perfect, comparatives (*more cheaper*). C objective: word-order item wrong (*Where you will go?*); **self-rating B2** (overconfident; anchored examples didn't convince him). Objective wins → "comprehension B1+ · speaking A2+ · start **0.3 (past simple)**". **Correct placement for accuracy**, but he feels insulted: "أنا أبيع سيارات بالإنجليزي كل يوم".
- **Weeks 1–4:** blasts through review in 3 min, writes fast first attempts, reads hints, rarely reads the model diff. Bridge stories (100–150 words, iPhone voice) bore him.
  1. *"زميلك سألك وش سويت في الويكند. قل له رحت الشاليه مع ربعك وصدتوا سمك واجد."*
     - Try 1: `I go to chalet with my friends and we catch a lot of fish, was very nice.`
     - Hint: missing `went to`, `caught` · tip_ar: "الماضي: go → went، catch → caught".
     - Try 2: `I went to the chalet with my friends and we caught a lot of fish, was very nice.`
     - Missing subject *it* (`was very nice`) is not a keyChunk → not flagged. Model shows `it was great`; he skims past.
  2. *"عميل يسأل متى توصل سيارته. قل له بتوصل الأسبوع الجاي وبتتصل فيه أول ما توصل."*
     - Try 1: `The car will arriving next week, I will call you when it will arrive.`
     - Hint: missing `will arrive` (if the author listed `arriving` as a variant of the chunk, the matcher **accepts** *will arriving* — variants meant for tense forms can hide this error) · tip_ar: "بعد will الفعل بدون ing".
     - Try 2: `The car will arrive next week. I'll call you when it will arrive.`
     - *when it will arrive* survives: not this unit's pattern, no rule catches it.
  3. *"تبي من مديرك إجازة يوم الأحد عشان موعد بالمستشفى."*
     - Try 1: `Boss, I need off Sunday because I have appointment in hospital, you can give me?`
     - Hint: missing `Could I take … off`, `a day off` · tip_ar: "Could I…? مو you can".
     - Try 2: `Could I take Sunday off? I have appointment in the hospital.`
     - Missing *an* never flagged — his #1 error (articles) is invisible to the checker.
- **Months 2–6+:** Week 3 he notices the app "gives full marks" when he uses the chunks even if the sentence is broken. Unit checks 75–80% (chunk-based, so his errors don't lower them) → app tells him he is doing well while customers still hear `He don't`. Month 2: light days only. Month 3 (Ramadan + sales season): stops. "Welcome back" message after 3 weeks; opens once, closes. **Quits month 3.**
- **Level:** m6 speaking accuracy B1− (past tense better, articles unchanged); m12 back near baseline. PLAN estimate irrelevant.
- **Ratings:** onboarding 3 · placement 2 (felt insulting; no message why) · lesson length 3 · reply practice 3 · hints 2 (miss his real errors) · listening cycle 2 (bridge stories too easy, robotic voice) · pronunciation minute 2 · SRS load 3 · unit check 3 (scores lie upward) · weekly streak 3 · then vs now 3 · Arabic UI 4 · offline 4.
- **Quote:** "يقول لك ممتاز وأنت غلطان؛ يشيك إنك حطيت الكلمة بس ما يشوف الغلط اللي حولها. ودروس البداية سهلة مرة."
- **Top problem:** checker rewards chunk presence, never flags his fossilized grammar. **Top suggestion:** authored error traps (articles, *he don't*, *will + -ing*) checked in every reply.

## D-03 · Maryam — IELTS 5.5 aiming for 6.5–7
- **Card:** 22, new graduate (business), Sharjah, UAE. IELTS 5.5 (L6 R6 W5 S5.5) ≈ reading/listening **B1+**, writing **B1−**, speaking **B1**. Goal: IELTS 6.5 (writing ≥6) within **8 months** for a scholarship. Chooses **30 min**. Studies at night, also takes an IELTS course twice a week. Motivation: **deadline, extrinsic**. Constraints: job hunting, summer travel. Personality: organised, anxious about scores.
- **Onboarding:** picks 30. Wants to know "كم باند؟" — app speaks CEFR only, no IELTS mapping. Estimate "B2 خلال 12–14 شهر" scares her (deadline 8 months).
- **Placement:** A ≈ B2− (academic reading helps), B 13/20, C objective B1, self-rating B1. → "comprehension B1+ · speaking B1 · start **B1 unit 1 (travel & airport)**". Correct by CEFR; **wrong for her goal** — travel/hotel/restaurant topics are not IELTS Task 2 topics.
- **Weeks 1–4:** 30-min lessons, all steps done. Likes the reply-hint-retry loop; frustrated that models are 1–2 sentences when IELTS wants 250 words.
  1. *"في المطار قالوا رحلتك متأخرة ساعتين. اسألي الموظف إذا تقدرين تاخذين رحلة أبكر."*
     - Try 1: `Excuse me, is it possible I take another flight which is more early?`
     - Hint: missing `an earlier flight`, `Is there any way` · tip_ar: "earlier مو more early".
     - Try 2: `Excuse me, is it possible to take an earlier flight?` — clean.
  2. *"صديقتك الأجنبية سألتك عن مدينتك. صفيها بجملتين أو ثلاث."*
     - Try 1: `Sharjah is a city which it has many museums and it is very calm comparing to Dubai. The people is friendly.`
     - Hint: missing `is known for`, `compared to` · tip_ar (unit's comparative tip).
     - Try 2: `Sharjah is known for its museums, and it is calmer compared to Dubai. The people is friendly.`
     - Resumptive *which it has* removed only by rewording; *people is* survives. Exactly the errors that cost IELTS grammar-range marks.
  3. *"الإنترنت في السكن مقطوع من ثلاث أيام. اكتبي رسالة قصيرة للمشرف."*
     - Try 1: `Dear Sir, the internet in my room is not working since three days, I cannot study for my exam. Please fix it as soon as possible.`
     - Hint: missing `has been down for`, `I'd be grateful if you could` · tip_ar: "for + مدة، since + بداية".
     - Try 2: `Dear Sir, the internet in my room has been down for three days and I can't study for my exam. I'd be grateful if you could fix it as soon as possible.` — real learning (tip matched).
- **Months 2–6+:** By week 6 she compares: the IELTS course gives essay feedback; the app gives 2-sentence replies on airport topics. She keeps light days for SRS (vocab is useful) but drops full lessons. Month 3: exam crunch, stops. **Quits month 3** (switched, not burned out).
- **Level:** m6 writing B1+ (mostly from course), app contribution small; m12 n/a (took IELTS at m8, 6.0).
- **Ratings:** onboarding 4 · placement 3 (right CEFR, wrong goal) · lesson length 3 · reply practice 3 (too short for exam) · hints 2 · listening cycle 3 (TTS ≠ exam audio) · pronunciation 3 · SRS load 4 · unit check 3 · weekly streak 3 · then vs now 3 · Arabic UI 4 · offline 4.
- **Quote:** "حلو للمفردات والجمل القصيرة، بس لو تبين آيلتس ما يكفي؛ ما فيه مقالات ولا تقييم كتابة طويلة."
- **Top problem:** no extended writing (paragraph/essay) at B1–B2. **Top suggestion:** one "extended reply" per B1/B2 unit with model paragraph + self-check list; say honestly the app is not IELTS prep.

## D-04 · Khalid — office worker who writes emails daily
- **Card:** 38, procurement officer, oil & gas company, Doha, Qatar. Reading **B2**, writing **B1+ (formulaic "Gulf business English")**, listening B1, speaking B1. Errors: `Kindly revert back`, `discuss about`, `didn't received`, `Please find attached the file`, `before end of week`. Goal: write clean emails, speak in vendor meetings. Chooses **20 min**. Three kids; studies after Isha. Motivation: steady, practical. Constraints: kids' homework, annual 3-week leave. Personality: patient, routine-driven.
- **Onboarding:** after Isha, 20 min, sets iPhone reminder by the guide. Smooth.
- **Placement:** A B2, B 15/20, C objective B1+, self-rating B1. → "comprehension B2 · speaking B1 · start **B1 unit 8 (work & meetings)**". **About right.**
- **Weeks 1–4:**
  1. *"اكتب إيميل قصير لمورد تطلب منه عرض سعر محدّث قبل نهاية الأسبوع."*
     - Try 1: `Dear Sir, Kindly send us the updated quotation before end of the week. Please revert back ASAP. Regards`
     - Hint: missing `Could you please send`, `by the end of the week` · tip_ar: "by = في موعد أقصاه".
     - Try 2: `Dear Sir, Could you please send us the updated quotation by the end of the week? Please revert back ASAP.`
     - *revert back* (his biggest fossil) is not flagged; the model shows `I look forward to hearing from you` and he may or may not connect the two.
  2. *"المدير سأل في الاجتماع ليش الشحنة تأخرت. قل إن المورد ما أرسل الأوراق في وقتها."*
     - Try 1: `The supplier didn't sent the documents on time, so the shipment delayed.`
     - Hint: missing `was delayed` · tip_ar: "بعد didn't الفعل بدون ed".
     - Try 2: `The supplier didn't send the documents on time, so the shipment was delayed.` — real learning (tip matched).
  3. *"اتصل على شركة تأكد موعد زيارة يوم الثلاثاء الساعة 10."*
     - Try 1: `Hello, I am calling to confirm about the meeting on Tuesday at 10.`
     - No keyChunk missing (`I am calling to confirm` matches `I'm calling to confirm`) → **no hint at all**. Model diff shows the extra *about*; he notices it 1 time in 3.
- **Months 2–6+:** Very regular (5–6 days/week). Unit checks 80%+. Annual leave month 5: 3 weeks off → "welcome back", review pile ~180, new items paused 3 days ("reviews first") — he accepts it. Month 9 reaches B2 "work: emails, meetings, negotiation" unit and finally gets email chunks — but replies are still 2–3 sentences, never a full email. **Does not quit.**
- **Level:** m6 writing B1+ (cleaner verbs), speaking B1; m12 writing B2−, speaking B1+. Matches PLAN 20+20 row roughly; *revert back* / *discuss about* still in his emails at m12.
- **Ratings:** onboarding 4 · placement 4 · lesson length 5 · reply practice 3 · hints 3 · listening cycle 3 · pronunciation 2 (doesn't see the point) · SRS load 4 · unit check 4 · weekly streak 4 · then vs now 4 · Arabic UI 4 · offline 5.
- **Quote:** "زين للروتين، كل يوم بعد العشاء ربع ساعة وخلاص. بس كنت أبي أحد يقول لي إن revert back غلط، ما أحد قال لي."
- **Top problem:** formulaic business fossils are never trapped. **Top suggestion:** error-trap list for Gulf business English + one full-email task per work unit.

## D-05 · Abdullah — studied in the US 20 years ago, fossilized
- **Card:** 45, engineering manager, Dammam, KSA; BSc in Colorado 2002–2006. Listening **B2+**, speaking **B2 fluency with fossilized B1 errors**, reading B2, writing B1+. Fossils: `I am agree`, `I am worry`, `discuss about`, `since two months`, `more easier`, `informations`, `should to`, `didn't went`. Goal: "polish" for presentations to foreign partners. Chooses **20 min**. Travels for work 1 week/month. Motivation: pride, skeptical. Personality: confident, dislikes beginner content.
- **Onboarding:** 20 min, "وقت محدد 6:00 am". Reads the estimate "C1 خلال 2.5–3 سنوات" and laughs: "أنا B2 من زمان".
- **Placement:** A B2+, B **16/20** — the 4 misses are exactly his fossils (for/since item in B1 present-perfect unit, *agree* item, *should + base*, comparatives). C objective B2, self-rating B2. Under assumption 2 he is placed **B2 unit 1 (opinion & discussion)** because he is above 70% in B1. **Wrong in an important way:** the units that teach his four fossils are B1 units he now skips, and "skip chunks the test proves you know" skips them further. (Under the other reading — "first failed item" — he would be sent to **B1 unit 1** for one item, which he'd find absurd. Either way the rule is undefined.)
- **Weeks 1–4:**
  1. *"زميل اقترح نأجل المشروع. قل إنك موافق جزئياً بس عندك قلق من الميزانية."*
     - Try 1: `I am agree with you partially, but I am worry about the budget because we discussed about it since two months and nothing change.`
     - Hint: missing `I see your point`, `to some extent`, `concerned about` · tip_ar (unit's): "بعد although جملة كاملة".
     - Try 2: `I see your point and I am agree to some extent, but I'm concerned about the budget, we discussed about it since two months.`
     - **All keyChunks present → counted as a good reply (5–8 points).** Every fossil (*am agree, discussed about, since two months*) survives. The model (`I agree with you to some extent… We've been discussing it for two months`) differs in 6 places; he reads the differences as "style".
  2. *"موظف جديد يسألك وش تنصحه بخصوص برنامج الإدارة الجديد."*
     - Try 1: `You should to attend the training first, it will give you all the informations you need, and don't hesitate to ask me.`
     - Hint: missing `get the hang of` · tip_ar: "information ما لها جمع" (lucky match).
     - Try 2: `You should to attend the training first to get the hang of it. It gives you all the information you need.`
     - *informations* fixed (tip happened to fit); *should to* survives.
  3. *"مديرك قال لك أمس إن الاجتماع انلغى. بلّغ زميلك."*
     - Try 1: `The manager told me yesterday that the meeting is cancelled and he said me we will meet next week.`
     - Hint: none missing; tip_ar "said بدون me — told me" shown with the model.
     - Try 2 (after model): `The manager told me the meeting was cancelled and said we'd meet next week.`
     - Fixed — because the unit's own pattern matched the error. 2 of 3 fixes in a month came from luck in which tip the author wrote.
- **Months 2–6+:** Travel weeks → missed days, streak 3/7 often. Unit checks 85–90% (his fossils don't touch chunk scores) → level bar says "B2 progressing". Month 3 his daughter reads a reply and says "Baba, it's *I agree*, not *I am agree*" — he realises the app never told him. Trust drops. Month 4: stops. **Quits month 4.**
- **Level:** m6 / m12: unchanged B2 fluency; fossils unchanged.
- **Ratings:** onboarding 3 · placement 2 (skipped exactly what he needed) · lesson length 4 · reply practice 2 · hints 2 · listening cycle 3 · pronunciation 2 · SRS load 3 · unit check 2 (scores high while errors stay) · weekly streak 3 · then vs now 3 · Arabic UI 3 (wanted English UI option) · offline 4.
- **Quote:** "أكبر غلطاتي اللي معي من عشرين سنة ما مسكها. يعطيك العبارة الصح بس ما يقول لك وين غلطك بالضبط."
- **Top problem:** fossilized errors pass placement *and* replies. **Top suggestion:** global error traps + a week-1 "diagnostic review" of the skipped units' patterns as production drills.

## D-06 · Hessa — balanced B1+, the profile the plan fits
- **Card:** 30, bank customer-service supervisor, Manama, Bahrain. All skills **B1+** (speaking B1). Goal: B2 for promotion to branch manager. Chooses **25 min**. Studies after Fajr. Motivation: career + self-improvement. Constraints: Ramadan shift changes, one sick child episode. Personality: disciplined, likes checklists.
- **Onboarding:** after Fajr, 25 min, follows the iPhone reminder guide step by step. Loves it.
- **Placement:** A B1+, B 12/20, C objective B1, self-rating B1. → "comprehension B1+ · speaking B1 · start **B1 unit 4 (shopping & returns)**". **Right.**
- **Weeks 1–4:**
  1. *"عميل معصّب لأن رسوم انخصمت منه بالغلط. اعتذري وقولي إنك بتراجعين الحساب وبترجعين المبلغ خلال 3 أيام."*
     - Try 1: `I am so sorry about this. I will check your account and return the money during 3 days.`
     - Hint: missing `look into`, `within three days` · tip_ar: "within = خلال مدة".
     - Try 2: `I apologize for the mistake. I will look into your account and refund the money within three days.` — clean.
  2. *"زميلتك تسأل أي فرع أحسن تشتغل فيه. قارني بين فرعين."*
     - Try 1: `The Seef branch is more bigger than Muharraq but it is more busy.`
     - Hint: missing `bigger than`, `busier` · tip_ar: "لا تجمع more مع er".
     - Try 2: `The Seef branch is bigger than the Muharraq one, but it is busier.`
  3. *"مديرك سألك إذا قد استخدمتي النظام الجديد."*
     - Try 1: `Yes, I used it before two weeks, it is easy.`
     - Hint: missing `I've already used` · tip_ar: "before two weeks = two weeks ago".
     - Try 2: `Yes, I've already used it. I tried it two weeks ago and it's easy.`
  - In this profile the authored tips line up with the errors because her errors are the *unit's* target errors.
- **Months 2–6+:** Streak 5–6/7 nearly every week. One strengthen day in month 3 (relative clauses, 55%). Ramadan: light days, streak kept. Months 5–8 boredom: consolidation units help ("mixed is harder, feels real"). Phase B1 exam at month 7: fails writing part (~60-word paragraph scored 70%), retakes after 3 days, passes. **Does not quit.**
- **Level:** m6 B1+/B2− writing, B1+ speaking; m12 B2 writing, B1+/B2− speaking. On the PLAN 25+30 track.
- **Ratings:** onboarding 5 · placement 4 · lesson length 4 · reply practice 4 · hints 4 · listening cycle 4 · pronunciation 3 · SRS load 4 · unit check 4 · weekly streak 5 · then vs now 5 · Arabic UI 4 · offline 5.
- **Quote:** "منظم ومريح، كل يوم بعد الفجر وأحس بفرق. بس أبي كتابة أطول شوي، الإيميلات في الشغل أطول من جملتين."
- **Top problem:** replies too short for work writing. **Top suggestion:** extended reply per unit.

## D-07 · Yousef — gamer: big listening, weak writing
- **Card:** 19, university foundation year, Muscat, Oman. Listening **B2** (games, YouTube), speaking B1 (slangy), reading B1, writing **A2+** (`becouse, wich, alot, realy, frinds`; lowercase *i*). Goal: pass foundation English writing. Chooses **20 min**. Studies late at night in bed. Motivation: avoid failing, low patience. Personality: **impatient**, compares everything to Duolingo/games.
- **Onboarding:** taps 20 without reading. Sets "بعد العشاء", ignores the iPhone reminder guide.
- **Placement:** A: ticks 9 pseudowords (speed-clicks) → heavy penalty, vocab B1−. B 10/20. C objective B1−. → "comprehension B1 · speaking A2+ · start **0.3**". Plausible for writing; but **spelling is not measured anywhere** in placement, and his real listening is underused.
- **Weeks 1–4:**
  1. *"صديقك الأجنبي في اللعبة سألك وش سويت أمس."*
     - Try 1: `yesterday i play with my frinds alot, it was realy fun becouse we win`
     - Hint: missing `played`, `won` · tip_ar: past forms.
     - Try 2: `yesterday i played with my frinds alot it was realy fun becouse we won`
     - **All 5 spelling errors untouched.** Flexible matching (built to tolerate dictation spellings) does not flag them; the CUP "danger words" check in `arabic-l1-errors.md` is not in PLAN §5.4.
  2. *"تبي تطلب من الدكتور تمديد لتسليم الواجب."*
     - Try 1: `hi doctor can you give me more time for the homework, i was sick`
     - Hint: missing `Could I have`, `an extension` · tip_ar: Could I…?
     - Try 2: `Hi Doctor, could I have an extension for the homework? i was sick`
  3. *"صاحبك يسأل وش خطتك بعد الفاونديشن."*
     - Try 1: `im going to study engineering in the university insha'allah. i will to apply next month`
     - Hint: missing `I'm planning to` · tip_ar: "will + فعل بدون to".
     - Try 2: `I'm planning to study engineering at the university. I will apply next month`
- **Months 2–6+:** Week 2: reviews feel like chores; the iPhone TTS story voice is "robotic" next to YouTube. Points without leagues/rewards mean nothing to him. Week 6: exams, then stops. "Welcome back" after a month — doesn't open. **Quits week 6 (month 1.5).**
- **Level:** unchanged at m6/m12 (spelling unchanged).
- **Ratings:** onboarding 3 · placement 3 · lesson length 2 (too long for him) · reply practice 3 · hints 3 · listening cycle 2 (slow, robotic) · pronunciation 2 · SRS load 3 · unit check 3 · weekly streak 3 · then vs now 3 · Arabic UI 3 · offline 4.
- **Quote:** "ممل شوي، والصوت كأنه روبوت. وكتبت becouse عشرين مرة وما قال لي شي."
- **Top problem:** spelling never checked; content slow for a high-listening learner. **Top suggestion:** spelling danger-word check in replies + test-out for known chunks.

## D-08 · Reem — former English major, rusty mother of three
- **Card:** 35, homemaker, ex-English-literature graduate (12 years ago), Kuwait. Reading **B2**, writing B1+, listening B1, speaking **A2+ (rusty)**. Goal: speak with the kids' teachers and the nanny, maybe return to work. Chooses **20 min**. Studies during naps / after kids sleep. Motivation: identity ("كنت شاطرة"). Constraints: three kids, many interrupted sessions. Personality: warm, self-critical.
- **Onboarding:** 20 min, after Isha; the coping plan "إذا فاتني، يوم خفيف قبل النوم" fits her life exactly.
- **Placement:** A B2, B 14/20, C objective B1, self-rating A2. → "comprehension B2 · speaking B1 · start **B1 unit 1**". **About right** for typed output; spoken rust invisible (same blind spot as D-01, milder).
- **Weeks 1–4:** resume-anywhere is her favourite feature (kids interrupt 2–3 times per lesson). 3 light days/week.
  1. *"اتصلتي على المدرسة تقولين إن ولدك مريض وما بيحضر اليوم."*
     - Try 1: `Good morning, my son is sick today, he has fever, so he will not come to school.`
     - Hint: missing `has a temperature`/`has a fever`, `won't be able to` · tip_ar: article with illnesses (*a fever*).
     - Try 2: `Good morning, my son has a fever, so he won't be able to come to school today.`
  2. *"جارتك الأجنبية سألتك عن مطعم زين قريب."* (dictates with keyboard mic)
     - Try 1 (dictated): `There is a nice restaurant near the mall, they have a very good food and the price is not expensive.`
     - Hint: missing `I'd recommend`, `reasonable prices` · tip_ar (unit's, about comparatives).
     - Try 2: `I'd recommend a nice restaurant near the mall. They have a very good food and reasonable prices.`
     - *a very good food* survives — article error with an uncountable noun, not this unit's tip.
  3. *"صديقتك سألتك ليش ما رديتي على اتصالها أمس."*
     - Try 1: `Sorry, I was cook dinner and the kids was crying, I didn't heard the phone.`
     - Hint: missing `I was cooking`, `didn't hear` · tip_ar: was + -ing.
     - Try 2: `Sorry, I was cooking dinner and the kids were crying, I didn't hear the phone.` (*kids were* fixed from the model comparison).
- **Months 2–6+:** Weekly streak counts light days, so she keeps it most weeks; once fails (2 sick kids) and "welcome back" helps. Unit checks 65–80%; one strengthen day she likes ("ما فيه جديد، ارتحت"). Slow: ~1 unit every 2.5 weeks. "Then vs now" at month 3 makes her cry (good). **Does not quit.**
- **Level:** m6 speaking B1−, writing B1+; m12 speaking B1, writing B2−. Slower than PLAN 20-min row (mostly light days) — honest estimate would flag that; PLAN does recalc monthly, good.
- **Ratings:** onboarding 4 · placement 4 · lesson length 4 (light day saves her) · reply practice 4 · hints 3 · listening cycle 4 · pronunciation 4 (likes repeat-after) · SRS load 3 (piles up after light-day weeks) · unit check 4 · weekly streak 5 · then vs now 5 · Arabic UI 4 · offline 5.
- **Quote:** "رجّع لي ثقتي شوي شوي. حتى لو العيال قاطعوني أكمل من نفس المكان."
- **Top problem:** speaking rust not addressed beyond dictation. **Top suggestion:** spoken first attempt option.

## D-09 · Turki — officer with deployments, needs IELTS 6
- **Card:** 29, military officer, Abu Dhabi, UAE. Listening B1+, reading B1+, speaking **B1**, writing **B1**. Goal: IELTS 6 for a course abroad in 14 months. Chooses **25 min**. Rotations: 2–6-week field periods with poor/no signal. Motivation: duty, structured. Personality: disciplined but exhausted after field weeks.
- **Onboarding:** "وقت محدد 21:00". Asks whether it works with no network — the offline promise sells it.
- **Placement:** A B1+, B 12/20, C B1, self-rating B1. → "start **B1 unit 5 (health & doctor)**". **Right**, mostly.
- **Weeks 1–4:**
  1. *"وصلت الفندق والغرفة مو جاهزة. اطلب تترك شنطك واسأل متى بتجهز."*
     - Try 1: `Can I leave my bags here? When the room will be ready?`
     - Hint: missing `When will the room be ready`, `Would it be possible to` · tip_ar: "السؤال: will قبل الفاعل".
     - Try 2: `Would it be possible to leave my bags here? When will the room be ready?`
  2. *"زميل جديد في الدورة يسألك عن قوانين السكن: لازم يسجل دخوله قبل 10، وممنوع الضيوف."*
     - Try 1: `You must to sign in before 10, and you don't have to bring guests.`
     - Hint: missing `you mustn't` · tip_ar: "don't have to = مو لازم، mustn't = ممنوع".
     - Try 2: `You must sign in before 10, and you mustn't bring guests.` — a **meaning** error caught: best case of the design.
  3. *"اوصف شخص تحترمه واجد."*
     - Try 1: `My father is the person who I respect him most, he is very patient and hard-worker.`
     - Hint: missing `look up to`, `hard-working`.
     - Try 2: `My father is the person I look up to most. He is very patient and hard-working.` (resumptive pronoun gone by rewording, never named).
- **Months 2–6+:** Offline works perfectly in the field. But: month 3 field period 3 weeks → he studies offline but tired, light days only → review pile grows. Month 7 a 6-week deployment with zero study → returns to **~420 due reviews**; cap 60/day, "reviews first today" = **no new content for ~7 days**, then ~2 more weeks of reduced new. He feels he's "going backwards". Phase exam in sight but never reached. **Quits month 8.**
- **Level:** m6 B1+ speaking/writing; m12 B1+ (stalled). PLAN says B2 ~14 months — off track.
- **Ratings:** onboarding 4 · placement 3 · lesson length 4 · reply practice 4 · hints 3 · listening cycle 3 · pronunciation 3 · SRS load 2 (post-gap backlog) · unit check 3 · weekly streak 3 (field weeks always "broken") · then vs now 4 · Arabic UI 4 · offline 5.
- **Quote:** "بدون نت يشتغل وهذا أهم شي لي. بس رجعت من الميدان ولقيت مراجعات ما تخلص، وقفت."
- **Top problem:** post-gap review backlog freezes new content for weeks. **Top suggestion:** after a gap >14 days, a "return plan": triage overdue cards (mark only the most-lapsed for review, spread the rest over 2 weeks without shortening intervals), and allow 2 new items/day from day 3.

## D-10 · Lulwa — B2 HR manager wanting C1 polish
- **Card:** 41, HR manager, Jeddah, KSA. Reading **C1**, listening B2+, writing **B2** (formulaic: `Please be informed`, `as per`, `kindly`), speaking B2. Goal: C1 — polished formal writing, presentations, hedging. Chooses **30 min**. Studies early morning. Motivation: mastery. Personality: **perfectionist, demanding**.
- **Onboarding:** 30 min. "C1 خلال ~2 سنة" — she expects ~6–9 months from B2; the pre-placement estimate assumes a lower start.
- **Placement:** A C1, B 18/20, C objective B2+, self-rating B2. → "comprehension C1 · speaking B2 · start **B2 unit 4 (work: emails, meetings, negotiation)**". Plausible, but **20 grammar items for 40 units = ~1 item per 2 units**: at B2/C1 the test can't separate "B2 unit 4" from "C1 unit 1" reliably; one guess moves her a whole phase.
- **Weeks 1–4:**
  1. *"موظف طلب ترقية قبل وقتها. ردّي برفض لطيف وشجّعيه."*
     - Try 1: `Thank you for your request. Unfortunately, we cannot approve the promotion at this stage, as per company policy a minimum of two years is required. However, I strongly encourage you to keep up your excellent performance, and we will revisit this next year.`
     - Hint: missing `I'm afraid`, `in the meantime` (her reply is already better than needed).
     - Try 2: she inserts both chunks; the model is 2–3 sentences, **simpler than her first try**. Learns nothing; feels patronised.
  2. *"اكتبي ملاحظة للإدارة إن نتائج الاستبيان يمكن تشير لضعف في الرضا الوظيفي."*
     - Try 1: `The survey results indicate that employees are not satisfied with the work environment.`
     - No hint (keyChunks present). What she needed — hedging (`may suggest`, `appear to be`) — is a C1 unit she hasn't reached.
  3. *"بلّغي الموظفين إن النظام الجديد يبدأ من أول يناير."*
     - Try 1: `Please be informed that the new system will be implemented starting from 1st of January.`
     - No hint (passive chunk present). Model `The new system will come into effect on January 1.` — diff highlights *Please be informed / starting from* but **no explanation why** (register), so she keeps them.
- **Months 2–6+:** B2 content well below her level; 8 new chunks/day, most already known, no way to say "I know this"; she presses Easy constantly. Month 4 boredom, month 5 stops. **Quits month 5.**
- **Level:** m6/m12 unchanged B2 writing.
- **Ratings:** onboarding 3 · placement 2 · lesson length 3 · reply practice 2 · hints 2 · listening cycle 2 (B2 stories by TTS, slow) · pronunciation 2 · SRS load 4 · unit check 3 · weekly streak 3 · then vs now 3 · Arabic UI 4 · offline 4.
- **Quote:** "ممتاز للمبتدئ والمتوسط، بس لمستواي بطيء. أبي أحد يصحح أسلوبي الرسمي، مو يعطيني عبارات أعرفها."
- **Top problem:** too slow / too easy at the top; register differences shown but never explained. **Top suggestion:** chunk test-out + register notes in the model diff (`diff_ar` per alternative).

---

## Group summary

| id | level (R/L/S/W at start) | min | quit? month | level at 6 / 12 months (production) | avg rating | top problem |
|---|---|---|---|---|---|---|
| D-01 Noura | B2/B1+/A2+/B1 | 25 | no | S A2+–B1− W B1+ / S B1 W B2− | 3.9 | typed practice never trains spoken courage |
| D-02 Faisal | B1/B2/B1+ fluent (A2+ acc.)/A2+ | 20 | **yes, m3** | B1− acc. / back near baseline | 2.8 | checker rewards chunks, misses his errors |
| D-03 Maryam | B1+/B1+/B1/B1− | 30 | **yes, m3** (switched to IELTS course) | B1+ (mostly course) / n/a | 3.2 | no extended writing; not exam-relevant |
| D-04 Khalid | B2/B1/B1/B1+ | 20 | no | W B1+ S B1 / W B2− S B1+ | 3.8 | business-English fossils never trapped |
| D-05 Abdullah | B2/B2+/B2 (fossils)/B1+ | 20 | **yes, m4** | unchanged / unchanged | 2.8 | placement + replies both miss fossils |
| D-06 Hessa | B1+ all, S B1 | 25 | no | B1+–B2− / B2 W, B1+–B2− S | 4.2 | replies too short for work writing |
| D-07 Yousef | B1/B2/B1/A2+ | 20 | **yes, m1.5** | unchanged / unchanged | 2.8 | spelling never checked; too slow |
| D-08 Reem | B2/B1/A2+/B1+ | 20 | no | S B1− W B1+ / S B1 W B2− | 4.1 | spoken rust not addressed |
| D-09 Turki | B1+/B1+/B1/B1 | 25 | **yes, m8** | B1+ / B1+ (stalled) | 3.5 | post-gap review backlog freezes new items |
| D-10 Lulwa | C1/B2+/B2/B2 | 30 | **yes, m5** | B2 / B2 | 2.8 | too easy/slow; register never explained |

**Group:** 6 of 10 quit within 8 months (4 within 5 months). Average rating **3.4**. The plan works well for the **balanced B1–B1+** profile (D-06, D-04, D-08) and badly for **uneven or advanced** profiles — which is what B1–B2 adults mostly are. Lowest-rated items across the group: hints (2.7), placement (3.0), reply practice (3.2), pronunciation minute (2.6). Highest: offline (4.6), then-vs-now (4.0), weekly streak (3.6), Arabic UI (3.8).

Placement accuracy: right for 5 (D-02, D-04, D-06, D-08, D-09), half-right for 2 (D-01 spoken level invisible; D-03 right CEFR, wrong goal), wrong in a way that matters for 3 (D-05 skipped his fossils, D-07 spelling unmeasured, D-10 phase boundary on 1–2 items).

---

## Top 5 issues (ranked by how many learners hit them)

### 1. The reply checker only detects *missing* chunks — it never catches errors in what was written (7/10: D-02, D-03, D-04, D-05, D-07, D-09, D-10)
Fossilized and accuracy errors (*I am agree, discuss about, since two months, revert back, people is, a very good food, becouse*) pass as long as the keyChunks are present; the reply even scores as "good". Fixes only happen when the situation's single `tip_ar` happens to match the learner's error (≈1 in 3). Flexible matching built for dictation spellings also lets misspellings through, and a tense variant (*arriving*) can hide *will arriving*.
**Fix (no AI, fits §5.4/§7):** add an authored, **global error-trap list** checked on every reply, separate from keyChunks:
`ErrorTrap { id, pattern /* regex */, fix_en, tip_ar, cefr }` — seeded from `research/notes/arabic-l1-errors.md` #1–#9 and STYLE §4 (`\bam (agree|worry)\b`, `discuss(ed)? about`, `since \w+ (days|months|years)`, `didn't \w+ed`, `should to|must to|will to`, `more \w+er`, `informations|advices`, `revert back`, `that I \w+ it`, `\b(he|she) don't`, `will \w+ing`, CUP danger words *becouse/wich/alot*). Hits are underlined in the diff with the Arabic tip; the hint step shows the first trap hit **before** the missing chunks. Each trap the learner hits twice becomes an SRS **"sentence fix" card** (Arabic prompt → learner writes the correct sentence; production direction kept). Keep dictation variants per chunk, but never accept a trap word as a variant. A trap hit lowers the reply from "excellent" to "good" so points and unit-check scores stop rewarding broken sentences.

### 2. Too slow / too easy for B1–B2 learners: no way to prove a chunk is already known (6/10: D-02, D-03, D-05, D-07, D-09, D-10)
New items are capped at 8/day; a 25–40-chunk unit takes 4–5 days even if the learner knows most of it. "Skip chunks the placement proved you know" (§4.1) cannot work — Part A tests 60 single words by yes/no, not chunks. Advanced learners press "Easy" on everything and get bored by month 4.
**Fix:** a **"أعرفها" test-out** on each new chunk: the learner must *produce* it from the Arabic prompt once (typed, matcher + traps). Correct → card enters SRS with a long first interval (e.g. 21 days) and does **not** count toward the new-item cap; wrong → normal new item. Plus an optional **unit fast-track**: take the unit check *before* the unit; ≥85% (incl. 3 new situations with 0 trap hits) → unit marked done, its chunks scheduled at long intervals, learner moves on. Intervals are never shortened, so [ق-1]/[ق-9] still hold.

### 3. Placement measures recognition, not production, and the start-unit rule is undefined (5/10: D-01, D-05, D-07, D-09, D-10)
Part A is yes/no recognition; Part C's "objective items" are word ordering and tense choice — also recognition. Fossilized errors (D-05) and spoken freezing (D-01) are invisible; spelling (D-07) is never tested. 20 grammar items for 40 units is ~1 item per 2 units, so at B2/C1 one guess moves a learner a whole phase (D-10). PLAN never says whether the start unit is the first failed item or a threshold, and either reading misplaces someone (D-05: B2 skipping his B1 fossils, or B1 unit 1 for one slip).
**Fix:** (a) define the rule in PLAN §4.1: *start = first unit in the lowest phase where ≥2 of its tagged items are wrong; a single miss sends that unit's pattern to a week-1 review, not the start unit.* (b) Make Part B items **typed gap-fills** (write the verb form, as `arabic-l1-errors.md` #2 recommends), not multiple choice. (c) Add 2 **typed situation replies** to Part C, scored by the keyChunk matcher + error traps (issue 1) — objective, no AI. (d) For every skipped unit, put its error traps into a **week-1 "diagnostic review"** (production drills) so fossils in skipped units still get caught. (e) Raise Part B to ~30 items or make it adaptive (as CLAUDE.md already says) so there are ≥2 items per B2/C1 unit band.

### 4. No extended writing at B1–B2; models are 1–3 sentences (5/10: D-03, D-04, D-06, D-09, D-10)
Office workers write emails, IELTS candidates write 250 words, and the phase exam asks for a 150-word B2 paragraph — but daily practice never goes beyond 2–3 sentences, so the exam's writing part is the first long text the learner ever writes (D-06 failed it first time). Register differences (*Please be informed / as per / revert back*) are shown in the diff but never explained.
**Fix:** one **"extended reply"** per B1/B2 unit (B1 ~60 words, B2 ~120–150, matching §4.4): Arabic brief (e.g. full email to a supplier), model paragraph, 2 alternatives, keyChunks + traps, and a 4-line **self-check list in Arabic** (opening/closing, linkers, one example, register). Add `diff_ar` notes to alternatives so the comparison explains *why* (register, not just "different"). State honestly on onboarding/settings that the app is not IELTS band prep.

### 5. Typed practice does not train speaking fluency or courage (5/10: D-01, D-02, D-07, D-08, D-09)
Speaking is only via the keyboard mic, optional, and unscored; "say it again" is ≤2×/week and most learners type it. Frozen speakers (D-01, D-08) improve in writing but not speaking; fluent-but-inaccurate speakers (D-02) never meet time pressure — where `arabic-l1-errors.md` #3 says copula errors actually appear. B2 stories read by iPhone TTS at 300–500 words feel robotic (D-03, D-07, D-10).
**Fix (keeps "never score pronunciation"):** a per-reply **"قلها أول" (speak first) toggle**: first attempt must come from the keyboard mic, with a soft 30-second timer and a words-count, then the normal hint → second attempt → model. Score only content (chunks + traps on the transcript), never pronunciation. Count spoken first attempts toward "say it again" WPM. Keep the optional natural-audio files (§5.3 "later") as the first post-M2 audio upgrade for B2 stories.

---

## Other issues found (fewer learners, still worth fixing)
- **B2 content timing (affects any B2 placement):** PLAN §10 ships B2 in M6+ batches, but placement (M3) can already output a B2 start unit. Until B2 exists, placement must cap the start at the last built unit and say so honestly ("محتوى B2 قيد الكتابة؛ نبدأك من … ونراجع الأنماط اللي فاتتك").
- **Onboarding estimates assume an A2 start** (`js/profile.js` texts shown before placement): B1/B2 learners (D-01, D-05, D-10) see "B1 خلال ~4 أشهر" and think the app isn't for them. Show "التقدير النهائي بعد اختبار المستوى" until placement, then the per-level range §4.1 already promises.
- **Post-gap backlog** (D-09, partly D-04, D-08): the "reviews first" rule is correct but after 4+ weeks off it freezes new content for 1–2 weeks. A return plan that spreads overdue cards (without shortening any interval) and allows 2 new items/day from day 3 would keep returning learners.
- **Unit-check scores inflate** for accuracy-weak learners because they are chunk-based (D-02, D-05); the level bar then over-reports. Fixed by issue 1 (trap hits count against the 3 situation items).
- **IELTS/CEFR mapping** asked by 2 learners (D-03, D-09): a one-line, sourced note (verified by source-researcher) would manage expectations.
