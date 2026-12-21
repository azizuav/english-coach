// Reply attempts: evaluation (matcher + one trap), points, and the retest card a reply leaves behind.
// Pure functions; the screen decides what to show.

import { compareReply, tokens } from './match.js';
import { findTrap, eligibleTraps } from './traps.js';
import { newCard } from './srs.js';
import { addDays } from './stats.js';
import { POINTS } from './lesson.js';
import { resolveReply } from './catalog.js';

/** Traps allowed for this reply: its own, then shared ones whose unit has been taught. */
export function trapsFor(catalog, reply, currentUnitId) {
  return eligibleTraps(catalog.traps, reply, { currentRank: catalog.rankOf(currentUnitId), rankOf: catalog.rankOf });
}

/**
 * Evaluates one attempt. `typed` = false for dictated text (spelling traps are skipped).
 * → { status: 'arabic' | 'empty' } or { status: 'ok', ok, trap, missing[], diff, tooShort }
 */
export function evaluateAttempt({ text, reply, catalog, unitId, typed = true }) {
  const resolved = resolveReply(catalog, reply);
  if (!tokens(text).length && !/[\u0600-\u06FF]/.test(text)) return { status: 'empty' };
  const trap = findTrap(text, trapsFor(catalog, reply, unitId), { typed });
  const cmp = compareReply(text, resolved, { trapWords: trap?.words ?? [] });
  if (cmp.status === 'arabic') return { status: 'arabic' };
  const tooShort = Boolean(reply.minWords) && tokens(text).length < reply.minWords;
  return { status: 'ok', ok: cmp.ok && !trap && !tooShort, trap, missing: cmp.missing, diff: cmp.diff, tooShort };
}

/** Points for a finished reply: nothing if the model was seen first, "excellent" only on attempt 1. */
export function replyPoints({ modelFirst, ok1 }) {
  if (modelFirst) return 0;
  return ok1 ? POINTS.excellent : POINTS.reply;
}

/** The retest card a first attempt leaves: 7 days if it went well, sooner if weak. */
export function retestCard(replyId, { ok1, modelFirst }, today) {
  const days = modelFirst ? 1 : ok1 ? 7 : 3;
  return { ...newCard(replyId, 'reply', today), interval: days, reps: 1, due: addDays(today, days) };
}

export const retestGrade = (ok) => (ok ? 'good' : 'again');

/** The stored Attempt (PLAN §7). */
export function attemptRecord({ reply, date, text1 = '', text2 = null, hintShown = false, durationSec = 0, kind = 'reply',
  modelFirst = false, trapHits = [], ok1 = false, typed = true, now = Date.now() }) {
  return { id: `${reply.id}:${now}`, replyId: reply.id, date, text1, hintShown, text2, durationSec: Math.round(durationSec),
    kind, input: typed ? 'typed' : 'dictated', modelSeenFirst: modelFirst, trapHits, ok1 };
}

/** Prompt of a reply: Arabic situation or English question. */
export const replyPrompt = (reply) => (reply.prompt_ar
  ? { text: reply.prompt_ar, lang: 'ar' } : { text: reply.prompt_en, lang: 'en' });
