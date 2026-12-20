# Simulated learner study — Group B (weaker than target: A1–A2)

Date: 2026-12-20. Author: simulation agent, Group B.
**These are model simulations, not real people.** They stress-test PLAN.md (§3–§8) and the live M1 onboarding (`js/profile.js`, `js/screens/onboarding.js`) with learners **below** the app's target (A2+/B1 comprehension). Features not yet built (placement, lesson, SRS, listening, reply, checks, motivation) are simulated exactly as PLAN.md describes them.

Calendar used: start 2026-12-20 → month 2 ≈ Ramadan (≈ 8 Feb – 9 Mar 2027), Eid al-Fitr ≈ 10 Mar, summer travel month 7–8, Eid al-Adha ≈ mid-May (month 5).

Question being tested: **does the Bridge phase (0.1–0.6) and the placement test (§4.1) handle A1–A2 learners, or lose them?**

Short answer: the Bridge works for the **top 3** of this group (A2 learners with steady time). It loses the A1s. Three things do most of the damage: the placement has no floor, the reply drill starts from a blank page, and the time budget assumes the learner types at normal speed.

---

## Persona cards and journeys

### GB-01 — Mother of two, 15 minutes max
- **Card:** 34, Kuwait, stay-at-home mother (worked in admin before marriage), kids aged 2 and 5. Reading A2, listening A2, speaking A1+, writing A1. Goal: talk to the kids' English-medium teachers, the doctor and the nanny, and help the 5-year-old with homework. Has 15 min at most, after the kids sleep (~20:30), often cut short. iPhone 13, uses it one-handed. Motivation: her children (strong, steady). Constraints: kids wake up, Ramadan, summer travel to family. Personality: conscientious but easily discouraged by "you're behind".
- **Onboarding:** Wants 15. Lowest option is **20**, so she takes it, knowing she won't do it. Cue: "after Isha". The estimates (B1 in 5–6 months) don't mean anything to her. She asks herself "what if I only have 10 minutes?" The light day is mentioned in one small grey line (`ESTIMATE_NOTE`), and she misses it.
- **Placement:** Part A: she knows ~40% of the A2 words and almost none above B1. She says "yes" to 4 of the 20 pseudowords because they "look like school words", so the guessing correction pulls her vocabulary size down. Part B: 7/20, all from the 0.1–0.3 items. Part C: word order OK, tense choice weak. She rates herself at the A2 anchor. Result: comprehension A2, speaking A2-, **start 0.1**. The unit is right. Calling her "speaking A2" is generous.
- **Weeks 1–4:** The real lesson takes 13–18 min and gets interrupted 2–3 times. Resume-anywhere saves her. She uses the **light day 4 of 7 days**. A light day is review + 2 replies with **no new items**, so unit 0.1 (25–40 chunks at ≤5/day, only on full days) takes about 3 weeks.

| # | Situation (Arabic prompt) | Attempt 1 | Hint shown | Attempt 2 | What the comparison teaches |
|---|---|---|---|---|---|
| 1 | (0.1) معلمة ولدك الأجنبية سألتك وش تسوين. قولي لها إنك ربة بيت وعندك ولدين. | `I am house wife. I have two child.` | `stay-at-home mom` · `two kids/children` — tip: "قبل الوظيفة نحط a، وجمع child = children" | `I am a housewife. I have two children.` | Model `I'm a stay-at-home mom. I have two kids.` Teaches *a* before a job and the irregular plural. Her attempt 2 is accepted as an alternative. Good. |
| 2 | (0.2) الدكتورة سألت عن ولدك. قولي إنه ينام متأخر كل يوم وتعبان اليوم. | `He sleep late every day. Now he tired.` | `goes to bed late` · `he's tired` — tip: "he + فعل = s، ولازم is قبل tired" | `He sleeps late every day. Today he is tired.` | Model `He goes to bed late every night, and he's tired today.` Teaches 3rd-person -s and the missing *be* (L1 errors #3, #4). |
| 3 | (0.3) المعلمة سألت ليش ولدك غاب أمس. قولي إنه كان مريض ورحتوا الدكتور. | `Yesterday he is sick and we go to doctor.` | `was sick` · `went to the doctor` | `Yesterday he was sick and we went to doctor.` | Model `He was sick yesterday, so we went to the doctor.` The past forms stick. The missing *the* is shown in the diff, but she doesn't notice it among the other differences. |

- **Months 2–6+:** In Ramadan (month 2) she only does light days. She reaches 5 days in **1 week out of 4**, so the weekly streak almost never counts, and to her that feels like failing. The unit 0.2 check on day 3 of 0.3 gives 58% → a strengthen day. She accepts it. The monthly "then vs now" is her best moment (month 2: her first reply next to her current one). In months 4–6 progress is slow but real. In month 7 (summer, a month away) there's a 5-week gap. "Welcome back" is kind, but the backlog is above 60 reviews, so there are no new items for days. In month 9 she stops: she has slipped into using the app as a review-only habit.
- **Ratings (1–5):**

| Item | Score | Reason |
|---|---|---|
| Onboarding | 3 | Clear and kind, but no 15-min choice and the light day is hidden in small text. |
| Placement | 3 | Start unit right; the pseudowords made her feel tricked. |
| Lesson length | 2 | 20 min never happens in her evening. |
| Reply practice | 4 | Real situations about her kids; she felt she was speaking for herself. |
| Hints | 4 | The Arabic tip on *is* was the most useful line in the app. |
| Listening cycle | 3 | Good story, but the English questions take her too long. |
| Pronunciation minute | 3 | Fine, but she whispers so she won't wake the kids. |
| SRS load | 3 | OK until the summer gap, then a wall. |
| Unit check / strengthen | 3 | Accepted it, but it took a scarce full day. |
| Weekly streak | 2 | 5 of 7 days is out of reach for her life. |
| Then vs now | 5 | Seeing her first reply next to today's made her cry (in a good way). |
| Arabic UI | 5 | Natural, Gulf-friendly. |
| Offline | 4 | Works at her mother's house with weak Wi-Fi. |

- **Quote:** «تطبيق مرتب ويحترمك، بس مسوّينه لوحدة عندها نص ساعة. أنا عندي ربع ساعة لو الله يسّرها، ومرات اليوم الخفيف بس، وكذا ما أتقدم.»
- **Top problem:** no format below 20 min **that still adds new material**. The light day has 0 new items. **Top suggestion:** add a 15-min option, and let a light day with no backlog include 1–2 new chunks.

---

### GB-02 — Teenager, gamer
- **Card:** 15, Riyadh, Saudi Arabia, grade 9. Reading A2, listening A2+/B1 (gaming YouTube, voice chat), speaking A2 (fast, broken), writing A1+ (lowercase, "u", "ur", no apostrophes). Goal: school marks and talking in games. Picks 20 min, custom 22:00. Always on his phone. Motivation: competition, status with friends. Constraints: school exams, Ramadan nights, the family limits phone time. Personality: impatient, skims everything.
- **Onboarding:** Skips the text and taps "التالي" 3 times. The reminder guide is ignored. Wishes the UI were in English ("I'm not a kid").
- **Placement:** Part A: he knows many B1 words from games and taps "yes" fast. He says yes to 7 of 20 pseudowords, so his vocabulary estimate drops. Part B: 11/20. Part C: good at word order. His self-rating says B1 (he overrates himself), but it's secondary. Result: comprehension B1, speaking A2, **start 0.3**. That is roughly fair, but it **skips 0.1**, where his written present simple (*he play*) is weakest, and "skip chunks proven known" never tests those chunks in writing.
- **Weeks 1–4:**

| # | Situation | Attempt 1 | Hint | Attempt 2 | Comparison teaches |
|---|---|---|---|---|---|
| 1 | (0.3) زميلك الأجنبي سألك وش سويت في الويكند. قل له إنك رحت البر مع أهلك وكان الجو حلو. | `i go to desert with my family and the weather is very nice` | `went to the desert` · `was really nice` — tip on past | `i went to the desert with my family and weather was very nice` | Model `I went to the desert with my family. The weather was really nice.` Teaches past forms. He loses *the* before *weather*. Lowercase is ignored by the matcher (correct per §5.4). |
| 2 | (0.4) صديقك سأل وش بتسوي بكرة. قل إنك بتلعب كورة مع ربعك بعد المدرسة. | `tomorow i will playing football with my freinds after school` | `I'm going to play` — tip: "will/going to + فعل بدون ing" | `tomorow im going to play football with my freinds after school` | Model `I'm going to play football with my friends after school tomorrow.` Grammar fixed. *tomorow / freinds* (L1 error #7) are not key chunks, so they appear only in the diff and he never looks. |
| 3 | (0.5) في مطعم، اطلب برجر وموية. | `give me burger and water` | `Can I have…` · `I'd like…` | `can i have burger and water please` | Model `Can I have a burger and a bottle of water, please?` Teaches the polite request. Articles still missing. |

- **Months 2–6+:** Week 2: "where are the points?" Points/streak come in M4, so in the simulated full plan he sees light points with no leagues and no friends, and that doesn't move him. The situations are adult (manager, colleague, hotel), and he has no colleagues. During midterms and Ramadan (month 2) he stops for 12 days. He comes back once to the welcome screen plus 70 due reviews. **Quits in month 2 (week 7).** His English keeps growing through games, but his writing does not.
- **Ratings:**

| Item | Score | Reason |
|---|---|---|
| Onboarding | 3 | Fast, but "too much reading". |
| Placement | 3 | Mostly right; the pseudoword trap annoyed him. |
| Lesson length | 3 | 20 min is OK when he's in the mood. |
| Reply practice | 3 | Useful, but "colleague/manager" isn't his life. |
| Hints | 3 | Clear, but he skips to "show model now". |
| Listening cycle | 3 | Easy to understand; the predict step felt childish. |
| Pronunciation minute | 2 | Embarrassing at home; skipped. |
| SRS load | 2 | The typed Arabic→English cards are a grind. |
| Unit check / strengthen | 3 | Didn't care. |
| Weekly streak | 2 | Weekly is too slow for him; he wants daily fire. |
| Then vs now | 3 | Saw it once. |
| Arabic UI | 3 | Prefers English. |
| Offline | 4 | Fine. |

- **Quote:** «التطبيق مو سيء بس ممل شوي، كله شغل ومدير واجتماع. لو فيه شي أتحدى فيه ربعي كان كملت.»
- **Top problem:** adult, work-only situations and no social pull. **Top suggestion:** include study/school/gaming/sport situations among the Bridge replies, as alternatives in the same pattern. No leagues: that would break [ق-4].

---

### GB-03 — Labourer, learned English by ear
- **Card:** 41, Yemeni, steel-fixing foreman on construction sites in Jeddah, Saudi Arabia. Learned English by ear from Indian, Filipino and Pakistani co-workers. Listening A2, **speaking A2** (fluent pidgin: "you bring rod, finish today, no problem"), reading A1, writing pre-A1/A1 (spells by sound: *tomoro, finsh, brobly*). Arabic literacy basic (intermediate school). iPhone 8 (iOS 16, few English voices). Shift 06:00–18:00, 6 days. Weak camp Wi-Fi. Goal: talk to engineers without a translator, get promoted to site supervisor. Motivation: very strong, practical. Personality: proud, practical, shy about writing.
- **Onboarding:** Picks 20, after Isha. Reads the Arabic slowly but fine. Likes "بدون نت" most.
- **Placement:** **Badly wrong for him.** Part A is written yes/no: he knows *schedule, concrete, steel, inspection* by sound but doesn't recognise the spelling, so he says "no" to words he uses daily. Vocabulary is underestimated. Part B (written gap-fill): 6/20. Part C (word order, tense choice): weak on paper. No part listens or speaks. Result: comprehension A1/A2, **speaking A1**, start 0.1. The start unit is right for his *writing*, but the profile calls him "speaking A1" when he talks every day. He feels insulted: «أنا أكلم المهندسين كل يوم!».
- **Weeks 1–4:** He answers replies with **keyboard dictation**, which is his real strength. Dictation hears his accent mostly right, and autocorrect cleans the spelling, so the attempt looks better than his writing is. He reads the model answer slowly, and the 🔊 button is what he really uses.

| # | Situation | Attempt 1 (dictated) | Hint | Attempt 2 | Comparison teaches |
|---|---|---|---|---|---|
| 1 | (0.1) مهندس جديد سألك وش شغلك. قل إنك مسؤول العمال وتشتغل ست أيام بالأسبوع. | `I am foreman I working six day in the week` | `I work six days a week` — tip: "I working ← I work، و days جمع" | `I am foreman. I work six days in week.` | Model `I'm a foreman. I work six days a week.` Teaches *a week* (Arabic في الأسبوع → *in the week*) and *a* before a job. |
| 2 | (0.2) المشرف اتصل يسأل وش يسوون العمال الحين. قل إنهم يصبون خرسانة الحين. | `now the workers pouring concrete` | `are pouring` — tip: "لازم are قبل -ing" | `Now the workers are pouring the concrete.` | Model `The workers are pouring concrete right now.` Teaches the missing *be* in speech, his #1 error, which an ear-learner fossilises. |
| 3 | (0.5) اطلب من المهندس يعطيك الرسمة لأنك ما عندك نسخة. | `Engineer give me drawing I don't have copy` | `Could you give me…` · `a copy` | `Could you give me drawing please I don't have copy.` | Model `Could you give me the drawing, please? I don't have a copy.` Teaches polite requests (very useful on site). Articles stay missing. |

- **Listening cycle:** He does well on "listen without text" and would get 3/3 if the questions were spoken. But the questions are **written English (`q_en`)**, so he takes 2–3 minutes per question. He can't do the two-sentence English summary in writing; he dictates it.
- **Months 2–6+:** In Ramadan the shifts are shorter, and he studies more (best month). His weekly streak holds with 6-day shifts by using light days. In months 6–7 he goes home to Yemen for Eid al-Adha leave, 5 weeks, with weak internet. Offline works because the content is cached, and he studies 3 days a week. The unit checks are written, so he scores ~60–65%, borderline. **Does not quit**, but feels "the app tests my weakness, not my English".
- **Level:** month 6: speaking A2 (more accurate: *are pouring*, *Could you*), writing A1+/A2-. Month 12: speaking A2+, writing A2. The PLAN §3 table at 20+20 says B1 in 5–6 months, which is far off for him.
- **Ratings:**

| Item | Score | Reason |
|---|---|---|
| Onboarding | 4 | Simple; "works offline" sold it. |
| Placement | 1 | All reading; called him speaking A1. |
| Lesson length | 3 | Fine after work, but slow reading makes 20 min into 30. |
| Reply practice | 3 | Dictation makes it work; without it he couldn't. |
| Hints | 3 | Useful, but he must read them; wishes the tip had a 🔊. |
| Listening cycle | 3 | The listening is easy; the written English questions are the hard part. |
| Pronunciation minute | 4 | Loves "repeat after me"; the p/b sentences help. |
| SRS load | 3 | Typed cards are hard; he dictates them too. |
| Unit check / strengthen | 3 | Borderline every time because it's all reading. |
| Weekly streak | 4 | Light days keep it alive on long shifts. |
| Then vs now | 4 | Proud to see *are pouring* next to month 1. |
| Arabic UI | 4 | Good; a bit wordy for him. |
| Offline | 5 | Worked in the camp and in Yemen. |

- **Quote:** «أنا أتكلم إنجليزي من سنين بس ما أعرف أكتبه. التطبيق علّمني أقولها صح، بس اختباراته كلها قراءة وكتابة وكأني ما أعرف شي.»
- **Top problem:** placement and checks measure only reading/writing, and the listening questions are written. **Top suggestion:** read every placement item and comprehension question aloud (🔊, `speechSynthesis`); add a listen-and-pick item to Part C; show "listening A2" separately from "writing A1".

---

### GB-04 — Never typed English on a phone
- **Card:** 52, Al Ain, UAE, retired army warrant officer, now rents flats to expat tenants. Reading A2 (signs, contracts with help), listening A2, speaking A2-, writing A1 **on paper only**. His iPhone has only the Arabic keyboard, and he types with one finger. Goal: deal with tenants and plumbers directly, travel. Motivation: discipline, pride. Constraints: eyesight (reading glasses), grandchildren at weekends. Personality: methodical, patient, dislikes asking for help.
- **Onboarding:** Smooth. Picks 20, after Fajr. He sets up the iPhone reminder correctly.
- **Placement:** Parts A and C are taps, fine. **Part B is gap-fill, and PLAN doesn't say whether it is typed or multiple choice.** If typed, he hits the Arabic keyboard on question 1 and can't continue. **His son adds the English keyboard the next day.** No screen in the app explains the globe key, auto-capitalisation or autocorrect. On a retake: 9/20. Result: comprehension A2, speaking A2-, start 0.1. Right.
- **Weeks 1–4:** The first lesson takes **45 min**, mostly hunting for keys. By week 3 it's ~28 min. Autocorrect silently fixes *bulding → building* and *tomorow → tomorrow*, so his spelling weakness never shows (the same problem as dictation hiding p/b).

| # | Situation | Attempt 1 | Hint | Attempt 2 | Comparison teaches |
|---|---|---|---|---|---|
| 1 | (0.1) مستأجر جديد سألك وش تشتغل. قل إنك متقاعد من الجيش وعندك عمارات للإيجار. | `i am retire from Army. i have building for rent` | `I'm retired` · `two buildings` — tip: "retired صفة، والجمع s" | `I am retired from the army. I have two buildings for rent.` | Model `I'm retired from the army. I have two buildings for rent.` Teaches *retired* as an adjective and the plural -s. Near-perfect second try. |
| 2 | (0.5) اتصل على السباك واطلب منه يجي بكرة الصبح. | `you can come tomorrow morning?` | `Could you come…` — tip: "في السؤال can/could قبل you" | `Could you come tomorrow morning?` | Model `Could you come tomorrow morning, please?` Teaches question inversion (L1 error #8). Success. |
| 3 | (0.3) المستأجر سأل ليش ما رديت أمس. قل إنك كنت في المستشفى مع زوجتك. | `Sorry I am in hospital yesterday with my wife` | `I was at the hospital` | `Sorry I was in the hospital with my wife yesterday.` | Model `Sorry, I was at the hospital with my wife yesterday.` Teaches *was*. *in the hospital* must be in the alternatives (US usage) or he is wrongly marked different. |

- **Months 2–6+:** Very regular: Fajr is a perfect cue (5–6 days every week). In Ramadan he moves to after Taraweeh. Unit checks 65–75%. Months 4–9 are boring, but "then vs now" and the level bar keep him going. **Finishes the Bridge around month 6** (6 units + 1 review unit). The phase exam writing part (is it ~60 words at Bridge? PLAN gives 60 for B1 and doesn't say for Bridge) takes him 25 min alone. He passes on the retake.
- **Level:** month 6: A2 all skills. Month 12: speaking A2+/B1-, writing A2+. Slower than PLAN's B1 in 5–6 months, but steady.
- **Ratings:**

| Item | Score | Reason |
|---|---|---|
| Onboarding | 4 | Clear; the reminder guide was excellent for him. |
| Placement | 2 | Stuck at the keyboard; needed his son. |
| Lesson length | 2 | The estimate lies for one-finger typists (45 → 28 min). |
| Reply practice | 4 | Real tenant/plumber situations; very useful. |
| Hints | 4 | Short and exact. |
| Listening cycle | 4 | Slow speed and the transcript help. |
| Pronunciation minute | 4 | Does it every time. |
| SRS load | 3 | Typing each card is slow. |
| Unit check / strengthen | 4 | Fair; the strengthen day once was welcome. |
| Weekly streak | 5 | Suits a disciplined man. |
| Then vs now | 5 | Strong proof. |
| Arabic UI | 5 | Respectful, clear. |
| Offline | 4 | Fine. |

- **Quote:** «أول يوم قعدت ساعة إلا ربع ما أعرف أطلع الكيبورد الإنجليزي، ولدي ركّبه لي. بعدها صار التطبيق ممتاز ومرتب، والحين أكلم السبّاك بنفسي.»
- **Top problem:** no keyboard setup help, and the time estimates assume normal typing speed. **Top suggestion:** add a "إعداد الكيبورد الإنجليزي" step in the Speech check screen (add keyboard, globe key, autocorrect on/off), and recalibrate the lesson budget from the learner's measured speed in week 1.

---

### GB-05 — Reads well, barely writes
- **Card:** 27, Muscat, Oman, medical records clerk in a hospital. Reading **A2+/B1** (forms, medical terms), listening A2, speaking A1+ (shy), writing A1+. Goal: her department wants staff to handle English emails and patient questions; a possible promotion. Picks **25** ("recommended"), after Dhuhr at work. Motivation: career; extrinsic. Constraints: rotating shifts, Ramadan hours. Personality: shy, quiet, conscientious.
- **Onboarding:** Fine. Chooses 25 because the app recommends it.
- **Placement:** **Overplaces her.** Part A: strong recognition, vocabulary size near B1. Part B: gap-fill is recognition-friendly, 13/20. Part C's "objective" items (word order, tense choice) are **receptive**, and she gets them right. Her self-rating (A1 anchor) is ignored as secondary. Result: comprehension B1, "speaking A2", **start 0.4**. Her real production is A1+: she can't yet write a correct present-simple sentence about herself.
- **Weeks 1–4:**

| # | Situation | Attempt 1 | Hint | Attempt 2 | Comparison teaches |
|---|---|---|---|---|---|
| 1 | (0.4) زميلتك سألت وش خططك للويكند. قولي إنك بتزورين أهلك في نزوى. | `I going to visit my family in nizwa.` | `I'm going to` — tip: "لا تنسين am" | `I am going to visit my family in Nizwa.` | Model `I'm going to visit my family in Nizwa this weekend.` Teaches the missing *am*. Fine. |
| 2 | (0.4) قولي للمديرة إنك بتخلصين التقرير بكرة الصبح وبترسلينه لها. | `I finish the report tomorrow morning and send it.` | `I'll finish` · `send it to you` | `I will finish the report tomorrow morning and I send it to you.` | Model `I'll finish the report tomorrow morning and send it to you.` Teaches that *will* covers both verbs. She doesn't get it ("why no *will* before send?"); a 3-line Arabic note on the diff would help. |
| 3 | (0.5) مريض سألك وين قسم الأشعة. قولي إنه في الدور الثاني جنب المصعد. | `Radiology in second floor near elevator` | `It's on the second floor` · `next to the elevator` | `It is in the second floor next to the elevator.` | Model `It's on the second floor, next to the elevator.` Teaches *it's* (no copula before). *in → on the floor* stays wrong because the preposition is inside the key chunk and the matcher flags it only as "missing chunk". |

- **Months 2–6+:** Replies in units 0.4–0.5 are mostly "show model now". The unit 0.4 check: 48% → strengthen day. The 0.5 check: 55% → strengthen. **Nothing tells the app she was placed too high.** PLAN has no rule to move a learner back after repeated weak checks, and the placement retest is every 3 months. In month 3 she asks a colleague and manually… she can't: there is no "choose unit" setting in PLAN §6.8. She keeps going. Reply quality improves slowly in months 3–6. She skips the pronunciation minute every time (shy, at work). In month 8 the boredom months hit, and the promotion English requirement is postponed. **Quits month 8.**
- **Level:** month 6: writing A2-, speaking A2-. Month 12: quit at A2- / A2.
- **Ratings:**

| Item | Score | Reason |
|---|---|---|
| Onboarding | 4 | Clear and calm. |
| Placement | 1 | Placed her by her reading; production was much lower. |
| Lesson length | 3 | 25 is right, but replies take most of it. |
| Reply practice | 3 | Too hard at 0.4; better after month 3. |
| Hints | 3 | Show what's missing, not why. |
| Listening cycle | 4 | Her strength; she likes the transcript. |
| Pronunciation minute | 2 | Too shy; skips. |
| SRS load | 3 | OK. |
| Unit check / strengthen | 2 | Two strengthen days in a row felt like failing. |
| Weekly streak | 3 | Shifts break some weeks. |
| Then vs now | 4 | Helpful in month 3. |
| Arabic UI | 5 | Very clear. |
| Offline | 4 | Hospital Wi-Fi blocked; offline saved it. |

- **Quote:** «أقرا إنجليزي زين بس الكتابة ما أعرف لها. الاختبار حطني فوق مستواي وتعبت أول شهرين لين تعوّدت.»
- **Top problem:** the placement's "production" is measured with receptive items, so a strong reader with weak writing is overplaced, and there's no way down. **Top suggestion:** make at least 2 Part C items short **typed** replies (the "own sentence" matcher checks the key chunk), take production from those, and after 2 checks under 60% in a row offer "ارجع وحدة" (go back one unit). It's an offer, not a lock.

---

### GB-06 — Delivery driver, 3-minute gaps
- **Card:** 30, Manama, Bahrain, food-delivery driver. Reading A1+, listening A2, speaking A2- (with customers), writing A1. Goal: talk to customers and get a better job (hotel or driver). Studies in 3–5 min gaps between orders, sometimes at night. Mobile data limited. Motivation: medium, practical. Personality: impatient, distracted.
- **Onboarding:** Picks 20, custom 23:30. Doesn't set the reminder.
- **Placement:** Takes it between orders. **PLAN doesn't say placement is resumable** (resume-anywhere [ق-19] is for lessons). He gets cut off at question 14 of Part B and starts over. On the second try: comprehension A2-, speaking A1, start 0.1. Right unit.
- **Weeks 1–4:**

| # | Situation | Attempt 1 | Hint | Attempt 2 | Comparison teaches |
|---|---|---|---|---|---|
| 1 | (0.1) زبون أجنبي سألك من وين ووش شغلك. قل إنك من البحرين وتشتغل توصيل طلبات. | `I from Bahrain I work delivery` | `I'm from` · `I work as a delivery driver` | `I am from Bahrain. I work delivery driver.` | Model `I'm from Bahrain. I work as a delivery driver.` Teaches *am* and *as a*. |
| 2 | (0.5) اتصل على الزبون وقل إنك تحت البيت واطلب منه ينزل. | `I am down the house, you can come down?` | `I'm outside` · `Could you come down?` | `I am outside the house. Could you come down please?` | Model `Hi, I'm outside your building. Could you come down, please?` Used with a real customer that night. The best moment in his journey. |
| 3 | (0.3) الزبون سأل ليش الطلب تأخر. قل إن الزحمة كانت قوية. | `sorry the trafic is very much` | `there was a lot of traffic` — tip on *a lot of* | `sorry there is a lot of trafic` | Model `Sorry, there was a lot of traffic.` Gets *a lot of*. Keeps *is* for the past. |

- **Months 2–6+:** The lesson is built as one 20-min block; he does it in 4–6 pieces over a day. Resume-anywhere works, but the listening segment (predict → listen → questions) breaks when he's interrupted mid-audio. In Ramadan (month 2) night deliveries peak, and he stops for 3 weeks. In month 4 he opens the app: "حيّاك من جديد" + **~110 due reviews**, which is above the 60 cap, so the next days have no new items. Two days of forgotten cards → **quits (month 4, effectively inactive since month 2).**
- **Level:** month 6: A1+/A2- (quit). Month 12: n/a.
- **Ratings:**

| Item | Score | Reason |
|---|---|---|
| Onboarding | 3 | OK, but nothing for "I study in gaps". |
| Placement | 2 | Lost his place mid-test. |
| Lesson length | 1 | A 20-min block doesn't exist in his day. |
| Reply practice | 4 | Customer situations are gold. |
| Hints | 4 | Short and useful. |
| Listening cycle | 2 | Can't do it in 3-min gaps. |
| Pronunciation minute | 2 | In the car with noise; skipped. |
| SRS load | 1 | The backlog after the gap killed it. |
| Unit check / strengthen | 2 | One check at 50%, a strengthen day, then gone. |
| Weekly streak | 2 | Never reached 5 days. |
| Then vs now | 3 | Saw month 1, liked it. |
| Arabic UI | 4 | Fine. |
| Offline | 4 | Saved his data plan. |

- **Quote:** «المواقف حلوة ومفيدة لشغلي، استخدمتها مع زبون نفس الليلة. بس لما رجعت بعد رمضان لقيت مية مراجعة تنتظرني وسكّرته.»
- **Top problem:** the return after a gap is a review wall, and the lesson needs one block of time. **Top suggestion:** after a gap of 7+ days, make the "welcome back" day ≈ 20 reviews + 1 reply and spread the rest of the backlog over the next days. That stays inside "never shorten intervals", because it only delays reviews. Also offer a "2-minute card" entry point (5 reviews or 1 reply) that counts toward the day.

---

### GB-07 — False beginner, perfectionist
- **Card:** 45, Buraydah (Qassim), Saudi Arabia, government clerk. Last English class 25 years ago. Reading A1+, listening A1+, speaking A1, writing A1. Goal: speak at hotels and airports on family trips (Malaysia, London). Picks 20, custom 17:00. Motivation: personal, low confidence. Constraints: big family, Ramadan. Personality: **perfectionist, hates seeing mistakes**.
- **Onboarding:** Reads everything. The estimate "B1 خلال 5–6 أشهر · C1 خلال 2.5–3 سنوات" makes her hopeful. That estimate is wrong for her.
- **Placement:** Part A: the C1 words make her feel stupid ("ما أعرف ولا وحدة"). She honestly says no to almost everything. Part B: 5/20, near chance (if it's multiple choice, guessing alone gives ~25%, which could push a learner like her past 0.1; here it doesn't). Part C: she can't read the English anchors well. Result: comprehension A1+/A2-, speaking "below A2", start 0.1. Then the **same time estimate as everyone** (PLAN: placement output shows the estimate, but the table starts from A2+/B1 comprehension).
- **Weeks 1–4:**

| # | Situation | Attempt 1 | Hint | Attempt 2 | Comparison teaches |
|---|---|---|---|---|---|
| 1 | (0.1) موظفة الفندق سألتك من وين أنتِ ووش شغلك. قولي إنك من السعودية وتشتغلين في الحكومة. | `I Saudi. I work ministry.` | `I'm from Saudi Arabia` · `I work for the government` | `I am from Saudi Arabia. I work in ministry.` | Model `I'm from Saudi Arabia. I work for the government.` Teaches *am from*. The diff marks *in ministry* red; she reads it as "wrong". |
| 2 | (0.2) صديقتك في الرحلة سألت وش تسوين الصبح عادة. قولي إنك تصحين الساعة ست وتشربين قهوة. | `I wake up six and drink coffee` | `at six` · `have coffee` | `I wake up at six and I drink coffee.` | Model `I usually wake up at six and have coffee.` Teaches *at* + time. *drink coffee* must be listed as an alternative, or the diff marks a correct sentence as different. |
| 3 | (0.3) قولي لموظف الفندق إنك أمس رحتي السوق واشتريتي عباية. | *(blank, she tapped the hint first)* | `went to the market` · `bought an abaya` | `Yesterday I went to the market I bought abaya` | Model `I went to the market yesterday and bought an abaya.` The second attempt is **copied from the hint**, not retrieved. It still logs as a "good" reply, so it inflates her record. |

- **Months 2–6+:** Her replies take 3–4 min each because she rewrites everything. She often taps "show model now". The unit 0.1 check: 52% → strengthen. The 0.2 check: 55% → strengthen. "ما يقفل عليك شي" is true, but **every second week contains a strengthen day**, and she reads that as failing. In Ramadan she does light days only. After Eid she doesn't come back. **Quits month 3.**
- **Level:** month 6: A1+ (quit). Month 12: n/a.
- **Ratings:**

| Item | Score | Reason |
|---|---|---|
| Onboarding | 3 | Clear, but the estimate set false hopes. |
| Placement | 1 | 10 min of feeling stupid; English anchors she can't read. |
| Lesson length | 2 | Always 30+ min. |
| Reply practice | 2 | Blank page every time; too big a jump. |
| Hints | 3 | Helpful, but then she just copies. |
| Listening cycle | 2 | English questions and an English summary are too hard. |
| Pronunciation minute | 3 | OK. |
| SRS load | 2 | Many "نسيت"; they come back fast. |
| Unit check / strengthen | 1 | Felt like failing every week. |
| Weekly streak | 3 | OK until Ramadan. |
| Then vs now | 4 | Saw month 1; nice. |
| Arabic UI | 5 | Very good. |
| Offline | 4 | Fine. |

- **Quote:** «التطبيق محترم ويشرح بالعربي، بس أحسه لناس عندهم أساس. أنا كل مرة أشوف الأحمر وأقول خلاص ما أنفع.»
- **Top problem:** a blank-page reply with no step between "nothing" and "full sentence", and a red diff for a perfectionist. **Top suggestion:** a Bridge scaffold. After attempt 1 (or instead of a blank attempt), offer a **sentence frame** (`I'm from ___. I work ___.`) before the full hint. It's still production. The diff should first show the parts she got right (green), then at most 2 differences.

---

### GB-08 — University freshman (closest to target)
- **Card:** 19, Doha, Qatar, foundation-year student. Reading A2+, listening **B1** (Netflix with English subtitles), speaking A2, writing A2-. Goal: pass the foundation English year and study engineering. Picks **30** in normal weeks and drops to 20 at exam times. Motivation: strong, grades. Constraints: midterms (month 3), finals (month 5–6), summer travel. Personality: organised, a little competitive.
- **Onboarding:** Clear; likes the honest estimates.
- **Placement:** comprehension B1, speaking A2, **start 0.2**. It matches him, and the per-unit tagging of grammar items works as designed.
- **Weeks 1–4:**

| # | Situation | Attempt 1 | Hint | Attempt 2 | Comparison teaches |
|---|---|---|---|---|---|
| 1 | (0.2) زميلك سألك وش تسوي هالفترة. قل إنك تدرس للاختبارات هالأسبوع وما عندك وقت. | `This week I study for exams so I don't have time` | `I'm studying for` — tip: "هالفترة = -ing" | `This week I'm studying for my exams, so I don't have time.` | Model `I'm studying for my exams this week, so I don't have much time.` Teaches present continuous for "these days". |
| 2 | (0.3) قل للدكتور إنك ما سلّمت الواجب أمس لأنك كنت مريض. | `I didn't sent the homework yesterday because I was sick` | tip: "didn't + فعل بدون تصريف" | `I didn't send the assignment yesterday because I was sick.` | Model `I didn't submit the assignment yesterday because I was sick.` Teaches *didn't + base verb* and *submit an assignment*. |
| 3 | (0.6) صديقك سأل تفضّل الدوحة ولا لندن. قل تفضّل الدوحة لأن أهلك فيها والجو أحسن في الشتاء. | `I prefer Doha because my family is there and the weather is more better in winter` | none needed | — | Model `I prefer Doha because my family is there, and the weather is better in winter.` The diff catches *more better*. A 1-line tip would make it stick. |

- **Months 2–6+:** Weekly streak 3 of 4 weeks. Unit checks 70–85%. Midterms: light days. Finals: a 3-week pause; "welcome back" plus a 75-review backlog takes 4 days to clear (no new items); annoying but he understands. He finishes the Bridge in **month 3**, starts B1. Boredom in months 5–6; then vs now helps. Summer: travel, offline listening.
- **Level:** month 6: speaking B1-, writing A2+. Month 12: B1 both. PLAN at 30 min: B1 in 3–4 months, but he reaches it ~month 9–10 because of the exam pauses.
- **Ratings:**

| Item | Score | Reason |
|---|---|---|
| Onboarding | 4 | Honest, quick. |
| Placement | 4 | Accurate. |
| Lesson length | 4 | 30 fits; 20 at exams is great. |
| Reply practice | 5 | The best part. |
| Hints | 4 | Short, on point. |
| Listening cycle | 4 | A bit easy at the Bridge. |
| Pronunciation minute | 3 | Fine, nothing special. |
| SRS load | 4 | Fine, except after the finals pause. |
| Unit check / strengthen | 4 | Fair. |
| Weekly streak | 4 | 5 of 7 is fair. |
| Then vs now | 4 | Good. |
| Arabic UI | 4 | Good. |
| Offline | 4 | Good. |

- **Quote:** «تمرين الرد أحسن شي، يخليك تكتب بنفسك مو تختار. لو عندك أساس بسيط بيفيدك وايد.»
- **Top problem:** the post-pause backlog blocks new items for days. **Top suggestion:** the same spread-the-backlog return day as GB-06.

---

### GB-09 — Night-shift security guard (success case)
- **Card:** 36, Kuwait City, Kuwait, night security guard at a company compound (19:00–07:00, 4 nights on / 3 off). Reading A2, listening A2, speaking A2-, writing A1+. Lots of quiet time; weak Wi-Fi in the guard booth. Goal: a supervisor role and talking to the company's foreign staff. Picks **30** plus 20–30 min of external graded podcasts (downloaded on Wi-Fi). Motivation: high, intrinsic. Personality: patient, consistent.
- **Onboarding:** Picks custom 01:00 (mid-shift). Likes everything.
- **Placement:** comprehension A2, speaking A2-, start 0.1. Correct. (He mis-taps a few pseudowords.)
- **Weeks 1–4:**

| # | Situation | Attempt 1 | Hint | Attempt 2 | Comparison teaches |
|---|---|---|---|---|---|
| 1 | (0.1) موظف جديد سألك عن دوامك. قل إنك تشتغل بالليل من سبع لسبع. | `I work in night from 7 to 7` | `I work nights` · `from 7 p.m. to 7 a.m.` | `I work at night from seven to seven.` | Model `I work nights, from 7 p.m. to 7 a.m.` Teaches *at night* (not *in night*). |
| 2 | (0.5) زائر جاي بدون تصريح. اطلب منه يكتب اسمه ويوريك بطاقته. | `please write your name here and give me your card` | `Could you…` · `Can I see your ID?` | `Could you write your name here please and can I see your ID?` | Model `Could you write your name here, please? And can I see your ID card?` Teaches polite request forms. |
| 3 | (0.3) مديرك سأل وش صار البارحة بالليل. قل إن سيارة وقفت عند البوابة ساعة. | `Yesterday night one car stop at the gate one hour` | `Last night` · `a car stopped` · `for an hour` | `Last night a car stoped at the gate for one hour.` | Model `Last night a car stopped at the gate for about an hour.` Teaches *last night*, *a car*, *for* + time. The *stoped* spelling is shown in the diff. |

- **Months 2–6+:** Very steady, 5–6 days a week (his off-nights count too). He wants more than 8 new items a day ("عندي وقت!"), but the cap holds. He fills the time with external listening, which is the design working. Ramadan: same. Bridge done by **month 4**. The phase exam writing part fails at 70% → retakes after 3 days → passes. Boredom in months 5–7 is eased by B1 content (if M5 ships on time) and then vs now. Doesn't quit.
- **Level:** month 6: speaking A2+, writing A2. Month 12: speaking B1, writing B1-. PLAN at 25+30 says B1 in ~4 months, from a higher start; for him ~10–12 months.
- **Ratings:**

| Item | Score | Reason |
|---|---|---|
| Onboarding | 4 | Good; a 01:00 custom time works. |
| Placement | 3 | Right result, but the pseudowords confused him. |
| Lesson length | 4 | 30 fits his nights. |
| Reply practice | 4 | Work situations right for him. |
| Hints | 4 | Exact. |
| Listening cycle | 4 | Good at slow speed. |
| Pronunciation minute | 4 | Alone at night, no shyness. |
| SRS load | 4 | Fine. |
| Unit check / strengthen | 4 | Fair. |
| Weekly streak | 5 | Easy for him; motivating. |
| Then vs now | 5 | Strong. |
| Arabic UI | 5 | Clear. |
| Offline | 5 | The booth has no Wi-Fi; essential. |

- **Quote:** «في الدوام الليلي عندي وقت، والتطبيق يشتغل بدون نت. بعد أربع شهور صرت أكلم المدير الأجنبي بدون ما أرتبك.»
- **Top problem:** placement Part A felt like a trick. **Top suggestion:** one Arabic line before Part A: "بعض الكلمات مو حقيقية. قل نعم بس إذا متأكد".

---

### GB-10 — Shop owner, true A1 (lost on day 1)
- **Card:** 58, Dammam, Saudi Arabia, owns a phone-accessories shop with expat customers. English: numbers, prices, greetings ("how much", "yes my friend"). Reading A1 (slow, letter by letter), listening A1+, speaking A1, writing pre-A1/A1. His son installed the app. Goal: talk to customers without his Indian employee. Motivation: medium. Personality: proud, easily embarrassed.
- **Onboarding:** OK. Picks 20, after Isha (shop closes ~22:30, so it really happens at 23:00).
- **Placement:** Part A is **80 words, almost all unknown**. Part B is 20 sentences he can't read in time. If items are multiple choice, chance guessing gives ~5/20, which **could tag him past unit 0.1** if the cut-score is low. Part C: the English anchors are unreadable for him. Result: start 0.1, with the same B1-in-months estimate. He's embarrassed after 10 minutes.
- **Weeks 1–2:**

| # | Situation | Attempt 1 | Hint | Attempt 2 | Comparison teaches |
|---|---|---|---|---|---|
| 1 | (0.1) زبون سألك وش اسمك ووش تبيع. قل اسمك وإنك تبيع جوالات وإكسسوارات. | `my nem abu saleh. mobil` | `My name is` · `I sell phones` | `my name is abu saleh I sell mobil` | Model `My name is Saleh. I sell phones and accessories.` Teaches *My name is* and *I sell*. He copied from the hint. |
| 2 | (0.1) اسأل الزبون من وين هو. | `you from?` | `Where are you from?` — tip on question order | `were are you from` | Model `Where are you from?` *were/where* is caught only if the key-chunk variants don't accept it. Risky either way. |
| 3 | (0.1) قل للزبون السعر خمسين ريال. | `fifty riyal` | `It's fifty riyals.` | `it fifty riyals` | Model `It's fifty riyals.` His attempt 1 works in a real shop. The app treats it as incomplete. |

- **Day-by-day:** the SRS cards are Arabic→English, **typed**. He can't spell any new chunk and presses "نسيت" on 80% of cards, so they come straight back. The story (100–150 words) is beyond him even at slow speed. Every lesson takes 35+ min. **Quits in week 2.**
- **Level:** unchanged.
- **Ratings:** (the unit check and then vs now were never reached)

| Item | Score | Reason |
|---|---|---|
| Onboarding | 3 | Fine. |
| Placement | 1 | Humiliating; nothing at his level. |
| Lesson length | 1 | 35+ min. |
| Reply practice | 1 | Every reply from a blank page. |
| Hints | 2 | He copies them. |
| Listening cycle | 2 | Too long and too fast for him. |
| Pronunciation minute | 3 | The only part he enjoyed. |
| SRS load | 1 | Typing words he never learned to spell. |
| Unit check / strengthen | — | Not reached. |
| Weekly streak | 2 | One week. |
| Then vs now | — | Not reached. |
| Arabic UI | 5 | Clear. |
| Offline | 4 | Fine. |

- **Quote:** «ولدي نزّله لي، بس هذا لناس يعرفون إنجليزي. أنا أبي شي يعلمني من الصفر، الكلمة والنطق، مو أكتب جمل من أول يوم.»
- **Top problem:** no floor. The app assumes A2 and never says so. **Top suggestion:** if placement finds the learner below the Bridge, say so honestly in Arabic ("التطبيق يبدأ من مستوى A2، وأنت قريب منه"), and either run a short Starter path (see issue 1) or point to a beginner resource in `docs/SOURCES.md`.

---

## Group summary table

| id | level (R/L/S/W at start) | minutes | quit? (month) | production level at 6 / 12 months | avg rating | top problem |
|---|---|---|---|---|---|---|
| GB-01 mother | A2 / A2 / A1+ / A1 | 20 (really 13–18, light 4/7 days) | yes, m9 | A2- / quit at ~A2 | 3.4 | no ≤15-min format; light day adds nothing new |
| GB-02 teen | A2 / A2+ / A2 / A1+ | 20 | yes, m2 | quit (A2- writing) / — | 2.8 | adult work situations, no pull |
| GB-03 labourer (by ear) | A1 / A2 / A2 / A1- | 20 (dictation) | no | S A2, W A2- / S A2+, W A2 | 3.4 | placement and questions are reading-only |
| GB-04 never typed | A2 / A2 / A2- / A1 | 20 (really 28–45) | no | A2 / A2+ (S) | 3.8 | no keyboard setup; estimates ignore typing speed |
| GB-05 reads, can't write | A2+ / A2 / A1+ / A1+ | 25 | yes, m8 | A2- / quit at A2- | 3.2 | overplaced (start 0.4); no way down |
| GB-06 delivery driver | A1+ / A2 / A2- / A1 | 20 in 3-min gaps | yes, m2 (gave up m4) | A1+ / — | 2.6 | review wall after a gap; needs one block |
| GB-07 false beginner | A1+ / A1+ / A1 / A1 | 20 (really 30+) | yes, m3 | A1+ / — | 2.7 | blank-page reply, red diff, repeated strengthen days |
| GB-08 freshman | A2+ / B1 / A2 / A2- | 30 (20 at exams) | no | B1- / B1 | 4.0 | backlog after exam pause |
| GB-09 night guard | A2 / A2 / A2- / A1+ | 30 + 20–30 ext. | no | A2+ / B1- (W), B1 (S) | 4.2 | pseudoword confusion (minor) |
| GB-10 shop owner | A1 / A1+ / A1 / pre-A1 | 20 (really 35+) | yes, week 2 | unchanged | 2.3 | no floor below the Bridge |

**Group:** average rating **3.2**. **6 of 10 quit within 12 months, 4 of them by month 3.** The survivors are the three A2 learners with fixed daily time (GB-04, -08, -09) plus the highly motivated ear-learner (GB-03). Every survivor is slower than the PLAN §3 table, because that table assumes an A2+/B1 comprehension start. For this group, B1 takes ~9–12+ months, not 4–6.

**Verdict on the question:** the Bridge **holds A2 learners** who have a steady 20–30-min slot; its reply drill, Arabic tips and resume-anywhere work well for them. It **loses A1 learners** (GB-06, -07, -10) and learners with **uneven skills** (GB-03 underplaced in speaking, GB-05 overplaced in writing). It also **strains learners with fragmented time** (GB-01, -06).

---

## Top 5 issues (ranked by how many learners hit them)

### 1. Placement can't see weak or uneven learners: no floor, receptive-only "production", wrong time estimates — **9/10** (all except GB-08)
- No result below "start 0.1", so A1s get the same "B1 in 4–6 months" estimate (GB-01, -06, -07, -10). The onboarding shows the PLAN §3 table to everyone **before** placement, which sets false hopes (GB-07).
- Part C's "objective" items (word order, tense choice) are receptive, so a strong reader is overplaced (GB-05 → 0.4), and an ear-learner is called "speaking A1" (GB-03), because nothing is heard or typed.
- Part A's pseudowords confuse low and impatient learners (GB-01, -02, -09). 60 words from A2–C1 is a 10-minute failure for an A1 (GB-07, -10). If Part B is multiple choice, chance guessing (~25%) can skip units 0.1–0.2 for a near-beginner. Part B's format (typed or choice) isn't defined in PLAN (GB-04 got stuck on the keyboard). Placement isn't stated as resumable (GB-06).
- **Fix (fits §4.1, [ق-6]):**
  - (a) Make Part A adaptive with a floor: start at A1/A2 words and stop a band early after ≥50% "no"; give one Arabic line about fake words.
  - (b) Make 2 of the 4 Part C items **short typed replies**, scored by the existing chunk matcher, and take "production" from these, not from word-order taps. Add one **listen-and-pick** item (`speechSynthesis`), and read every item aloud on demand.
  - (c) Add a guessing floor: below a cut-score on A+B, output "تحت مستوى الجسر", start at 0.1 with a **slower estimate**, and recommend 25 min.
  - (d) Show the time estimate **only after placement**, from the placed level.
  - (e) Make placement resumable like lessons [ق-19].
  - (f) After 2 unit checks under 60% in a row, *offer* "ارجع وحدة" or an early retest. It's an offer, not a lock.

### 2. Blank-page replies: the jump from nothing to a full sentence is too big for A1 writers — **7/10** (GB-01, -03, -05, -06, -07, -10, partly -02)
- The hint lists missing chunks, so weak learners **copy** the hint in attempt 2 (GB-07, -10). That's not retrieval, and it inflates their reply record and the "then vs now" evidence. The diff against the model shows many red differences (GB-07). Correct alternatives (*drink coffee*, *in the hospital*, *fifty riyals*) get marked "different" if `alternatives_en` is thin.
- **Fix (fits §5.4, [ق-2]; still production, not choice):**
  - (a) Add an optional Bridge-only `frame_en` to `Reply` (e.g. `I'm from ___. I work ___.`), offered **before** the chunk hint as a first step, so the ladder is blank → frame → chunk hint → model.
  - (b) Log `hintShown` plus a "copied" flag (attempt 2 contains all hint chunks verbatim right after the hint), and count those replies as *Hard* for SRS, not *Good*.
  - (c) The diff shows what's right first (green), then at most 2 differences, each with its Arabic tip. Use the L1 error checks from `arabic-l1-errors.md`: missing *is/are*, missing *a*, `did` + past form.
  - (d) Bridge replies need ≥3 alternatives, including "short but correct" spoken-style answers.

### 3. The time budget doesn't match the learner: typing speed, fragmented time, no 15 min, light day adds nothing new — **6/10** (GB-01, -03, -04, -06, -07, -10)
- Lessons planned at 20 min take 28–45 min for slow typists and slow readers. The mother can't do 20, the driver has 3-minute gaps, and a light day (review + 2 replies) never adds new chunks, so learners who live on light days stall (GB-01).
- **Fix (fits §5.1, [ق-7], [ق-8]):**
  - (a) Add a **15-min** option with its honest estimate. The budget is proportional, so the code already supports it.
  - (b) After week 1, recalibrate: measure the median seconds per card and per reply, and shrink the item counts so the real duration matches the chosen minutes. Tell the learner the real figure.
  - (c) On a light day with no review backlog, add 1–2 new chunks (still within the ≤5 cap).
  - (d) Show every lesson step as its own resumable "mini-step" on the home screen, so 3-minute gaps add up (GB-06).

### 4. English-heavy listening and checks lock out low readers — **6/10** (GB-01, -03, -05 partly, -06, -07, -10)
- The story questions are `q_en`, the re-listen step asks for a two-sentence English summary, the placement anchors are English, and unit checks are written only. The ear-learner (GB-03) understands the audio but fails the written questions.
- **Fix (fits §5.3, [ق-11]; content data only):**
  - (a) At the Bridge, write comprehension questions in Arabic (`q_ar`, with `q_en` optional), or add a 🔊 button that reads `q_en` aloud.
  - (b) The Bridge summary becomes "order these 3 English sentences" or "complete the frame `First ___. Then ___.`", which is still production but smaller. The full two-sentence summary comes from B1.
  - (c) Bridge default speed is the "slow" rate.
  - (d) The unit check includes one listening item (hear → type the chunk), so it isn't all reading.

### 5. Returning after a gap hits a review wall (no new items for days) — **5/10** (GB-01, -02, -05, -06, -08)
- Ramadan, exams and summer travel produce 2–5-week gaps. On return, due reviews exceed the 60 cap, new items pause, and the learner faces days of forgotten cards. GB-06 and GB-02 quit right there. "Welcome back" is kind in words but not in workload.
- **Fix (fits [ق-1], [ق-4]; never shortens intervals):**
  - (a) After a gap of 7+ days, the return day is ≈20 reviews (most overdue and weakest first) + 1 reply. The remaining overdue cards are **spread over the next 5–7 days** by pushing their due dates later. That lengthens intervals, which is allowed.
  - (b) After 3 days back, allow 1–2 new chunks again even if the backlog isn't cleared, so the learner feels movement.
  - (c) For known gaps, add a "سفر / رمضان" mode in Settings: light days only, no new items, and a gentler backlog.

### Also seen (fewer learners)
- **Repeated strengthen days feel like failing** (GB-05, -07): wording should be "يوم تثبيت" with what improved, not "<60%".
- **No keyboard setup guide**, and iOS autocorrect/dictation hide spelling errors the same way they hide p/b (GB-03, -04). Add a keyboard step to the Speech check screen. Don't treat autocorrected text as evidence of spelling.
- **Situations are adult/work-only** (GB-02, -01): add home/school/family alternatives within the same Bridge patterns.
- **Own sentence gets no correctness feedback**: the matcher only checks that the chunk is used (§5.2), so A1 errors fossilise (GB-01, -03, -07). Run the same L1 error checks as replies (missing *be*, missing *a*).
- **Phase-0 exam writing length is undefined** (PLAN gives B1 60 / B2 150 / C1 200+). Define a Bridge value (~30–40 words) before M3.

## Caveat
These are model simulations. They point to design risks for learners below the target; they don't prove outcomes. The project's real user is A2+/B1, so issues 1 (overplacement and uneven skills), 3 (time realism) and 5 (return after a gap) apply to him directly. Issues 2 and 4 matter mainly if the app is ever shared with weaker learners or if his writing is weaker than his placement shows.
