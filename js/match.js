// Reply matcher: normalizes text, finds key chunks, builds the green/grey/amber diff,
// and grades short answers. Pure functions.

const CONTRACTIONS = {
  "i'm": 'i am', "you're": 'you are', "we're": 'we are', "they're": 'they are', "he's": 'he is',
  "she's": 'she is', "it's": 'it is', "that's": 'that is', "there's": 'there is', "i've": 'i have',
  "you've": 'you have', "we've": 'we have', "they've": 'they have', "i'll": 'i will',
  "you'll": 'you will', "we'll": 'we will', "they'll": 'they will', "i'd": 'i would',
  "don't": 'do not', "doesn't": 'does not', "didn't": 'did not', "can't": 'cannot', "won't": 'will not',
  "isn't": 'is not', "aren't": 'are not', "wasn't": 'was not', "weren't": 'were not',
  "haven't": 'have not', "hasn't": 'has not', "couldn't": 'could not', "wouldn't": 'would not',
  "shouldn't": 'should not', "let's": 'let us', gonna: 'going to', wanna: 'want to',
};

const ARABIC = /[\u0600-\u06FF\u0750-\u077F]/;
export const hasArabic = (text) => ARABIC.test(text);

/** Lower case, straight quotes, contractions expanded, punctuation dropped, spaces collapsed. */
export function normalize(text) {
  const t = String(text).toLowerCase().replace(/[\u2018\u2019\u02bc`]/g, "'");
  const expanded = t.replace(/[a-z]+'[a-z]+/g, (w) => CONTRACTIONS[w] ?? w);
  return expanded.replace(/[^a-z0-9' ]+/g, ' ').replace(/\s+/g, ' ').trim();
}

const split = (text, separator) => String(text).split(separator).map(normalize).filter(Boolean);

/** Sentence-level clauses: split at . ! ? ; and newlines before normalizing, empty parts dropped. */
export const clauses = (text) => split(text, /[.!?;\n\r]+/);

/** Finer clauses: also split at commas. Traps run on both levels (see traps.js), so "Because X, so Y" keeps its context. */
export const phrases = (text) => split(text, /[.!?;,\n\r]+/);

/** The placeholder of a chunk like "I'm from (city)" → "city", or null. */
export const slotHint = (chunk) => /\(([^)]+)\)/.exec(chunk.en)?.[1] ?? null;

export const tokens =(text) => { const n = normalize(text); return n ? n.split(' ') : []; };

/** Index in `hay` where `needle` appears as whole words, or -1. */
export function indexOfWords(hay, needle) {
  for (let i = 0; i + needle.length <= hay.length; i++) {
    if (needle.every((w, j) => hay[i + j] === w)) return i;
  }
  return -1;
}

/** Accepted spellings of a chunk: en + variants + author-written spellings, normalized.
 *  A placeholder like "(city)" is dropped: "I'm from (city)" is matched as "i am from". */
export const chunkForms = (chunk) =>
  [chunk.en, ...(chunk.variants ?? []), ...(chunk.spellings ?? [])]
    .map((f) => tokens(f.replace(/\([^)]*\)/g, ' '))).filter((f) => f.length);

export const usesChunk = (text, chunk) => {
  const t = tokens(text);
  return chunkForms(chunk).some((f) => indexOfWords(t, f) >= 0);
};

const FILLER = new Set(['i', 'you', 'he', 'she', 'it', 'we', 'they', 'am', 'is', 'are', 'a', 'an', 'the', 'to', 'of', 'and']);
const LOOSE_EXTRA = 4;

/**
 * Lenient chunk use for auto-scored checks: the chunk's content words appear in order within a small
 * window ("I live with my family" ← "I live in Doha with my family"). Exact use always counts.
 */
export function usesChunkLoosely(text, chunk) {
  if (usesChunk(text, chunk)) return true;
  const t = tokens(text);
  return chunkForms(chunk).some((form) => {
    const words = form.filter((w) => !FILLER.has(w));
    if (!words.length) return false;
    for (let start = t.indexOf(words[0]); start >= 0; start = t.indexOf(words[0], start + 1)) {
      let at = start;
      const ok = words.slice(1).every((w) => { at = t.indexOf(w, at + 1); return at >= 0; });
      if (ok && at - start + 1 <= words.length + LOOSE_EXTRA) return true;
    }
    return false;
  });
}

/** Longest-common-subsequence membership: which tokens of `a` are matched in `b`. */
function lcsMatched(a, b) {
  const dp = Array.from({ length: a.length + 1 }, () => new Array(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) {
    for (let j = b.length - 1; j >= 0; j--) {
      dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    }
  }
  const matched = new Array(a.length).fill(false);
  let i = 0;
  let j = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) { matched[i++] = true; j++; } else if (dp[i + 1][j] >= dp[i][j + 1]) i++; else j++;
  }
  return matched;
}

const count = (flags) => flags.filter(Boolean).length;

/** Candidate references: each model/alternative whole, and each of its clauses. */
const referencePool = (refs) => refs.flatMap((r) => [tokens(r), ...clauses(r).map((c) => c.split(' '))]).filter((r) => r.length);

/** The reference the attempt part resembles most (LCS match flags). */
function bestReference(part, pool) {
  let best = part.map(() => false);
  for (const ref of pool) {
    const matched = lcsMatched(part, ref);
    if (count(matched) > count(best)) best = matched;
  }
  return best;
}

/** Per attempt clause, matched against the closest clause (or whole text) of any reference. */
function matchByClause(text, refs) {
  const pool = referencePool(refs);
  return clauses(text).flatMap((c) => { const part = c.split(' '); return bestReference(part, pool); });
}

export const MAX_AMBER = 2;

/** Words of `sentence` the attempt does not contain (in order, closest match). */
export function missingFrom(text, sentence) {
  const ref = tokens(sentence);
  const matched = lcsMatched(ref, tokens(text));
  return ref.filter((_, i) => !matched[i]);
}

/** Indices of the attempt words that sit in a chunk form's partial match (they replace or misorder a chunk word). */
function chunkGaps(attempt, form) {
  const inAttempt = lcsMatched(attempt, form);
  const inForm = lcsMatched(form, attempt);
  const hits = inAttempt.flatMap((m, i) => (m ? [i] : []));
  if (hits.length < 2 || inForm.every(Boolean)) return [];
  const lead = inForm.indexOf(true) > 0 ? 1 : 0;
  const trail = inForm.lastIndexOf(true) < form.length - 1 ? 1 : 0;
  return attempt.map((_, i) => i).filter((i) => i >= hits[0] - lead && i <= hits.at(-1) + trail && !inAttempt[i]);
}

/** Words to fix inside the chunks the reply missed: the biggest partial match wins. */
function substitutions(attempt, missedChunks, matched, keep) {
  const gaps = missedChunks.flatMap((chunk) => chunkForms(chunk).map((form) => chunkGaps(attempt, form)));
  const best = gaps.sort((x, y) => y.length - x.length)[0] ?? [];
  return best.filter((i) => !matched[i] && !keep[i]);
}

/**
 * Diff of the attempt against the closest model/alternative, clause by clause.
 * green = matched or part of a correct key-chunk form, grey = extra words (neutral), amber = ≤2 words to fix:
 * trap words first, then words inside a missed chunk's partial match (`strict`: any unmatched word, for
 * dictation against one exact sentence). Never red.
 * Returns [{ word, color }].
 */
export function diffAttempt(text, refs, { chunks = [], trapWords = [], missedChunks = [], strict = false } = {}) {
  const attempt = tokens(text);
  const matched = matchByClause(text, refs);
  const keep = attempt.map(() => false);
  for (const chunk of chunks) {
    for (const form of chunkForms(chunk)) {
      const at = indexOfWords(attempt, form);
      if (at >= 0) form.forEach((_, k) => { keep[at + k] = true; });
    }
  }
  const trapAt = trapWords.length ? indexOfWords(attempt, trapWords) : -1;
  const amber = new Set();
  if (trapAt >= 0) trapWords.forEach((_, k) => { if (amber.size < MAX_AMBER) amber.add(trapAt + k); });
  else if (strict) attempt.forEach((_, i) => { if (amber.size < MAX_AMBER && !matched[i] && !keep[i]) amber.add(i); });
  else substitutions(attempt, missedChunks, matched, keep).slice(0, MAX_AMBER).forEach((i) => amber.add(i));
  return attempt.map((word, i) => ({
    word,
    color: amber.has(i) ? 'amber' : matched[i] || keep[i] ? 'green' : 'grey',
  }));
}

/**
 * Ids of key chunks the reply misses, judged against the closest answer: a chunk only counts as missing
 * if that model/alternative contains it (an alternative may legitimately lack a chunk only the model has).
 */
function requiredMissing(text, refs, chunks) {
  const absent = chunks.filter((c) => !usesChunk(text, c));
  if (!absent.length) return [];
  const withChunks = refs.filter((r) => chunks.some((c) => usesChunk(r, c)));
  const sets = (withChunks.length ? withChunks : refs).map((r) => absent.filter((c) => usesChunk(r, c)));
  const best = sets.reduce((a, b) => (b.length < a.length ? b : a));
  return best.map((c) => c.id);
}

/**
 * Compares a reply attempt. `reply` = { model_en, alternatives_en, keyChunks: [chunk objects] }.
 * Arabic script → { status: 'arabic' } (not graded: "switch keyboard").
 */
export function compareReply(text, reply, { trapWords = [] } = {}) {
  if (hasArabic(text)) return { status: 'arabic' };
  const chunks = reply.keyChunks ?? [];
  const refs = [reply.model_en, ...(reply.alternatives_en ?? [])];
  const missing = requiredMissing(text, refs, chunks);
  return { status: 'ok', missing, ok: missing.length === 0 && tokens(text).length > 0,
    diff: diffAttempt(text, refs, { chunks, trapWords, missedChunks: chunks.filter((c) => missing.includes(c.id)) }) };
}

function editDistance(a, b) {
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    for (let j = 1; j <= b.length; j++) {
      row[j] = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    prev = row;
  }
  return prev[b.length];
}

/** Same words except for typos: each differing word pair is long enough and one or two letters off. */
function isTypo(text, form) {
  const a = text.split(' ');
  const b = form.split(' ');
  if (a.length !== b.length) return false;
  return a.every((w, i) => w === b[i] || (Math.min(w.length, b[i].length) >= 4 && editDistance(w, b[i]) <= Math.max(1, Math.floor(b[i].length / 5))));
}

/**
 * Grades a typed card answer against accepted answers: 'exact' | 'close' (a typo) | 'miss'.
 * Arabic script → 'arabic'.
 */
export function matchAnswer(text, accepted) {
  if (hasArabic(text)) return 'arabic';
  const t = normalize(text);
  const forms = accepted.map(normalize);
  if (!t) return 'miss';
  if (forms.includes(t)) return 'exact';
  return forms.some((f) => isTypo(t, f)) ? 'close' : 'miss';
}
