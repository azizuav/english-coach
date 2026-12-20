# Group A — 10 simulated learners who used the M1 app (2026-12-20)

> **These are model simulations, not real people.** Use them to find weak spots, not as proof that the method works.
> Method: every learner used the **built M1 app** at http://localhost:8080 (`scripts/serve.mjs`) at the iPhone size (375×812). Site data (IndexedDB, localStorage, caches, service worker) was cleared before each run. Each learner went through onboarding with their own minutes and study time, then Home, Settings (backup export → clear → import), and the Speech check. Two runs used light mode, the rest dark mode. One run used a 150% page zoom to stand in for large text. Placement (M3), the daily lesson, SRS, listening, reply practice, checks and motivation (M2–M4) do not exist yet. They are simulated **from PLAN.md §3–§8 as written**.
> The calendar matters: a learner who starts on 20 Dec 2026 reaches **Ramadan 1448 (≈ 8 Feb – 9 Mar 2027) in month 2–3**, then Eid, and then summer travel in months 7–8.

---

## 0. What the learners saw in the M1 app (observed, shared by all 10)

| # | Where | What happened | Who it hit | Severity |
|---|---|---|---|---|
| A1 | Onboarding step 1 (minutes) | The same B1/B2/C1 estimate is shown to everyone **before** placement. For an A1 learner it promises "B1 in ~4 months". For a B2 learner the B1 line means nothing. The 20-min card assumes "+20 min outside listening", but the 25 and 30 cards assume "+30 min". Only the 20-min card shows an "app only" figure, so the options aren't compared on the same basis. Nothing on the screen says this adds up to **45–60 min a day**. | all 10 | Medium (it sets expectations, and broken expectations cause drop-out) |
| A2 | Onboarding step 2 (cue) | The options are Fajr / Dhuhr / Isha / custom only. There's no Asr or Maghrib, no "after work", no "my shifts change". Shift workers had to pick a fake fixed time. The custom picker shows «٠٩:٠٠ م» but Home and the reminder text show «21:00». | 3 | Low |
| A3 | Onboarding step 3 (reminder) | The only button is «ضبطت التذكير», with no "later". The older learner tapped it without setting anything. The prayer-time note (adjust every month or two) is honest and good. | 2 | Low |
| A4 | Onboarding end + Speech check | The text reads «هذي التجربة تحدد كيف نبني حصة الاستماع» and «انسخه وأرسله لنا». To a learner this is developer wording. The summary box is a raw English technical dump (user agent, voice list). The dictation field placeholder is English only. | 5 | Low–Medium |
| A5 | Home | After onboarding nothing works: both lesson buttons say «قريباً». That's expected in M1, but every learner asked «طيب وش أسوي الحين؟». | all | Expected in M1 |
| A6 | Toasts | A toast («انحفظت النتيجة», «نزل الملف», «انحسب اليوم يوم دراسة») **stays across navigation** and sits on top of the bottom buttons, the light-day button and the «للمطوّر» card for about 2–3 s. | 4 | Low |
| A7 | Settings → «للمطوّر» | The developer section is visible to learners. «سجّل اليوم كيوم دراسة» marks today as a study day without studying (tested: tapping twice counts once, and faked dates Sun–Thu brought `weekStreak` to 1). GA-08 found it and used it. | 1–2 | Medium for M2+ (breaks "streak only from real work") |
| A8 | Backup round-trip | Export → clear everything → import (from onboarding «عندي نسخة احتياطية») restored `profile` and `meta` exactly (schemaVersion 1). **But** the exported file has `lastBackupAt: null` (it's stamped after export). After a restore, Settings shows «آخر نسخة: أبداً» and the weekly backup nag can come back straight away. On a fresh install the confirm text says «يستبدل كل تقدّمك الحالي», which scares someone with no progress yet. «آخر نسخة: أبداً» is awkward (better: «ما أخذت نسخة للحين»). | 3 | Low |
| A9 | Large text (GA-05) | All font sizes are fixed px (day names 12px, badges and hints 13px, secondary text 15px), so iOS Dynamic Type has no effect. In a Home-Screen PWA there's no Safari «aA» zoom. At 150% zoom the **week row overflows its card** (Saturday is cut off), the **fixed bottom buttons cover the week caption**, and «موصى به» wraps onto 2 lines. | 2 | Medium |
| A10 | Gap → welcome back | After a faked 3-week gap Home shows «حيّاك من جديد! ما ضاع شي» (good). But the «سلسلة الأسابيع: 1» line just disappears and the best streak isn't shown, so "nothing lost" feels untrue. Three banners stack up (welcome / backup nag / speech check) and push the week and goal below the fold. | 4 | Low |
| A11 | Dark mode | Readable. The disabled «التالي» (muted blue) looks close to the enabled one, so GA-04 tapped it twice. | 1 | Low |
| ✓ | Working well | RTL correct, English LTR, no console errors. Rows and buttons ≥ 44px (radios are 20px but sit inside full-width labels). Reloading mid-onboarding resumes at the same step. The weekly streak counts 5 days correctly. The backup nag appears after 7+ days. The service worker caches all 16 app files. «اطلب الحماية» answers honestly when refused. | | |

**Not tested here:**
- Real iPhone voices, the silent switch, dictation in airplane mode, «حفظ في الملفات».
- **Safari vs Home-Screen storage:** on iOS an installed web app usually doesn't share storage with Safari. A learner who onboards in Safari and then installs (which the reminder screen tells them to do *after* onboarding) may land on a blank onboarding. Check on the device.
- Offline reload with the server stopped: stopping the server process was blocked in this session. The cache contents were checked instead.

---

## 1. Persona cards and journeys

Rating keys (1–5): **Onb** onboarding · **Plc** placement · **Len** lesson length · **Rep** reply practice · **Hint** hints · **Lis** listening cycle · **Pron** pronunciation minute · **SRS** review load · **Unit** unit check / strengthen day · **Strk** weekly streak · **TvN** then-vs-now · **UI** Arabic UI · **Off** offline.

### GA-01 — Abu Fahad · A1–A2 · older, low-tech
- **Card:** 58, retired military, Riyadh (KSA). Reading A2, listening A1+, speaking A1, writing A1. Goal: talk to his grandchildren's foreign teachers and get by when travelling for treatment. Uses Safari only, large text set on the iPhone. Motivation: family pride. Constraints: hospital appointments, afternoon naps. Personality: proud, gives up quietly when lost.
- **Onboarding (in the app):** **20 min**, **بعد الفجر**. He read «B1 خلال 5–6 أشهر» as a promise and didn't see that it assumes +20 min of outside listening. Tapped «ضبطت التذكير» without opening Reminders. Didn't understand «Enhanced / Premium». Skipped dictation (English placeholder). Backup: tapped «احفظ نسخة» when nagged and didn't know where the file went.
- **Placement (§4.1, simulated):** said "yes" to many pseudowords, so the guess correction pulled vocab to A1. Grammar 5/20. Self-rated "B1" (didn't understand the anchors). Result: comprehension A2 · speaking A1 · start 0.1. Fair, **but the course floor is the A2+ bridge.**
- **Weeks 1–4:** a "20-min" lesson takes 35–40 min (slow typing, replays).
  1. «جارك الأجنبي الجديد سلّم عليك. عرّف بنفسك وقل إنك متقاعد وساكن هنا من زمان.»
     - 1st: *hello my name abu fahad. I am retire. I live here from long time.*
     - Hint: `I'm retired`, `for a long time`. Tip: «لازم is: My name is…».
     - 2nd: *Hello, my name is Fahad. I am retired. I live here for long time.*
     - Model: *Hi, I'm Fahad. I'm retired. I've lived here for twenty years.* The present perfect is above unit 0.1, so he felt wrong for something not yet taught.
  2. «حفيدك يسألك وش تسوي الصبح. قل إنك تصلي الفجر وتمشي في الحديقة.»
     - 1st: *I pray fajr and walking in garden.*
     - Hint: `go for a walk`, `in the park`.
     - 2nd: *I pray fajr and I go walk in the park.*
     - The matcher rightly flags `go for a walk`. He learns the chunk.
  3. «قل لولدك إنك رحت المستشفى أمس عشان موعد.»
     - 1st: *Yesterday I go to hospital for appointment.*
     - Hint: `went`, `had an appointment`.
     - 2nd: *Yesterday I went to hospital for appointment.*
     - The article difference was too small in the diff for him to see.
- **Months 2–6:** In Ramadan Fajr falls right after suhoor and he sleeps through it. Two weeks of light days, then nothing. In week 7, 40+ due cards plus «المراجعة أول اليوم» felt like failing. **Quit in week 7.**
- **Level at 6/12 months:** speaking A1+ / A1+. The PLAN §3 estimate starts at A2, so it doesn't apply to him.
- **Ratings:** Onb 3 · Plc 2 · Len 2 · Rep 2 · Hint 3 · Lis 3 · Pron 4 · SRS 2 · Unit 3 · Strk 4 · TvN 3 · UI 4 · Off 4.
- **Quote:** «التطبيق محترم وما يلومك، بس من أول درس حسّيته فوق مستواي. الكتابة بالإنجليزي على الجوال تعبتني.»
- **Top problem:** no real entry below the bridge, and typing is the bottleneck. **Suggestion:** word-tile replies in 0.1–0.2 for the first weeks, and models capped at the unit's level.

### GA-02 — Maryam · A1–A2 · rotating shifts
- **Card:** 23, mall cashier, Kuwait City. Reading A2, listening A2, speaking A1+, writing A1. Goal: serve foreign customers and get promoted. Heavy TikTok/Snap user, weak mall Wi-Fi. Constraints: shifts rotate weekly. Personality: cheerful, needs quick wins.
- **Onboarding:** **20 min**, custom **22:30** (no "shifts change" option). Done in about 1 minute. Didn't understand «أرسله لنا».
- **Placement:** vocab A2, grammar 8/20 → speaking A1+, start 0.1. Fair. Felt long and test-like.
- **Weeks 1–4:** ~30 min a day. The situations match her job.
  1. «زبونة أجنبية تسأل عن قسم الأحذية. قولي إنه في الدور الثاني جنب المصعد.»
     - 1st: *shoes is in second flor near the elevator*
     - Hint: `on the second floor`, `next to`.
     - 2nd: *The shoes is on second floor next to elevator.*
     - Model: *Shoes are on the second floor, next to the elevator.*
  2. «زميلتك تسأل ليش تأخرتي. قولي إن الباص تأخر.»
     - 1st: *Sorry I late because the bus is late.*
     - Hint: `I'm late`, `was late`.
     - 2nd: *Sorry I am late, the bus was late.* Almost the model. A big boost.
  3. «اسألي المدير إذا تقدرين تاخذين إجازة يوم الخميس.»
     - 1st: *Can I take holiday in Thursday?*
     - Hint: `a day off`, `on Thursday`.
     - 2nd: *Can I take a day off on Thursday?* ✓
- **Months 2–6:** In evening-shift weeks she reaches only 4/7 of a Sun–Sat week, so the streak resets every other week. Ramadan mall hours → **paused in month 3**. Returned in month 5 to a welcome back (liked) and 180 due reviews, with no new items for 9 days. Unit check 52% → strengthen day felt like going backwards. **Quit for good in month 7.**
- **Level 6/12:** speaking A2- / A2.
- **Ratings:** Onb 4 · Plc 2 · Len 2 · Rep 3 · Hint 3 · Lis 3 · Pron 4 · SRS 2 · Unit 3 · Strk 2 · TvN 4 · UI 4 · Off 5.
- **Quote:** «المواقف كأنها من شغلي بالضبط، وهذا اللي عجبني. بس إذا غبت أسبوعين ترجع تلقى جبل مراجعة.»
- **Top problem:** review backlog after a gap, and the calendar week vs shifts. **Suggestion:** a comeback plan that spreads overdue reviews over 7–10 days, and a rolling 7-day window.

### GA-03 — Khalid · A2+/B1 · the target learner
- **Card:** 31, government HR officer, Abu Dhabi. Reading B1, listening B1, speaking A2, writing A2. Goal: speak in meetings with consultants. Installed the PWA. Stable routine, two kids. Disciplined, shy about speaking.
- **Onboarding:** **25**, **بعد العشاء**. Set the Reminder properly. Did the full speech check. Exported a backup to iCloud in week 1.
- **Placement:** vocab B1, grammar 13/20, Part C ordering and tense choice correct → objective "speaking B1", start **0.5**. **Wrong:** he recognises correct English but doesn't produce it, and Part C has no free production. He'd have been better off at 0.3.
- **Weeks 1–4:** 28–32 min (over budget, mostly in replies).
  1. «زميلك البريطاني سألك وش سويت في الويكند. قل إنك رحت البر مع عيالك والجو كان حلو.»
     - 1st: *I go to the desert with my kids and the weather is very nice, we make barbecue.*
     - Hint: `went camping`, `had a barbecue`. Tip: «make a barbecue ✘».
     - 2nd: *I went to the desert with my kids. The weather was very nice and we had a barbecue.*
  2. «مديرك يسأل عن خطتك للأسبوع الجاي. قل إنك بتخلص التقرير الأحد وبتسافر دبي الأربعاء.»
     - 1st: *I will finish the report in Sunday and I going to Dubai in Wednesday.*
     - Hint: `on Sunday`, `I'm going to`.
     - 2nd: *I'm going to finish the report on Sunday, and I'm flying to Dubai on Wednesday.* ✓ `I'm flying` must be listed as an alternative, or it's flagged falsely.
  3. «في الفندق، المكيف خربان. اتصل بالاستقبال واطلب أحد يصلحه.»
     - 1st: *Hello, the AC in my room not working, can you send someone for fix it?*
     - Hint: `isn't working`, `send someone to fix it`.
     - 2nd: *Hello, the AC in my room isn't working. Could you send someone to fix it?*
     - The model says *air conditioning*. "AC" must be an authored variant, or the diff falsely marks it missing.
- **Months 2–6:** In Ramadan he did light days after Taraweeh, and the streak held. Unit checks 65–80%, with one useful strengthen day. Months 4–6 were boring because every day has the same 5-step shape. "Then vs now" in month 4 kept him going. Outside listening averaged 12 min/day, not 30, so the recalculation moved B1 from ~4 to 6–7 months. Honest, but it stung.
- **Level 6/12:** speaking B1- / B1+ (2–3 months behind PLAN's 25+30 row).
- **Ratings:** Onb 4 · Plc 3 · Len 3 · Rep 5 · Hint 4 · Lis 4 · Pron 3 · SRS 3 · Unit 4 · Strk 4 · TvN 5 · UI 4 · Off 5.
- **Quote:** «تمرين الرد هو الأفضل: تكتب، يلمّح لك، تعيد، وتشوف الفرق. بس اختبار المستوى حطني أعلى من كلامي الحقيقي.»
- **Top problem:** placement overrates speaking for strong recognisers. **Suggestion:** a first-week "check your start" that offers to step back one unit.

### GA-04 — Noura · A2+/B1 · night-shift nurse · dark mode
- **Card:** 27, nurse, Dammam. Reading B1, listening B1, speaking A2, writing A2+. Goal: talk to expat doctors and patients, and pass a job interview. Dark mode always. Works 12-hour nights (4 on / 3 off). Practical and tired.
- **Onboarding:** **20**, custom **07:30**. In dark mode the disabled «التالي» looked active. Otherwise readable.
- **Placement:** speaking A2+, start **0.3**. Right.
- **Weeks 1–4:**
  1. «مريضة أجنبية تسأل متى يجي الدكتور. قولي إنه بيجي بعد نص ساعة تقريباً.»
     - 1st: *The doctor will coming after half hour.*
     - Hint: `in about half an hour`. Tip: «will + الفعل بدون ing».
     - 2nd: *The doctor will come in about half hour.*
  2. «زميلتك تسألك وش سويتي أمس بعد الشفت. قولي إنك نمتي طول اليوم لأنك كنتي تعبانة.»
     - 1st: *I slept all the day because I was very tired.*
     - Hint: `all day`.
     - 2nd: *I slept all day because I was really tired.* ✓
  3. «اسألي المريض من متى عنده الألم.»
     - 1st: *Since when you have the pain?*
     - Hint: `How long have you had…?`
     - 2nd: *How long you have had the pain?*
     - The model diff shows the word order. Its red/green must be readable in dark mode.
- **Months 2–6:** 4-on weeks give her only 3 days, so the Sun–Sat streak fails about every other week. Ramadan: paused 3 weeks, and the welcome back was good. Unit checks often land on a post-night day (~58%) → strengthen days, which she accepts because nothing locks.
- **Level 6/12:** A2+ / B1.
- **Ratings:** Onb 4 · Plc 4 · Len 3 · Rep 4 · Hint 4 · Lis 3 · Pron 3 · SRS 3 · Unit 3 · Strk 2 · TvN 4 · UI 4 · Off 5.
- **Quote:** «الوضع الداكن مريح بعد الشفت والتطبيق ما يزعجك. بس السلسلة الأسبوعية ما تناسب دوام الممرضات.»
- **Top problem:** calendar-week streak vs shift rhythm. **Suggestion:** a rolling "5 of the last 7 days", or a learner-chosen week start.

### GA-05 — Salem · A2+ · weak eyesight
- **Card:** 46, logistics dispatcher, Sohar (Oman). Reading A2+, listening B1, speaking A2-, writing A2-. Goal: phone talks with drivers and clients. Reading glasses, iPhone text size at maximum. Four kids. Patient but test-anxious.
- **Onboarding:** **20**, **بعد الفجر**. **The app ignored his iPhone text size.** At 150% the week row ran off the card and the bottom buttons covered the caption. 12–13px labels are unreadable without glasses. Dictation works, and he prefers it to typing.
- **Placement:** speaking A2, start **0.2**. About right.
- **Weeks 1–4:** ~27 min, mostly dictated.
  1. «سائق يسألك وين يوصل الشحنة. قل له يروح المستودع رقم 3 قبل الساعة 4.»
     - 1st: *Go to warehouse number 3 before 4 o clock.* Already acceptable.
     - Model: *Please take it to warehouse 3 before four o'clock.* Seeing alternatives told him he wasn't "wrong".
  2. «قل لمديرك إن الشاحنة تأخرت بسبب الزحمة.»
     - 1st: *The truck is late because traffic.*
     - Hint: `because of the traffic`.
     - 2nd: *The truck was late because of traffic.*
  3. «اطلب من زميلك يرسل لك الفاتورة بالإيميل.»
     - 1st (dictated): *Good you send me the invoice in email?* (dictation heard "Could" as "Good")
     - Hint: `Could you`, `by email`.
     - 2nd: *Could you send me the invoice by email?* ✓
     - Needed tip: «إذا الكيبورد غيّر كلمتك عدّلها».
- **Months 2–6:** Moved his cue to after Taraweeh in Ramadan, but the iOS reminder still fired at Fajr. Light days kept 3 of 4 weeks. Unit checks 60–75%. Steady.
- **Level 6/12:** A2+ / B1-.
- **Ratings:** Onb 3 · Plc 3 · Len 3 · Rep 4 · Hint 4 · Lis 3 · Pron 4 · SRS 3 · Unit 4 · Strk 4 · TvN 4 · UI 3 · Off 4.
- **Quote:** «فكرته زينة وما فيه ضغط، بس الخط صغير وما يكبر مع إعدادات الآيفون.»
- **Top problem:** text doesn't follow iPhone text size. **Suggestion:** rem / `-apple-system-body` sizes, an in-app font size setting, and a week row that wraps.

### GA-06 — Reem · B1–B2 · perfectionist
- **Card:** 29, marketing, Doha. Reading B2, listening B1+, speaking B1, writing B1+. Goal: client emails and presentations. Light mode. Perfectionist.
- **Onboarding:** **30**, **بعد الظهر**. Asked why 30 min gains so little over 25: both assume 30 min of listening, so the comparison is unclear. Chose en-GB.
- **Placement:** speaking B1, start **B1 Phase 1** (work and meetings). Grammar items map to units, so the start is a coarse jump. OK for her.
- **Weeks 1–4:** ~35 min, because she always uses both attempts.
  1. «مديرك طلب تأجيل الاجتماع. اكتبي إيميل قصير للعميل تعتذرين وتقترحين يوم الثلاثاء.»
     - 1st: *Dear Mr. John, I am sorry but we need to postpone the meeting. Is Tuesday suitable for you?*
     - Hint: `I'm afraid`, `Would Tuesday work for you?`
     - 2nd: *Dear John, I'm afraid we need to postpone our meeting. Would Tuesday work for you?*
     - Her first reply was acceptable. The hint made it feel wrong.
  2. «زميلك يسأل عن رأيك في الحملة الجديدة. قولي إنها حلوة بس غالية شوي.»
     - 1st: *In my opinion the campaign is very good but it's little bit expensive.*
     - Hint: `a bit`, `although`.
     - 2nd: *I think the campaign is great, although it's a bit expensive.* ✓
  3. «العميل يسأل هل خلصتوا التصميم. قولي لا، بس بتخلصونه بكرة.»
     - 1st: *No, we didn't finish it yet, but we will finish tomorrow.*
     - Hint: `haven't finished … yet`.
     - 2nd: *No, we haven't finished it yet, but we'll finish it tomorrow.* ✓
- **Months 2–6:** By week 5, reviews pass 60 and new items pause often, which annoys her. Unit checks 80–90%. Wants longer writing than 1–2 sentences.
- **Level 6/12:** B1+ / B2-.
- **Ratings:** Onb 4 · Plc 3 · Len 3 · Rep 4 · Hint 3 · Lis 4 · Pron 3 · SRS 2 · Unit 4 · Strk 4 · TvN 4 · UI 4 · Off 5.
- **Quote:** «التطبيق جاد ويعلّمك عبارات حقيقية للشغل. بس لازم يقول لك بوضوح لما يكون ردك الأول صح.»
- **Top problem:** correct first replies are still pushed into hint and retry. **Suggestion:** if the first attempt has all keyChunks (variants included), go straight to «ممتاز» + alternatives.

### GA-07 — Abdullah · B1–B2 · frequent traveller
- **Card:** 35, maintenance engineer, Bahrain. Reading B2, listening B2, speaking B1, writing B1+. Goal: lead site meetings. 2-week site trips abroad every ~6 weeks, roaming off. Pragmatic.
- **Onboarding:** **25**, custom **05:45**. Liked the iPhone Reminders approach. Dictation worked in airplane mode.
- **Placement:** start B1 Phase 1 (airport). Right.
- **Weeks 1–4:**
  1. «في المطار، شنطتك ما وصلت. كلّم موظف الأمتعة.»
     - 1st: *My bag didn't arrive. I was on flight from Bahrain, what I should do?*
     - Hint: `my luggage is missing`, `What should I do?`
     - 2nd: *My luggage is missing. I was on the flight from Bahrain. What should I do?* ✓
  2. «في الاجتماع، اقترح إنكم تأجلون القرار لين تجي الأرقام.»
     - 1st: *I suggest to wait the decision until the numbers come.*
     - Hint: `I suggest we…`, `postpone the decision`.
     - 2nd: *I suggest we postpone the decision until we get the numbers.* ✓
  3. «قل لزميلك إذا ما وصلت القطعة الأحد، بنوقف الخط.»
     - 1st: *If the part will not arrive on Sunday, we stop the line.*
     - Hint: «بعد if المضارع».
     - 2nd: *If the part doesn't arrive on Sunday, we'll stop the line.* ✓
- **Months 2–6:** Offline on site trips is the best part. Time zones split a session across two dates once. A unit check during a trip came out 58% → strengthen day. Skipped the pronunciation minute from week 3.
- **Level 6/12:** B1+ / B2-.
- **Ratings:** Onb 4 · Plc 3 · Len 4 · Rep 4 · Hint 4 · Lis 4 · Pron 2 · SRS 3 · Unit 3 · Strk 3 · TvN 4 · UI 4 · Off 5.
- **Quote:** «يشتغل بدون نت في الموقع، وهذا يفرق. المواقف عملية. بس دقيقة النطق ما تفيد واحد مستواي.»
- **Top problem:** fixed steps regardless of level. **Suggestion:** shrink the pronunciation minute after 5 skips.

### GA-08 — Hessa · B1 · impatient student
- **Card:** 19, university student, Sharjah. Reading B1+, listening B2 (from series), speaking B1-, writing B1-. Goal: university English requirement. Duolingo veteran. Impatient.
- **Onboarding:** **20**, **بعد الظهر**, done in under 40 s without reading. Found «للمطوّر» → «سجّل اليوم كيوم دراسة» and "saved" two days with it. Skipped the speech check.
- **Placement:** speaking B1-, start early B1. OK.
- **Weeks 1–4:** taps «وريني الجواب الحين» almost every time, so the second-attempt learning is lost.
  1. «صديقتك الأجنبية تسأل عن أحسن مطعم. اقترحي واحد وقولي ليش.»
     - 1st: *you should try it its so good and not expensive*
     - Went straight to the model: *I'd recommend the place near the marina. The food is great and it's not expensive.* Skimmed it.
  2. «اعتذري من الدكتورة إنك ما سلمتي الواجب.»
     - 1st: *sorry doctor i didnt submit the assignment because i was sick*
     - Hint: `hand in`, `I'm sorry`.
     - 2nd: *I'm sorry, I didn't hand in my assignment because I was sick.* ✓
  3. «اسألي الموظف إذا عندهم مقاس أصغر.»
     - 1st: *do u have smaller size?*
     - Hint: `a smaller size`.
     - 2nd: *Do you have this in a smaller size?* ✓
- **Months 2–6:** No visible short-term progress: the level bar only moves on delayed checks (correct by design, but invisible to her). **Quit in month 2** (exams + Ramadan) and went back to a gamified app.
- **Level 6/12:** B1- / B1-.
- **Ratings:** Onb 3 · Plc 3 · Len 2 · Rep 3 · Hint 3 · Lis 3 · Pron 2 · SRS 2 · Unit 3 · Strk 2 · TvN 3 · UI 4 · Off 4.
- **Quote:** «محتواه أحسن من دولينجو بس ممل. ما فيه شي يشدك ترجع بكرة.»
- **Top problem:** no visible short-term progress. **Suggestion:** an honest weekly count, «عبارات وصلت 4 مراجعات هالأسبوع», and hide «للمطوّر».

### GA-09 — Dr. Faisal · B2 · busy doctor
- **Card:** 42, internist, Kuwait. Reading C1, listening B2+, speaking B2, writing B2. Goal: conference talks and papers. On-call nights. Critical of easy content.
- **Onboarding:** **20**, **بعد العشاء**. The B1 estimate lines mean nothing to him.
- **Placement:** grammar 18/20 → start B2 (Phase 2). **Plan risk:** B2 content ships at M6+. Before then he'd get units well below his level.
- **Weeks 1–4:**
  1. «في اجتماع القسم، اعترض بأدب على اقتراح تقليل عدد الممرضات بالليل.»
     - 1st: *With all respect, I don't agree to reduce the night nurses, it will affect on patient safety.*
     - Hint: `I'm not sure that's a good idea`. Tip: «affect بدون on».
     - 2nd: *With respect, I'm not sure reducing night staff is a good idea. It could affect patient safety.* ✓
  2. «قل لو كان عندنا ميزانية أكبر كان وظفنا طبيب ثاني.»
     - 1st: *If we have bigger budget, we would hire another doctor.*
     - Hint: `If we had`.
     - 2nd: *If we had a bigger budget, we would hire another doctor.* ✓
  3. «اكتب جملة لتقرير: تم نقل المريض للعناية المركزة الساعة 3.»
     - 1st: *The patient was transferred to ICU at 3 am.* Only the article is missing. Too easy for him.
- **Months 2–4:** Reviews feel slow for chunks he already knows. In month 4 he reaches the end of the shipped B2 units and is offered review only. **Quit in month 4.**
- **Level 6/12:** B2 / B2.
- **Ratings:** Onb 3 · Plc 2 · Len 4 · Rep 3 · Hint 3 · Lis 3 · Pron 2 · SRS 3 · Unit 3 · Strk 4 · TvN 3 · UI 4 · Off 5.
- **Quote:** «فكرة الرد ممتازة، لكن للمستوى المتقدم المحتوى قليل وبطيء.»
- **Top problem:** upper-level content lags behind the learner. **Suggestion:** at placement, say honestly which units are ready, and offer B2 consolidation units and B2 outside listening meanwhile.

### GA-10 — Lulwa · B2–C1 · PhD candidate
- **Card:** 33, PhD (education), Riyadh. Reading C1, listening C1, speaking B2, writing B2+. Goal: academic writing and her thesis defence. Two kids. Analytical.
- **Onboarding:** **30**, custom **22:00**. Asked where the estimates come from. Liked the schema version in the backup file.
- **Placement:** grammar 19/20 (ceiling). The test can't tell B2+ from C1, so it places her in late B2.
- **Weeks 1–4:**
  1. «مشرفك قال إن نتائجك تثبت النظرية. ردّي بأسلوب أكاديمي إنها تدعمها بس ما تثبتها.»
     - 1st: *I think the results support the theory but they don't prove it 100%.*
     - Hint: `the findings suggest`, `it would be premature to`.
     - 2nd: *The findings appear to support the theory; however, it would be premature to claim that they prove it.* ✓
  2. «اكتبي ملخص بحثك في جملتين لمؤتمر.»
     - 1st: strong, with one generic *the education* slip.
     - She wanted feedback on 200 words. Replies are capped at 2–4 sentences and get no correction.
  3. Inversion with *Rarely*.
     - 1st: *Rarely we see such consistent results.*
     - 2nd: *Rarely do we see such consistent results.* ✓
- **Months 2–6:** no feedback on long writing (the AI tutor comes later). The pronunciation minute is irrelevant to her. **Quit in month 2** for the writing centre.
- **Level 6/12:** B2 / B2+ (from outside help).
- **Ratings:** Onb 3 · Plc 2 · Len 3 · Rep 3 · Hint 3 · Lis 3 · Pron 1 · SRS 3 · Unit 3 · Strk 3 · TvN 4 · UI 3 · Off 5.
- **Quote:** «منهجه علمي ومرتب، بس الكتابة الطويلة ما لها تصحيح، والمستوى المتقدم يحتاج أكثر من جملتين.»
- **Top problem:** no long-writing feedback at C1. **Suggestion:** a weekly C1 "write → authored self-check list → model paragraph" task, without AI.

---

## 2. Group summary

| id | level (speaking start) | minutes | quit? (month) | level at 6 / 12 mo | avg rating | top problem |
|---|---|---|---|---|---|---|
| GA-01 | A1 | 20 | yes (wk 7) | A1+ / A1+ | 3.0 | No entry below the bridge; typing too slow |
| GA-02 | A1+ | 20 | yes (m3, back m5, quit m7) | A2- / A2 | 3.2 | Review backlog after a gap; shifts vs calendar week |
| GA-03 | A2 | 25 | no | B1- / B1+ | 3.9 | Placement overrates speaking |
| GA-04 | A2+ | 20 | no (3-wk pause) | A2+ / B1 | 3.5 | 5/7 calendar week vs 4-on/3-off shifts |
| GA-05 | A2- | 20 | no | A2+ / B1- | 3.5 | Text ignores iPhone size; layout breaks at 150% |
| GA-06 | B1 | 30 | no | B1+ / B2- | 3.6 | Correct first replies still pushed to hint/retry |
| GA-07 | B1 | 25 | no | B1+ / B2- | 3.6 | Fixed steps regardless of level |
| GA-08 | B1- | 20 | yes (m2) | B1- / B1- | 2.8 | No visible short-term progress |
| GA-09 | B2 | 20 | yes (m4) | B2 / B2 | 3.2 | B2 content lags the learner |
| GA-10 | B2+ | 30 | yes (m2) | B2 / B2+ | 3.0 | No long-writing feedback at C1 |

**Group average 3.35 / 5.** Per area: Offline 4.7 · Arabic UI 3.8 · Then-vs-now 3.8 · Onboarding 3.5 · Reply 3.5 · Hints 3.4 · Listening 3.3 · Unit check 3.3 · Streak 3.2 · Lesson length 2.9 · Pronunciation 2.8 · Placement 2.7 · **SRS load 2.6** (lowest).
5 of 10 quit within 7 months. All four who stayed started at A2–B1, the plan's sweet spot. The B2+ learners and the impatient B1 learner left. Nobody met the PLAN §3 estimates that assume "+30 min outside listening": actual outside listening averaged 8–15 min/day.

---

## 3. Top 5 issues (ranked by how many learners hit them), each with a fix that fits PLAN.md

1. **Time honesty: the estimates and the lesson length don't match reality (10/10).**
   The onboarding estimate is the same for everyone, shown before placement, assumes 20–30 min of outside listening, and compares options on different bases. A1–A2 learners took 35–40 min for a "20".
   **Fix:**
   - Before the test, show each option as an app-only range plus a "with listening" range on the same basis, with the total minutes a day.
   - Repeat the estimate after placement (§4.1 already lists this output).
   - Size the proportional budget from the learner's measured step times in week 1.

2. **Review pile-up and paused new items (8/10).**
   A cap of 60 due reviews doesn't fit a 6–7-minute review slot. After any gap (Ramadan falls in month 2–3 for everyone starting now) the learner returns to a wall of reviews and no new items.
   **Fix (intervals never shortened; new items still pause, [ق-1]):**
   - Make the daily cap proportional to minutes.
   - Add a "comeback plan" that orders overdue cards by risk and spreads them over 7–10 days, showing «باقي X يوم».

3. **Life rhythm vs the calendar week (8/10).**
   Ramadan shifts prayer-anchored cues. Shift workers can't reach 5 days in a Sun–Sat week. Travel splits days across time zones. After a gap the streak line just vanishes.
   **Fix:**
   - Rolling "5 of the last 7 days", or a learner-chosen week start.
   - A one-tap Ramadan mode (light-day default, cue «بعد التراويح»).
   - Add «دواماتي متغيرة» to the cue picker.
   - After a gap, show «أفضل سلسلة: N أسابيع — محفوظة».

4. **Placement can't see production and is coarse at both ends (7/10).**
   Part C is recognition plus self-rating, so strong recognisers are overplaced. The A1 floor and the C1 ceiling aren't measured.
   **Fix:**
   - Add one typed reply to Part C, scored by the keyChunk matcher.
   - Add a soft first-week check: «نرجع وحدة؟» if week-1 replies are weak.
   - Tell A1 learners honestly where the course starts, and give 0.1–0.2 a word-tile reply mode.

5. **Same daily shape for everyone → boredom and drop-out at the edges (6/10).**
   Months 4–9 feel identical. B2+ learners get short replies, a pronunciation minute they don't need, and content that arrives late. Impatient learners see no short-term progress.
   **Fix:**
   - Adapt steps by level and use: the pronunciation minute shrinks after 5 skips; B2+ replies allow 3–4 sentences, plus a weekly self-checked paragraph.
   - Add an honest weekly count of chunks that reached 4 reviews.
   - Move the first "then vs now" to week 4.
   - At placement, tell B2+ learners which units are ready.

**Small M1 fixes before M2:**
- Hide «للمطوّر».
- Clear toasts on navigation.
- Stamp `lastBackupAt` in the export (or set it on import), and reword «آخر نسخة: أبداً».
- Soften the import confirm on a fresh install.
- Use rem / `-apple-system-body` fonts and let the week row wrap.
- Make the disabled «التالي» clearly grey in dark mode.
- Write the speech-check summary in learner Arabic, or hide it.
- Use one time format (12h Arabic or 24h) everywhere.
- **Check on a real iPhone that onboarding done in Safari survives "Add to Home Screen".** If it doesn't, move the install step before onboarding.
