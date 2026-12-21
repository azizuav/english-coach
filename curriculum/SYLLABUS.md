# SYLLABUS — English Coach (draft v1, 2026-12-21)

> ## تنبيه للمستخدم: ترتيب الوحدات بانتظار موافقتك
> الترتيب أدناه **مقترح، مو معتمد**. ما أحد يكتب محتوى (content-author) قبل ما توافق.
> **توصيتي:** وافق على ترتيب الجسر كما هو (نفس ترتيب PLAN §3 + وحدتي التثبيت). التغييرات الوحيدة اللي أطلب موافقتك عليها:
> 1. **0.1 فيها 3 أنماط** (be + الحاضر البسيط + الأسئلة) لأن غياب فعل to be هو أكثر خطأ يتكرر عند العرب، فنبدأ به من اليوم الأول.
> 2. **0.3 أثقل وحدة** (35 عبارة، 4 أنماط). إذا المعايرة بعد الأسبوع الأول كانت ضعيفة نقسم أيامها (عرض مو إجبار).
> 3. **0.4** تجمع going to + will + الحاضر المستمر للمستقبل (3 أشكال). البديل: ننقل will لوحدة 0.5 (الطلبات والعروض: "I'll help you"). أنصح بالإبقاء مع وحدة التثبيت r0-b لتفريقها.
> 4. **قواعد B1 المضافة من عندي:** gerund/infinitive في وحدة الهوايات، وrelative clauses الأساسية في وحدة وصف الأشخاص (b1-10) لأن بحث أخطاء العرب (resumptive pronoun) يطلبها في B1، بينما PLAN §3 يضعها في B2. في B2 تبقى الأنواع المتقدمة.
> 5. **ملف شغلك (5 أسطر) ما وصل.** كل موجزات 0.1–0.3 وr0-a جاهزة **ما عدا ردّين "من شغلك" في كل وحدة** (علامة JOB) — مكتوبة بقوالب جاهزة تنملأ لما يوصل.
> 6. **لو بدأت من 0.3 أو بعدها** عبارات 0.1–0.2 اللي نعيد استخدامها ما تعلمتها. اقتراح: "بطاقات تعويض" (≤2/يوم، تُحسب من حد الجديد، ذات أولوية أخيرة). هذا قرار لـ pwa-builder والمدير.

Statuses: briefs `0.1`, `0.2`, `0.3`, `r0-a` = **READY except JOB replies**; `0.4`, `0.5`, `0.6`, `r0-b` = **READY except JOB replies** (briefs written 2026-12-21 after the order was approved); B1/B2/C1 = outline only.

Files: `curriculum/syllabus.json` (machine-readable), `curriculum/units/<unit-id>.md` (briefs: `b0-01`=0.1, `b0-02`=0.2, `b0-03`=0.3, `r0-a`).

## 1. Principles applied
Production first (every unit starts from what the learner must SAY); high-frequency first within a level; no pattern before its prerequisite (past simple after present simple; `going to`/will after past; present perfect only in B1 after the whole past simple block); one real-life theme per unit; ≤40 new chunks per unit (Bridge: 33-35) and ≤5/day at 20 min, ≤8 at 25-30; ≥5 recycled chunks per unit (0.1 uses 6 seed chunks); ≥3 later uses per chunk; a review unit (`type: "review"`, 4 days) every 3-4 units; units do not advance in Ramadan/travel mode; unit N is checked on day 3 of unit N+1.

## 2. Phase map
| Phase | Level | Units | Reviews | Study days (20 min) | Study days (25-30) | Grammar focus |
| --- | --- | --- | --- | --- | --- | --- |
| 0 Bridge | A2+ -> B1- | 6 | 2 (r0-a, r0-b) | 6x8 + 2x4 = 56 | 6x~6 + 2x4 = ~44 | present simple/continuous, past simple, future forms, requests, opinions |
| 1 | B1 | 12 | 4 | 12x8 + 4x4 = ~112 | ~88 | present perfect, comparatives, obligation/advice, indirect Qs, 1st conditional, gerund/inf, basic relative clauses, past continuous |
| 2 | B2 | 12 | 4 | ~112 | ~88 | 2nd/3rd conditional, passive, reported speech, relative clauses, wish, deduction, phrasal verbs |
| 3 | C1 | 10 | 3 | ~92 | ~72 | hedging, nominalisation, cleft, inversion, mixed conditionals, participle clauses |

Calendar: at a 5-day/week goal the Bridge takes ~11 weeks (20 min) or ~9 weeks (25-30). The M2 slice (0.1-0.3 + r0-a = 28 days) is ~5-6 weeks; Ramadan (~8 Feb 2027) does not advance units.

## 3. Bridge (Phase 0) — proposed unit order
| # | id | label | title | pattern(s) | new chunks | days 20/25 | recycles from | status |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | `b0-01` | 0.1 | Who I am and what I do / أنا وشغلي | `p-be`, `p-ps`, `p-psq` | 33 | 8/6 | 6 seed chunks | brief-ready-except-job-replies |
| 2 | `b0-02` | 0.2 | My daily routine / يومي العادي | `p-freq`, `p-pc`, `p-ps-pc` | 34 | 8/6 | b0-01 | brief-ready-except-job-replies |
| 3 | `b0-03` | 0.3 | What I did yesterday and last weekend / وش سويت أمس والويكند؟ | `p-was`, `p-past-reg`, `p-past-irr`, `p-past-negq` | 35 | 8/6 | b0-01, b0-02 | brief-ready-except-job-replies |
| 4 | `r0-a` | r0-a | Consolidation 1: present and past / تثبيت 1: الحاضر والماضي | `p-contrast-tense`, `p-aux-choice`, `p-3p-forms` | review | 4/3-4 | b0-01, b0-02, b0-03 | brief-ready-except-job-replies |
| 5 | `b0-04` | 0.4 | My plans / خططي | `p-going-to`, `p-will`, `p-pc-future` | 29 | 8/6 | b0-01, b0-02, b0-03 | brief-ready-except-job-replies |
| 6 | `b0-05` | 0.5 | Asking and requesting / أطلب وأستأذن | `p-can-could`, `p-idlike`, `p-wouldyoulike` | 31 | 8/6 | b0-01, b0-02, b0-03, b0-04 | brief-ready-except-job-replies |
| 7 | `b0-06` | 0.6 | Likes and simple opinions / أحب وأفضّل وأرى | `p-like-prefer`, `p-because-so`, `p-opinion` | 30 | 8/6 | b0-01..b0-05 | brief-ready-except-job-replies |
| 8 | `r0-b` | r0-b | Consolidation 2: plans, requests, opinions / تثبيت 2: خطط وطلبات وآراء | `p-contrast-future`, `p-contrast-request`, `p-because-so` | review | 4/3-4 | b0-04, b0-05, b0-06 (+ 0.1-0.3) | brief-ready-except-job-replies |

Can-do per unit (CEFR-based, paraphrased):

- **0.1** Can introduce myself, say where I live and work, describe my family and job in simple sentences, and ask a new person basic questions.
- **0.2** Can describe a normal day and what I am doing right now, say how often I do things, and ask others about their day.
- **0.3** Can say what I did yesterday or last weekend, say what I did not do, and ask someone about their weekend or trip.
- **r0-a** Can choose between present simple, present continuous and past simple by the time signal, and form questions with am/is/are, do/does and did.
- **0.4** Can talk about plans and arrangements, make a quick decision or promise, and ask about someone's plans.
- **0.5** Can make polite requests, ask permission, make offers and say yes or no politely at work, in restaurants and in shops.
- **0.6** Can say what I like and prefer, give a simple opinion with a reason, and agree or disagree politely.
- **r0-b** Can choose between going to / will / present continuous, and between can / could / would like, and justify an opinion with because or so.

Order rationale: 0.1 gives the be/-s/question basics the learner needs for every later unit and for placement R1; 0.2 adds time and "now"; 0.3 adds the past (needed to talk about the weekend, placement R2); r0-a contrasts the three tenses before new forms are added; 0.4 future; 0.5 politeness (needed before B1 travel/hotel/restaurant); 0.6 opinions (needed for B1 discussion); r0-b contrasts the new forms. Unit check for 0.3 runs on D3 of r0-a; for r0-a on D3 of 0.4.

### 3.1 Bridge phase exam (after r0-b; gate with retake after 3 days, different items)
- Part 1 vocabulary: 40 typed Arabic -> English chunks from 0.1-0.6 (weighted to items with lapses).
- Part 2 patterns: 20 typed gap-fills with new items (not the 12 placement items).
- Part 3 writing: 30-40 words, e.g. "introduce yourself and write one sentence on your routine, last weekend and a plan" ; Arabic rubric checklist <=4 lines, labelled self-check; prerequisite: >=3 unit messages written.
- Part 4 listening: ~90-word iPhone-voice clip + 5 questions.
- Pass 75% each part -> Bridge certificate.

## 4. Later phases (outline, for the user's approval of the sequence)
| id | type | title | grammar |
| --- | --- | --- | --- |
| `b1-01` | unit | Travel and the airport / السفر والمطار | p-present-perfect-experience |
| `b1-02` | unit | Hotel / الفندق | p-pp-just-already-yet |
| `b1-03` | unit | Restaurant / المطعم | p-comparatives-superlatives |
| `r1-a` | review | Consolidation: past simple vs present perfect / تثبيت: ماضي ومضارع تام | p-contrast-pp-past |
| `b1-04` | unit | Shopping and returns / التسوّق والإرجاع | p-have-to-must |
| `b1-05` | unit | Health and the doctor / الصحة والطبيب | p-should, p-for-since |
| `b1-06` | unit | Directions / الاتجاهات | p-indirect-questions-basic |
| `r1-b` | review | Consolidation: obligation, advice, questions / تثبيت: التزامات ونصائح وأسئلة | p-contrast-modals |
| `b1-07` | unit | Phone and appointments / الهاتف والمواعيد | p-first-conditional |
| `b1-08` | unit | Work and meetings / العمل والاجتماعات | p-connectors-because-so-but-although |
| `b1-09` | unit | Hobbies / الهوايات | p-gerund-infinitive |
| `r1-c` | review | Consolidation: conditionals and linkers / تثبيت: شرط وروابط | p-contrast-conditional-connectors |
| `b1-10` | unit | Describing people and places / وصف الأشخاص والأماكن | p-relative-clauses-basic |
| `b1-11` | unit | Problems and complaints / المشاكل والشكاوى | p-past-continuous |
| `b1-12` | unit | Telling a story / سرد قصة | p-narrative-past-simple-continuous |
| `r1-d` | review | Consolidation and phase exam / تثبيت نهاية B1 + اختبار المرحلة | p-contrast-narrative |
| `b2-01` | unit | Opinions and discussion / الرأي والنقاش | p-second-conditional |
| `b2-02` | unit | Persuasion / الإقناع | p-advanced-connectors |
| `b2-03` | unit | Work: emails, meetings, negotiation / العمل: إيميلات واجتماعات وتفاوض | p-phrasal-verbs, p-register |
| `r2-a` | review | Consolidation 1 / تثبيت 1 | p-contrast-conditionals |
| `b2-04` | unit | Technology / التقنية | p-passive |
| `b2-05` | unit | News / الأخبار | p-reported-speech |
| `b2-06` | unit | Environment / البيئة | p-relative-clauses |
| `r2-b` | review | Consolidation 2 / تثبيت 2 | p-contrast-passive-reported |
| `b2-07` | unit | Education / التعليم | p-wish-if-only |
| `b2-08` | unit | Money / المال | p-third-conditional |
| `b2-09` | unit | Relationships / العلاقات | p-modals-deduction |
| `r2-c` | review | Consolidation 3 / تثبيت 3 | p-contrast-conditionals-wish |
| `b2-10` | unit | Media / الإعلام | p-reporting-verbs-hedged-claims |
| `b2-11` | unit | Mental health / الصحة النفسية | p-gerund-infinitive-advanced |
| `b2-12` | unit | Planning and projects / التخطيط والمشاريع | p-future-perfect-continuous |
| `r2-d` | review | Consolidation and phase exam / تثبيت نهاية B2 + اختبار المرحلة | p-contrast-future |
| `c1-01` | unit | Hedging and diplomatic language / التعبير المهذّب (hedging) | p-hedging |
| `c1-02` | unit | Formal writing / الكتابة الرسمية | p-nominalisation |
| `c1-03` | unit | Presentations / العرض والتقديم | p-cleft |
| `r3-a` | review | Consolidation 1 / تثبيت 1 | p-contrast-register |
| `c1-04` | unit | Abstract discussion / النقاش المجرد | p-concession-contrast |
| `c1-05` | unit | Critique and evaluation / النقد والتقييم | p-inversion |
| `c1-06` | unit | Natural informal style / الأسلوب غير الرسمي الطبيعي | p-common-idioms-ellipsis |
| `r3-b` | review | Consolidation 2 / تثبيت 2 | p-contrast-style |
| `c1-07` | unit | Advanced negotiation and persuasion / التفاوض والإقناع المتقدّم | p-mixed-conditionals |
| `c1-08` | unit | Describing data and trends / وصف البيانات والاتجاهات | p-participle-clauses |
| `c1-09` | unit | Anecdotes and storytelling / الحكايات والسرد | p-narrative-tenses-discourse |
| `c1-10` | unit | Chairing and summarising / إدارة الاجتماعات والتلخيص | p-advanced-collocations |
| `r3-c` | review | Consolidation and phase exam / تثبيت نهاية C1 + اختبار المرحلة | p-contrast-all |

Notes: reviews every 3-4 units; each phase ends with a review + phase exam; B2/C1 grammar can be revised when their briefs are written (the sequence of themes follows PLAN §3).

## 5. Placement link (typed items; ت-3)
Part B: 20 typed gap-fills (spec only — content-author writes the final items). Each item is bound to the unit that teaches its pattern.
| item | unit | pattern | spec (answer) |
| --- | --- | --- | --- |
| G1 | `b0-01` | p-ps | He ___ (not live) here. -> doesn't live |
| G2 | `b0-01` | p-psq | ___ you work near here? -> Do |
| G3 | `b0-02` | p-freq | My brother usually ___ (get) up at six. -> gets |
| G4 | `b0-02` | p-pc | Right now I ___ (drive) to the office. -> 'm driving |
| G5 | `b0-03` | p-past-irr | Last weekend we ___ (go) to my parents. -> went |
| G6 | `b0-03` | p-past-negq | ___ you have a good weekend? -> Did |
| G7 | `b0-04` | p-going-to | We're ___ to visit Muscat next month. -> going |
| G8 | `b0-04` | p-will | Don't worry, I ___ help you. -> 'll / will |
| G9 | `b0-05` | p-can-could | ___ you help me with this, please? -> Could / Can |
| G10 | `b0-05` | p-idlike | I'd like ___ a table for two. -> to book |
| G11 | `b0-06` | p-like-prefer | I prefer tea ___ coffee. -> to |
| G12 | `b0-06` | p-because-so | I like the city ___ it is safe. -> because |
| G13 | `b1-01` | p-present-perfect-experience | I ___ never ___ (be) to London. -> have been |
| G14 | `b1-01` | p-present-perfect-experience | ___ you ever ___ (try) this? -> Have tried |
| G15 | `b1-03` | p-comparatives-superlatives | This phone is ___ (cheap) than that one. -> cheaper |
| G16 | `b1-04` | p-have-to-must | You ___ show your passport at check-in. -> have to / must |
| G17 | `b1-07` | p-first-conditional | If it ___ (rain) tomorrow, we ___ (stay) at home. -> rains, will stay |
| G18 | `b1-11` | p-past-continuous | I ___ (wait) when he called. -> was waiting |
| G19 | `b2-01` | p-second-conditional | If I ___ (have) more time, I would study more. -> had |
| G20 | `b2-04` | p-passive | The report ___ (finish) yesterday. -> was finished |

Part C replies: **R1** (introduce yourself and your job) maps to **0.1 / 0.2**; **R2** (last weekend + one question back) maps to **0.3**. Scored by the matcher + traps.

Start-unit rule ("lower of grammar and reply", ت-3):
1. Grammar unit = first unit (in syllabus order) where the learner got <2/2 typed items; **exception:** an isolated slip (all later units 2/2) starts the learner at the next unit and adds the missed pattern as 2 "fix the sentence" cards in week 1.
2. Reply unit: R1 shows missing be / -s / question traps -> 0.1; R1 clean on those but present-continuous/frequency traps or thin content -> 0.2; R1 clean -> at least 0.3. R2 with past-form traps or no question back -> 0.3; R2 clean -> at least 0.4.
3. Start = the earlier of the two. Review units are never start units (offered as optional warm-up). B1 items: if all 12 Bridge items are right and <=3/6 B1 items right, start b1-01 (or the earliest B1 unit whose items were missed) — only when B1 content exists, otherwise the honest "above shipped content" message.
4. Catch-up: if start > 0.1 the recycled chunks of skipped units become typed catch-up cards (decision needed, see section 8).
Output example: "comprehension B1, writing A2, speaking A2, start at 0.3".
Week-1 calibration (ت-4): first 6 replies, first-attempt success >=85% -> offer next unit; <50% -> offer previous unit.

## 6. Vocabulary coverage (Oxford 3000 first; AWL from B2)
Raw Oxford/AWL lists are NOT in the repo (research/raw only has creator notes), so totals (% of list) cannot be computed yet; absolute counts below come from syllabus.json. Levels are my reading of the list: **source-researcher must supply a derived word->level file and verify each level before content-author starts.**
| Phase | chunks (planned) | distinct Oxford-3000 headwords | A1/A2/B1 split | AWL | note |
| --- | --- | --- | --- | --- | --- |
| Bridge | 192 (0.1: 33, 0.2: 34, 0.3: 35; 0.4: 29, 0.5: 31, 0.6: 30; headword counts not re-run) | 147 | 84/54/9 | 0 | 15 functional frames tagged "original" |
| B1 | ~400 (12 x ~33) | ~330 new (est.) | A2 ~40% / B1 ~55% / B2 ~5% | 0 | estimate |
| B2 | ~400 (12 x ~33) | ~330 new (est.) | B1 ~15% / B2 ~85% | first sublists | see conflict 7 |
| C1 | ~330 (10 x ~33) | Oxford 5000 C1 + AWL | C1 | rest | estimate |
Total production vocabulary over 3 phases ~1,100-1,300 chunks (~1,000-1,200 headwords): a minority of the Oxford 3000 (3,000 words). Remaining words are met in story glossaries and outside listening as comprehension-only (deprioritised, per the production-first rule).

## 7. Outside listening (level-tagged, from docs/SOURCES.md §5; links only, nothing copied)
| Phase | level | source | note |
| --- | --- | --- | --- |
| Bridge (from 0.2) | A2-B1 | ELLLO (filter A2-B1, transcript on page) | best fit; 3-5 min lessons |
| Bridge | A2 | Breaking News English levels 1-3 | same story, several speeds |
| Bridge | A2-B1 | Easy Stories in English, Pre-Intermediate | transcript link per episode; Premium may gate some |
| Bridge | A2-B1 | VOA Learning English (archive only) | status disputed in 2026; use as archive |
| B1 | B1 | BBC 6 Minute English | non-verbatim transcript, free |
| B1 end | B1+ | All Ears English | free audio, transcripts paid -> recommend from B2 |
| B2 | B2 | TED-Ed, TED with English subtitles, Luke English Podcast | link only (CC BY-NC-ND), no cut/re-upload |
| B2-C1 | B2-C1 | TED talks, documentaries with English subtitles | highest impact |
| B1+ | any | films/series with English subtitles | "fun minutes", half weight, never counted as words/level |

## 8. Sequencing conflicts and open decisions
1. **Order approval** (top of file).
2. **Job profile missing** -> JOB replies are templates; Phase 0 briefs are ready except those slots.
3. **First unit has no earlier chunks**: 0.1 uses 6 seed chunks (A1, assumed known, checked by placement part A, not counted as new).
4. **Starting past 0.1** leaves the recycled chunks of skipped units unknown. Proposal: typed catch-up cards, <=2/day, lowest priority. Needs the manager's call (affects M3 placement and pwa-builder).
5. **Planned later uses**: all 102 chunks of 0.1-0.3 have >=3 planned later uses. 130 of them are "loose-fit" slots placed in 0.4-0.6 and b1-01..r1-a only to reach the count, not chosen for theme fit: the authors of those units may swap them for better-fitting uses as long as every chunk still reaches >=3. r0-a and r0-b are heavy recyclers (64 and ~40 chunks, via mixed drills, not stories).
6. **Level verification**: all CEFR labels here are my reading of Oxford 3000 (list absent); a handful are uncertain (e.g. responsible, deal with, married, kid, full-time, quiet).
7. **PLAN vs SOURCES on AWL**: PLAN §3 says "first 300 families of AWL in B2"; docs/SOURCES.md says sublists 1-3 (180 families) in B2 and 4-10 in C1. Manager to pick; I assume SOURCES until told.
8. **"Complete Oxford 3000 by B2"** (PLAN) is not reachable as productive vocabulary at ~33 chunks/unit (~1,000-1,200 headwords over Bridge-B2). Proposal: state it as "productive core + receptive rest via stories/listening".
9. **Relative clauses** placed in B1 (b1-10, basic) AND B2 (b2-06, advanced) vs PLAN (B2 only); the no-resumptive-pronoun tip (L1 note #5) needs B1.
10. **Grammar items 0.4-0.6 and later** have no brief yet; placement specs G7-G20 are proposals.
11. **Traps**: 25 Bridge trap regexes proposed below; none is tested yet (ت-1 needs >=5 wrong / >=5 correct sentences each); `t-q-no-aux`, `t-does-3s`, `t-because-so`, `t-tense-yesterday-present` are the riskiest for false positives.
12. **Date**: Ramadan ~8 Feb 2027; 0.1-0.3 + r0-a (28 study days) must be ready in the app before the learner finishes week 6.

## 9. Trap plan (proposals; `content/traps.json` is the final home)
| id | fromUnit | pattern (JS regex, i) | tip direction (AR) | typed only | risk |
| --- | --- | --- | --- | --- | --- |
| `t-be-missing` | b0-01 | `\b(i\|you\|we\|they)\s+(from\|married\|single\|tired\|busy\|happy\|ready)\b` | بالإنجليزي لازم am/is/are: I'm from… / I'm married | no | low |
| `t-q-no-aux` | b0-01 | `\b(where\|what\|why\|how\|when)\s+(you\|he\|she\|they\|we)\s+(live\|work\|go\|like\|want\|study\|do)\b` | السؤال يبي do/does: Where do you work? (scope: units up to b1-05; embedded questions come later) | no | medium: "what you do" inside statements |
| `t-3s-missing` | b0-01 | `\b(he\|she)\s+(work\|live\|study\|like\|have\|go\|want\|need\|speak\|play)\b` | مع he/she الفعل ياخذ s: she works | no | low |
| `t-dont-3s` | b0-01 | `\b(he\|she\|it)\s+(don'?t\|do not)\b` | مع he/she نقول doesn't | no | low |
| `t-does-3s` | b0-01 | `\bdoes\s+(he\|she\|it)\s+\w+(?<!s)(s\|es)\b` | بعد does الفعل يرجع بسيط: Does she work…? (needs exclusion list: miss, pass, guess, focus) | no | medium |
| `t-am-verb` | b0-01 | `\bi\s*(am\|\'m)\s+(work\|live\|like\|study\|go\|have\|need\|want)\b` | ما نجمع am مع فعل: I work / I'm a teacher | no | low |
| `t-spell-core` | b0-01 | `\b(becouse\|becuse\|diffrent\|beatiful\|togather\|wich\|compeny\|famly\|marred\|intrested\|wekend\|weekand)\b` | انتبه للتهجئة (typed only) | yes | low |
| `t-be-base-ing` | b0-02 | `\b(i'?m\|i am\|he'?s\|she'?s\|is\|are)\s+(go\|work\|drive\|have\|eat\|wait\|talk\|do\|cook)\b` | مع am/is/are نضيف -ing: I'm driving | no | low |
| `t-stative-ing` | b0-02 | `\b(i'?m\|i am\|he'?s\|she'?s)\s+(knowing\|wanting\|liking\|needing\|loving\|understanding)\b` | know/want/like/need ما نستخدمها بـ -ing: I want… | no | low |
| `t-prep-daypart` | b0-02 | `\b(at the (morning\|afternoon\|evening)\|in the night)\b` | in the morning / in the evening / at night | no | low |
| `t-prep-day` | b0-02 | `\bin (monday\|tuesday\|wednesday\|thursday\|friday\|saturday\|sunday)s?\b` | مع الأيام نقول on: on Fridays | no | low |
| `t-irreg-overreg` | b0-03 | `\b(goed\|buyed\|eated\|haved\|maked\|taked\|comed\|seed\|writed\|meeted\|gived\|getted\|sleeped\|spended\|forgetted\|feeled\|sended)\b` | الماضي الشاذ: went / bought / ate… | no | low |
| `t-did-past` | b0-03 | `\b(did\|didn'?t\|did not)\s+(you\s+\|he\s+\|she\s+\|they\s+\|we\s+\|i\s+)?(went\|had\|saw\|ate\|got\|made\|took\|came\|bought\|met\|spent\|slept\|forgot\|felt\|sent\|drove\|gave\|was\|were)\b` | بعد did/didn't الفعل يرجع بسيط: Did you go? | no | low |
| `t-yesterday-night` | b0-03 | `\byesterday night\b` | نقول last night | no | low |
| `t-in-weekend` | b0-03 | `\bin the weekend\b` | on the weekend / at the weekend | no | low |
| `t-tense-yesterday-present` | r0-a | `\b(yesterday\|last (night\|weekend\|week))\b[^.?!]{0,30}\b(i\|we\|they\|he\|she) (go\|have\|see\|eat\|play\|watch\|meet\|visit\|buy)\b` | كلمة yesterday/last = ماضي | no | medium |
| `t-now-present-simple` | r0-a | `\b(right now\|at the moment)\b[^.?!]{0,20}\b(i\|we\|they) (work\|drive\|have\|eat\|wait\|cook)\b` | الحين/at the moment = I'm working | no | medium |
| `t-will-to` | b0-04 | `\b(i\|we\|you\|he\|she\|they) will to\b` | بعد will فعل بدون to: I'll call you | no | low |
| `t-look-forward-base` | b0-04 | `\blook(ing)? forward to (see\|meet\|go\|visit\|work)\b` | looking forward to + -ing: seeing you | no | low |
| `t-wish-hope` | b0-04 | `\bi wish you (enjoy\|have\|will\|can\|go\|come\|get)\b` | للتمنّي للمستقبل نقول hope: I hope you enjoy it | no | low |
| `t-borrow-lend` | b0-05 | `\b(can\|could) you borrow me\b` | lend لك، borrow منك: Could you lend me…? / Could I borrow…? | no | low |
| `t-modal-form` | b0-05 | `\b(can\|could\|would\|will)\s+(you\|i\|we)\s+(came\|went\|gave\|took\|said\|helped\|to go\|to help)\b` | بعد can/could فعل بسيط بدون to | no | low |
| `t-am-agree` | b0-06 | `\bi\s*(am\|\'m)\s+agree\b` | I agree (بدون am) | no | low |
| `t-because-so` | b0-06 | `\bbecause\b[^.?!]{3,40}\bso (i\|we\|he\|she\|they\|it)\b` | because أو so، مو الاثنين في نفس الجملة | no | medium: "so" as intensifier excluded by the subject pronoun |
| `t-prefer-than` | b0-06 | `\bprefer\b[^.?!]{1,25}\bthan\b` | prefer A to B | no | low |

Not trapped on purpose: general missing a/the (check only inside key chunks), redundant subject pronoun (low evidence), th-sounds (low priority for Gulf speakers), false friends.

## 10. Reply and unit data conventions
- Item ids `<unit>-cNN`, reply ids `<unit>-rNN`, stable forever (ق-22). Unit ids: `b0-01..b0-06`, `r0-a`, `r0-b`; label shown to the learner: 0.1 etc.
- Each unit: 10 replies = 6 short, 1 questions, 1 retell, 1 message (30-40 words in Bridge), 1 voice; >=2 JOB; 1 anchor; the message is rewritten once in the next unit and shown beside the first draft.
- Pronunciation minute: soundFocus tags from the L1 note (p-b, clusters, f-v, vowels, stress); unscored; shrinks after 5 skips.
- Checks: unit check on D3 of the next unit (auto-scored); phase exam = gate.

## 11. Brief readiness
- READY (except JOB slots): `units/b0-01.md`, `units/b0-02.md`, `units/b0-03.md`, `units/r0-a.md`.
- Written: 0.1-0.6, r0-a, r0-b. NOT written: all B1+ briefs.
