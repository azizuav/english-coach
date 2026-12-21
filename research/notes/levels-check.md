# Level check: content/phase0.v2.json vs Oxford 3000/5000

Checked 2026-12-22. Script: `node scripts/check-levels.mjs` (add `--json` for raw rows). Content was NOT edited.

Sources (official, publisher pages, downloaded 2026-12-22 into git-ignored `research/raw/oxford/`):
- Oxford 3000 PDF: https://www.oxfordlearnersdictionaries.com/external/pdf/wordlists/oxford-3000-5000/The_Oxford_3000.pdf
- Oxford 5000 PDF: https://www.oxfordlearnersdictionaries.com/external/pdf/wordlists/oxford-3000-5000/The_Oxford_5000.pdf
- Landing page: https://www.oxfordlearnersdictionaries.com/about/wordlists/oxford3000-5000
- Licence (docs/SOURCES.md): link yes, level lookup for planning yes, redistribution NO. The PDFs stay in research/raw, never committed.

Method: 192 non-seed items (6 seeds skipped), every headword looked up (UK spelling alias favor/favour; paren and digit suffixes stripped). Oxford level = lowest sense level; all senses listed. Oxford lists single words, so phrases are checked by their key word only: the chunk's own level (idiom, polite pattern) can legitimately be higher than the word's. "Bridge ceiling" assumed = B1 (bridge is A2+ to B1).

Result: 2 items tagged LOWER than Oxford (both also above the bridge ceiling), 10 headwords not in Oxford (all multi-word phrases such as "wake up", "going to"; every single-word headword was found). 54 headwords are tagged higher than Oxford (safe direction, informational).

## Priority words

| Word / chunk | Our tag (item) | Oxford | Recommendation |
|---|---|---|---|
| forecast | B1 (b0-04-c26) | n./v. B2 (O5000) | RETAG B2 or replace chunk (e.g. "It's going to be hot" / "the weather report says"). Above bridge range. |
| full-time | A2 (b0-01-c10) | adj./adv. B2 (O5000) | RETAG at least B1 (chunk is transparent and very common at work); flag as bridge exception, or teach "I work full time" as a fixed chunk and mark source `oxford5000`. Currently under-tagged by 2 levels. |
| wedding | A2 (b0-04-c20, b0-05-c19) | n. A2 | OK |
| depend | A2 (b0-04-c29) | v. A2 | OK |
| lend | B1 (b0-05-c13) | v. A2 | Word is A2; tag may drop to A2 (optional, B1 is safe). |
| favor / favour | B1 (b0-05-c14 "do me a favor"); A1 for "favorite" (b0-06-c02) | favour n. B1, v. B2; favourite adj./n. A1 | OK (the two are different words: favorite A1, "do me a favor" B1). Oxford spelling is UK; app uses US spelling, level unaffected. |
| mind | B1 (b0-05-c16, b0-06-c28) | n./v. A2 | Word is A2; the polite chunks "Do you mind if" and "I don't mind -ing" are plausibly B1 (pattern). Keep B1, or A2 if you want earlier. |
| opinion | B1 (b0-06-c21) | n. A1 | RETAG A2 ("In my opinion" is easy). |
| except | B1 (b0-06-c07) | prep. A2, conj. B1 | OK as B1 only for conj.; the item uses the preposition (A2): can be A2. |
| disagree | B1 (b0-06-c24) | v. A2 | RETAG A2. |
| discuss | B1 (b0-06-c29) | v. A1 | RETAG A2 (Oxford A1; keep A2 for production difficulty). |
| prefer | A2 / A1 (b0-06-c03, c04) | v. A1 | OK |
| deal with | B1 (b0-01-c12) | "deal" v. A2, n. B1; phrasal not listed | OK (B1 for the phrase "deal with customers"). |
| improve | B1 (b0-01-c31) | v. A1 | RETAG A2. |
| responsible (for) | B1 (b0-01-c11) | adj. B1 | OK |
| workshop | no item; used in story b0-01 (text, glossary, question) | n. B2 (O5000) | Above bridge. Replace with "course"/"class"/"training" in the story, or keep with an Arabic gloss as story-only vocabulary and do not teach it. |
| schedule | inside b0-01-c11 example ("schedule of the team") | n. A2, v. B2 | OK as noun (A2). |
| trainer | story only | n. A2 | OK |
| orientation | story title "Orientation Day" | n. C1 (O5000) | Above range. Rename to e.g. "First Day" / "Welcome Day" (title_en, prompt_ar, story id text). |
| married | A2 (b0-01-c15) | adj. A1 | Can be A1; A2 is safe. |
| quiet | A2 (b0-02-c01 example, b0-03-c02) | adj. A1 | Can be A1; A2 safe. |
| kid | A2 (b0-01-c16); A1 in b0-02-c03, c05, c15 | n. A2 | Items b0-02-c03/c05/c15 use "kids" but are tagged A1: RETAG A2 (or use "children", A1). |
| sick | A2 (b0-03-c34) | adj. A1 | OK |
| customer | B1 (b0-01-c12), A2 (b0-02-c31), A1 (b0-02-c32) | n. A1 | Word is A1; the B1 on b0-01-c12 comes from "deal with". OK. |
| give me a hand | B1 (b0-05-c09) | not listed as phrase; hand n. A1, v. B1 | Idiom, B1 is reasonable (EVP not accessible to confirm). Keep B1. |

## Recommended tag changes (summary, for the manager/curriculum-designer to apply)

Must fix (above Oxford level or outside bridge range):
1. b0-04-c26 "The forecast says it will be hot." B1 -> B2, or replace the chunk (bridge ceiling is B1).
2. b0-01-c10 "I work full-time." A2 -> B1 (word is B2 in Oxford 5000; set source `oxford5000`) or replace.
3. Story b0-01: "workshop" (B2) and "Orientation Day" (C1): replace the words or treat as glossed story-only vocabulary.
4. b0-02-c03, b0-02-c05, b0-02-c15 (use "kids", Oxford A2) A1 -> A2.

Optional lowering (word is easier than its tag; safe either way):
- lend (b0-05-c13) B1 -> A2; disagree (b0-06-c24) B1 -> A2; opinion (b0-06-c21) B1 -> A2; improve (b0-01-c31) B1 -> A2; discuss (b0-06-c29) B1 -> A2.

Phrases not in Oxford (checked by first word, all A1 base words; no action needed): free time, wake up, get up, day off, wait for, going to, look forward to (tag B1 fine as phrase). Cambridge English Vocabulary Profile would be needed for phrase levels, but its wordlist page returned 404 on 2026-12-19 (docs/SOURCES.md), so not checked.

Other: single headword tags above Oxford (54 rows, e.g. introduce, team, traffic, meeting, spend, relax, forget, explain, possible, interesting, bored) are A2 vs Oxford A1; harmless, and it fits the bridge starting at A2+. Run the script for the full list.

## Limits
- Oxford gives word levels, not phrase or pattern levels; chunk level judgments need EVP.
- "Lowest sense" is used for the Oxford level, while a few words are sense-dependent (close, way, trip, project, bill, detail: A1 noun, B2 verb); the content uses the easy sense in all those cases.
- PDFs parsed with `pdftotext` (must be on PATH); 4955 entries parsed, spot-checked against the PDF.
