# Round 1 — Technical specialist

1. Adopt (high). Card direction + fixed algorithm; no data-model change.
2. Adopt with change (medium-high). Missing-keyChunk hint via normalised match (case, punctuation, contractions, dictation spellings). Each keyChunk needs authored variant spellings or correct replies get false "missing" hints. `Attempt` gets `text1`, `text2`, `hintShown`.
3. Adopt with change (medium). Count only author-tagged item IDs (`recycledChunks`, `keyChunks`, drill `itemId`s), not text scanning. Store `encounters` on `Card`. Display + coverage check for content-reviewer, not a gate.
4. Adopt (high). Simpler to build; streak/freeze use the local calendar date.
5. Adopt with change (high). Stable sentence IDs (`storyId.segId.n`); new `Card.kind: "sentence"`.
6. Adopt (medium). Parts A–C already do it; time estimate as a labelled range.
7. Adopt with change (medium). Build the lesson from a proportional time budget, not fixed counts → 20/25/30 is one setting. Default 20, offer 25–30.
8. Adopt (a); (b) only optional (medium). iOS dictation autocorrects toward likely words, so p/b and v/f errors are often hidden. Offline dictation depends on iPhone model, iOS version, English keyboard installed. Keep a free unscored "say it aloud" step; don't score dictation.
9. Adopt, but after M2 (medium). Reuses `Attempt` + timer; typing/dictation speed makes timing noisy.
10. Soft gate (high). No lock states to get wrong; a content bug can't strand the learner.
11. Adopt (high). Content only; links need internet; manual minute log exists.
Group C: agree to all (hear→type: iPhone voices vary too much; chatbot needs network + on-device API key; leagues impossible without a server).

Missing:
1. Prove iPhone speech in M1 before building listening: installed/enhanced voices, first-tap unlock, silent switch, whether `speechSynthesis` word-boundary events fire (else highlight per sentence).
2. Version the data from day one: schema version in IndexedDB and export file + migration path; content IDs never change.
3. Data-loss protection: `persist()` may be ignored → weekly backup prompt; verify exported Blob saves to iPhone Files.

Biggest risk: listening and item 8 depend on real iPhone speech behaviour that a desktop browser can't check. Prove it on a real iPhone in M1 or M2's core design changes late.
