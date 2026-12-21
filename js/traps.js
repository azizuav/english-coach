// Error traps: regexes (flag i, run on normalized text) for typical Arab-learner mistakes.
// A hit shows the wrong words + a short Arabic tip — never the corrected form.

import { clauses, phrases, tokens, hasArabic, MAX_AMBER } from './match.js';

export const TRAP_PREFIX = 'قريب! ';

const cache = new Map();
export function compileTrap(trap) {
  if (!cache.has(trap.id)) cache.set(trap.id, new RegExp(trap.pattern, 'i'));
  return cache.get(trap.id);
}

/** Both levels: sentence clauses (keeps "Because X, so Y" and "Yesterday, we…") and comma phrases (anchors after a comma). */
export const trapClauses = (text) => [...new Set([...clauses(text), ...phrases(text)])];

const QUESTION_AUX = /\b(?:did|do|does|will|would|can|could|should|must|have|has|had|am|is|are|was|were|shall)\s+$/i;
const SUBJECT_START = /^(?:i|you|he|she|it|we|they)\b/i;
const PAST_TIME = /\b(?:yesterday|last|ago)\b/i;

/**
 * First match of a trap in one clause, or null. A time-phrase match whose subject comes right after a
 * question auxiliary ("Did you watch the match last night?") is an inverted question, not a tense error:
 * that subject is masked and the search goes on. Other matches are never changed ("Do you thing so?").
 */
export function clauseMatch(re, clause) {
  let text = clause;
  for (let n = 0; n < 8; n++) {
    const m = re.exec(text);
    if (!m) return null;
    const subject = SUBJECT_START.exec(m[0]);
    if (!subject || !PAST_TIME.test(m[0]) || !QUESTION_AUX.test(text.slice(0, m.index))) return m;
    text = `${text.slice(0, m.index)}${'_'.repeat(subject[0].length)}${text.slice(m.index + subject[0].length)}`;
  }
  return null;
}

/** True when the trap matches anywhere in the text, at either clause level. */
export const textHits = (re, text) => trapClauses(text).some((c) => clauseMatch(re, c));

/**
 * Traps allowed for this reply: its own trapIds/localTraps first, then shared traps whose
 * unit has already been taught (fromUnit rank ≤ current rank).
 */
export function eligibleTraps(sharedTraps, reply, { currentRank, rankOf }) {
  const own = (reply.trapIds ?? []).map((id) => sharedTraps.find((t) => t.id === id)).filter(Boolean);
  const local = reply.localTraps ?? [];
  const shared = sharedTraps.filter((t) => !own.includes(t) && rankOf(t.fromUnit) <= currentRank);
  return [...own, ...local, ...shared];
}

/**
 * First trap that matches (at most one per attempt), or null.
 * Spelling traps (typedOnly) are skipped for dictated text; Arabic script is never graded.
 * Returns { id, tip_ar, words } where `words` are the last ≤2 matched tokens (the lead-in word is context, not the mistake).
 */
export function findTrap(text, traps, { typed = true } = {}) {
  if (hasArabic(text)) return null;
  const parts = trapClauses(text);
  for (const trap of traps) {
    if (trap.typedOnly && !typed) continue;
    const re = compileTrap(trap);
    for (const clause of parts) {
      const m = clauseMatch(re, clause);
      if (m && m[0]) return { id: trap.id, tip_ar: TRAP_PREFIX + trap.tip_ar, words: tokens(m[0]).slice(-MAX_AMBER) };
    }
  }
  return null;
}

/** Hint for the optional second attempt: the trap tip first, then missing key chunks. */
export const buildHint = (trap, missingChunkIds) => ({ trap, missing: missingChunkIds });

/** A trap hit twice (counts = log trapHits totals) earns one "fix the sentence" card. */
export const trapsNeedingFix = (counts, alreadyHave = []) =>
  Object.entries(counts).filter(([id, n]) => n >= 2 && !alreadyHave.includes(id)).map(([id]) => id);
