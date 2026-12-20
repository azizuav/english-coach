# English Coach — project rules

Personal English-learning app for one learner: Gulf-Arabic speaker, Windows PC + iPhone, weak internet.
Goal: comprehension A2+/B1 and speaking/writing A2 → **C1**. The gap is **output**, so every feature serves producing English (replying, writing, speaking), from day one.

Full plan: `PLAN.md`. Do not start a milestone the user has not approved.

## Project files to read before working
- `PLAN.md` — curriculum, lesson design, data model, milestones.
- `docs/SOURCES.md` — the only approved sources and the copyright rule.
- `docs/RESEARCH-METHOD.md` — trust tiers (T1 official, T2 institutions, T3 creators = ideas only), source checklist, rules for social-media sources.
- `docs/STYLE.md` — content style (English, Arabic, replies, Arab-learner mistakes) and UI style (colors, fonts, RTL, tap sizes).

## Project agents (`.claude/agents/`)
- **Manager = the main session**, following the `coach-manager` skill (`.claude/skills/coach-manager/`). Subagents cannot launch agents, so never make the manager a subagent. Track everything in `docs/STATUS.md`.
- `source-researcher` verifies/finds sources and extracts word-level data into `research/` (`research/raw/` is git-ignored: never commit original lists).
- `curriculum-designer` turns sources into `curriculum/SYLLABUS.md`, `syllabus.json` and per-unit briefs; the user approves the unit order.
- `content-author` writes content JSON from a unit brief → `content-reviewer` must PASS it before it ships.
- `pwa-builder` writes app code → `app-tester` must test it (iPhone size, offline, backup) before it ships.
- Reviewers/testers only report; they never edit. Use these agents, not the global drone agents.

## Scope boundary
- This project is separate from the user's drone projects (`C:\claude proj`). Never use drone agents, files, skills or MCP servers (betaflight, inav, drone-builder, fc-tuner, tool-tester, ui-designer for Tune Agent) here.

## Talking to the user
- Reply in **Gulf Arabic**. Explanations in Arabic; English only for the English being taught and technical names.
- Give your recommendation first, then short options.
- Mobile-first product; the user tests on iPhone.

## Platform (decided)
- **Offline-first PWA**, installed via Safari → Share → Add to Home Screen. Hosted free on **GitHub Pages** (HTTPS).
- NOT a Claude artifact (unusable on iPhone), NOT native Swift (no Mac).
- Plain HTML/CSS/JS (ES modules), **no build step, no framework**. Service worker caches everything; first load small (< ~2 MB), content split per phase.
- Progress stored on-device (IndexedDB; localStorage only for tiny settings). Call `navigator.storage.persist()`. Always provide **JSON export/import backup**.
- Pronunciation: Web Speech API `speechSynthesis`. Speaking input: rely on the iOS keyboard dictation mic in normal text fields; do not depend on in-page speech recognition.
- UI in Arabic (RTL); English content wrapped LTR (`dir="ltr"`).
- AI tutor (writing correction / conversation via user's own API key) = optional later add-on, **not v1**.

## Content (decided)
- Levels follow **CEFR**: bridge (A2+→B1) → B1 → B2 → C1.
- Vocabulary selection: **Oxford 3000 first, then Oxford 5000**; **Academic Word List** at B2–C1. Use these lists only to choose words and their level — **write our own example sentences, chunks and translations**; never copy Oxford/Cambridge definitions or examples.
- Words are taught **inside chunks/collocations and full sentences**, never alone.
- Grammar = practical sentence patterns (past, future, conditionals, questions, …) practiced by **producing** sentences; short Arabic explanation (≈3 lines).
- Core exercise: **reply practice** — situation in Arabic or question in English → learner writes/says the reply → optional hint (missing key chunks + Arabic tip) → second attempt → model answer + alternatives + differences. "Show model now" always available.
- Flashcards default to **Arabic → English** (production direction).
- Arabic translations: clear and natural, Gulf-friendly but understandable to any Arabic reader.

## Learning engine (decided)
- Spaced repetition, Anki-style (simplified SM-2): grades Again/Hard/Good/Easy; missed items and weak replies return more often; review budgeted in minutes, never show a due count; comeback mode after gaps and Ramadan/travel mode (debate 2) — never shorten intervals. New items ≤5/day at 20 min, ≤8 at 25–30; own sentence for new chunks. Encounters = retrieval/production only (target ≥4 reviews + ≥3 later uses, script-checked, never a learner gate).
- Placement test ~10 min, 3 parts: vocabulary size (yes/no with pseudowords), adaptive grammar gap-fill, reply-to-situation. Objective items set the level; self-rating (with anchored examples) is secondary. Output e.g. "comprehension B1, speaking A2, start at unit X". Start from the **production** level.
- Daily lesson built from a proportional time budget (20 / 25 recommended / 30, learner chooses, with an honest time estimate for each): review → new + own sentence → pattern → listening (predict → listen → check → re-listen, 1-min unscored pronunciation) → reply. Light day ≈12 min (review + 2 replies). Resume anywhere. Unit check = soft gate on day 3 of the next unit (<60% → "يوم تثبيت"); phase exam = gate with retake after 3 days.

## Motivation (decided)
- Penalty-free: weekly streak (goal 4 or 5 days, light day counts, Ramadan/travel weeks protected, never show 0), "welcome back" after gaps, no hearts/ads/gems/leagues/paid items. Level bar and time estimate only from objective delayed checks; monthly "then vs now" screen. Never score pronunciation from keyboard dictation.
- Full decision record: `research/debate/OUTCOME.md` [ق-n] and `research/debate2/OUTCOME.md` [ت-n] (error traps, typed placement, comeback mode, reply formats, type-first cards, offline content cache).

## Working rules
- Keep code small and readable; one JS module per concern (db, srs, lesson, listen, reply, placement, speech, stats).
- Test in a desktop browser at iPhone size before calling anything done; the user does the final check on the real iPhone.
- Content lives in `content/*.json`; validate JSON after every content edit.
