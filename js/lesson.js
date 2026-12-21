// Daily lesson plan: a proportional time budget → which cards, new items, pattern, story segment
// and replies to show today. Pure functions: everything comes in as arguments, a serializable
// plan comes out (ids only), so a lesson can resume after iOS kills the page.

import { planReview, planRetests, newItemCap, reviewMinutes, cardSec, EST_SEC, LIGHT_DAY_MINUTES } from './queue.js';
import { comebackState, MODES, modeMinutes } from './modes.js';
import { studyDaysFor, unitItems, unitReplies, unitAfter } from './catalog.js';
import { daysBetween } from './stats.js';

export const POINTS = { review: 1, newItem: 2, reply: 5, excellent: 8, listen: 4 };
export const COMEBACK_DAYS = 3;
const NEW_ITEM_SEC = 45;
const PATTERN_SEC = 120;

/** Minutes per step (PLAN §5.1). Other totals scale from the 25-minute row. */
const BUDGETS = {
  20: { review: 6, new: 3, pattern: 2, listen: 4, reply: 5 },
  25: { review: 7, new: 5, pattern: 2, listen: 5, reply: 6 },
  30: { review: 8, new: 6, pattern: 3, listen: 6, reply: 7 },
};
const LIGHT_BUDGET = { review: 5, new: 2, reply: 5 };

export function stepBudget(minutes, light = false) {
  if (light) return LIGHT_BUDGET;
  if (BUDGETS[minutes]) return BUDGETS[minutes];
  const scale = minutes / 25;
  return Object.fromEntries(Object.entries(BUDGETS[25]).map(([k, v]) => [k, Math.max(1, Math.round(v * scale))]));
}

/** Short replies per day (retests are extra, ≤2). */
export const replySlots = (minutes, light) => (light ? 2 : minutes >= 25 ? 4 : 3);

/** Own sentences: for two new chunks at 20 min, for every new chunk at 25+. */
export const ownSentenceCount = (minutes, newCount) => (minutes >= 25 ? newCount : Math.min(2, newCount));

/** Pattern of the day: patterns are spread evenly over the unit's study days. */
export function patternForDay(unit, day, totalDays) {
  const ids = unit.patternIds ?? [];
  if (!ids.length) return null;
  return ids[Math.min(ids.length - 1, Math.floor(((day - 1) * ids.length) / Math.max(1, totalDays)))];
}

const WEIGHT = { message: 2 };

/** Next unanswered replies that fit the slots; a message takes two slots and is skipped on light days. */
export function pickReplies(replies, doneIds, slots, light) {
  const picked = [];
  let used = 0;
  for (const r of replies) {
    if (doneIds.includes(r.id) || (light && r.format === 'message')) continue;
    const w = WEIGHT[r.format] ?? 1;
    if (used + w > slots && picked.length) break;
    picked.push(r.id);
    used += w;
  }
  return picked;
}

/** First `cap` unit chunks that have no card yet. */
export function pickNewItems(items, cardIds, cap) {
  return items.filter((i) => !cardIds.has(`item:${i.id}`)).slice(0, cap).map((i) => i.id);
}

/** Unit day number for today: counts a new day only when the mode advances and it is not a light day. */
export function unitDayFor(profile, today, advances) {
  if (profile.unitDayDate === today) return Math.max(1, profile.unitDay);
  return Math.max(1, profile.unitDay + (advances ? 1 : 0));
}

/**
 * Comeback keeps going for a few days after the backlog fits, so new items stay at 1 then 2.
 * Returns { since, state } — save `since` in the profile.
 */
export function comebackStatus({ since, active, today }) {
  const keep = since && daysBetween(since, today) < COMEBACK_DAYS;
  const start = active ? (since ?? today) : keep ? since : null;
  return { since: start, state: comebackState(start, Boolean(start), today) };
}

function storySegment(catalog, unit, unitDay) {
  const story = catalog.storyById.get(unit.storyId);
  const segs = story?.segments ?? [];
  return segs.length ? { storyId: story.id, segIdx: (unitDay - 1) % segs.length } : null;
}

const estimateSec = (plan, reviewSecs, pace) =>
  reviewSecs + plan.newIds.length * NEW_ITEM_SEC + (plan.patternId ? PATTERN_SEC : 0)
  + (plan.listen ? plan.budget.listen * 60 : 0)
  + plan.replyIds.length * (pace?.secPerReply ?? EST_SEC.reply) + plan.retestIds.length * 60;

/** Steps with something to do, in lesson order. */
export function stepsOf(plan) {
  const has = { review: plan.reviewIds.length, new: plan.newIds.length, pattern: plan.patternId, listen: plan.listen,
    reply: plan.replyIds.length + plan.retestIds.length };
  return ['review', 'new', 'pattern', 'listen', 'reply'].filter((s) => has[s]);
}

/**
 * Builds today's plan. `light` = the light-day button; Ramadan/travel modes force light minutes.
 * Returns null when the mode is "pause".
 */
export function buildPlan({ catalog, unit, profile, minutes, light = false, cards, doneReplyIds, comeback = null,
  strengthen = false, today }) {
  const mode = MODES[profile.mode] ? profile.mode : 'normal';
  if (mode === 'pause') return null;
  const isLight = light || MODES[mode].minutes != null;
  const planMinutes = isLight ? Math.min(LIGHT_DAY_MINUTES, minutes) : modeMinutes(mode, minutes);
  const budget = stepBudget(planMinutes, isLight);
  const advances = MODES[mode].advance && !isLight && !strengthen;
  const unitDay = unitDayFor(profile, today, advances);
  const review = planReview(cards, { today, minutes: isLight ? budget.review : reviewMinutes(planMinutes), pace: profile.pace });
  const cap = strengthen || unit.type === 'review' ? 0
    : newItemCap({ dailyMinutes: minutes, light: isLight, mode, reviewsOverflow: review.hasMore && !comeback, comeback });
  const newIds = pickNewItems(unitItems(catalog, unit), new Set(cards.map((c) => c.id)), cap);
  const plan = {
    minutes: planMinutes, light: isLight, mode, strengthen, advances, comeback: Boolean(comeback),
    unitId: unit.id, unitDay, budget,
    reviewIds: review.cards.map((c) => c.id),
    newIds, ownCount: ownSentenceCount(planMinutes, newIds.length),
    patternId: isLight ? null : patternForDay(unit, unitDay, studyDaysFor(unit, planMinutes)),
    listen: isLight ? null : storySegment(catalog, unit, unitDay),
    replyIds: pickReplies(unitReplies(catalog, unit), doneReplyIds, replySlots(planMinutes, isLight), isLight),
    retestIds: isLight ? [] : planRetests(cards, today).map((c) => c.id),
  };
  const reviewSecs = review.cards.reduce((sum, c) => sum + cardSec(c, profile.pace), 0);
  const estMin = Math.max(1, Math.round(estimateSec(plan, reviewSecs, profile.pace) / 60));
  return { ...plan, steps: stepsOf(plan), estMin };
}

/**
 * Profile changes after a finished lesson: records the unit day and moves to the next unit when
 * the unit's days are done and every chunk has been taught. `taughtIds` = item ids with a card.
 */
export function afterLesson({ plan, catalog, profile, taughtIds, today }) {
  const unit = catalog.unitById.get(plan.unitId);
  const patch = { unitDay: plan.unitDay, unitDayDate: today, strengthen: false };
  const remaining = unitItems(catalog, unit).filter((i) => !taughtIds.has(i.id)).length;
  const next = unitAfter(catalog, unit.id);
  const finished = plan.advances && plan.unitDay >= studyDaysFor(unit, profile.dailyMinutes) && remaining === 0;
  if (finished && next) Object.assign(patch, { currentUnit: next.id, unitDay: 0, unitDayDate: null, contentPhase: next.phaseKey });
  return patch;
}

/** The nearest earlier teaching unit (type "unit"), whose check comes on day 3 of the current one. */
export function previousCheckUnit(catalog, unitId) {
  let at = catalog.units.findIndex((u) => u.id === unitId) - 1;
  while (at >= 0 && catalog.units[at].type !== 'unit') at--;
  return at >= 0 ? catalog.units[at] : null;
}

/** n drills for the day, rotating through the pattern's drills so each day brings different ones. */
export function pickDrills(drills, day, n) {
  if (!drills.length) return [];
  const count = Math.min(n, drills.length);
  return Array.from({ length: count }, (_, i) => drills[(((day - 1) * n) + i) % drills.length]);
}
