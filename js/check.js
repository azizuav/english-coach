// Unit check (soft gate): 10 chunks Arabic → English + the unit's check replies, auto-scored.
// Under 60% means one "يوم تثبيت" (no new items) — it never locks anything.

export const CHECK_CHUNKS = 10;
export const PASS_RATIO = 0.6;

/** n items spread evenly over the unit (so early and late chunks are both tested). */
export function pickCheckItems(items, n = CHECK_CHUNKS) {
  if (items.length <= n) return items;
  return Array.from({ length: n }, (_, i) => items[Math.floor((i * items.length) / n)]);
}

/** 'exact' and 'close' (a typo) count as right. */
export const chunkPassed = (kind) => kind === 'exact' || kind === 'close';

/** Share of right answers over chunk answers and reply results (booleans). */
export function scoreCheck(chunkResults, replyResults) {
  const all = [...chunkResults, ...replyResults];
  return all.length ? all.filter(Boolean).length / all.length : 1;
}

/** The unit's check replies, in the order listed; unknown or missing ids are skipped. */
export const checkReplies = (unit, replyById) => (unit?.checkReplyIds ?? []).map((id) => replyById.get(id)).filter(Boolean);

/** Check steps: the chunk items first, then the replies. Empty when the unit has nothing to check. */
export const checkSteps = (items, replies) => [...items.map((item) => ({ item })), ...replies.map((reply) => ({ reply }))];

/** Share of key chunks a reply must use (loosely) to pass the check when no trap hit. */
export const REPLY_CHUNK_RATIO = 0.6;

/** A check reply passes with no trap, long enough, and ≥60% of its key chunks used (word order within a small window). */
export function replyPassed(res, text, keyChunks, usesLoosely) {
  if (res.status !== 'ok' || res.trap || res.tooShort) return false;
  if (!keyChunks.length) return res.ok;
  return keyChunks.filter((c) => usesLoosely(text, c)).length / keyChunks.length >= REPLY_CHUNK_RATIO;
}

export const needsStrengthen = (score) => score < PASS_RATIO;

/** Due on day 3 of the next unit, once, for the nearest earlier teaching unit. */
export function checkDue({ prevUnit, unitDay, studiedToday, checks }) {
  if (!prevUnit) return false;
  const today = unitDay + (studiedToday ? 0 : 1);
  return today >= 3 && !checks.some((c) => c.kind === 'unit' && c.unitId === prevUnit.id);
}

export const checkRecord = ({ unitId, date, score, parts }) =>
  ({ id: `unit:${unitId}:${date}`, kind: 'unit', unitId, date, score, parts });
