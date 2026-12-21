// Week-1 calibration offers, resized-plan offer, and the "then vs now" schedule.
// All of these are offers: nothing changes unless the learner says yes.

import { daysBetween } from './stats.js';

export const CALIBRATION_REPLIES = 6;
export const THEN_NOW_EVERY_DAYS = 14;

/** After the first 6 replies: ≥85% first-attempt success → offer advance; <50% → offer back. */
export function calibrationOffer(attempts, alreadyOffered = false) {
  if (alreadyOffered) return null;
  const first = attempts.filter((a) => a.kind === 'reply').sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, CALIBRATION_REPLIES);
  if (first.length < CALIBRATION_REPLIES) return null;
  const rate = first.filter((a) => a.ok1).length / first.length;
  if (rate >= 0.85) return { kind: 'advance', text: 'ردودك الأولى ممتازة. نتقدّم وحدة؟' };
  if (rate < 0.5) return { kind: 'back', text: 'الردود الأولى كانت صعبة شوي. نرجع وحدة ونثبّت؟' };
  return null;
}

const sum = (logs, f) => logs.reduce((s, l) => s + f(l), 0);

/** Measured pace (seconds per card / per reply) from the learning log; null until there is data. */
export function measurePace(logs) {
  const cards = sum(logs, (l) => l.cards);
  const replies = sum(logs, (l) => l.replies);
  const cardSec = sum(logs, (l) => l.stepSec.review ?? 0);
  const replySec = sum(logs, (l) => l.stepSec.reply ?? 0);
  return {
    secPerCard: cards >= 10 ? Math.round(cardSec / cards) : null,
    secPerReply: replies >= 3 ? Math.round(replySec / replies) : null,
  };
}

const totalSec = (log) => Object.values(log.stepSec).reduce((a, b) => a + b, 0);
const roundTo5 = (min) => Math.round(min / 5) * 5;

/**
 * After week 1 (≥5 logged days spanning ≥7 days): if real lesson time is ≥20% off the chosen
 * minutes, offer a resized plan (20–30 only; no 15-min option). Otherwise null.
 */
export function planOffer(logs, dailyMinutes, alreadyOffered = false) {
  if (alreadyOffered || logs.length < 5) return null;
  const dates = logs.map((l) => l.date).sort();
  if (daysBetween(dates[0], dates.at(-1)) < 6) return null;
  const full = logs.filter((l) => totalSec(l) >= 15 * 60);
  if (!full.length) return null;
  const avg = sum(full, totalSec) / full.length / 60;
  const target = Math.min(30, Math.max(20, roundTo5(avg)));
  if (target === dailyMinutes || Math.abs(avg - dailyMinutes) / dailyMinutes < 0.2) return null;
  return { minutes: target, text: `وقتك الفعلي ~${Math.round(avg)} دقيقة. نعدّل الخطة إلى ${target} دقيقة؟` };
}

/** "Then vs now": first in week 2 (7+ days after the start), then every 14 days. */
export function thenNowDue(startKey, lastShownKey, today) {
  if (!startKey || daysBetween(startKey, today) < 7) return false;
  return !lastShownKey || daysBetween(lastShownKey, today) >= THEN_NOW_EVERY_DAYS;
}

/** Earliest and latest attempt of the same anchor reply (≥7 days apart), shown without a score. */
export function pickThenNow(attempts, anchorReplyIds) {
  for (const id of anchorReplyIds) {
    const list = attempts.filter((a) => a.replyId === id && a.kind === 'reply').sort((a, b) => a.date.localeCompare(b.date));
    if (list.length >= 2 && daysBetween(list[0].date, list.at(-1).date) >= 7) {
      return { replyId: id, then: list[0], now: list.at(-1) };
    }
  }
  return null;
}

/** An anchor reply last answered ≥7 days ago: the learner can answer it again for "then vs now". */
export function anchorToRepeat(attempts, anchorIds, today) {
  return anchorIds.find((id) => {
    const last = attempts.filter((a) => a.replyId === id && a.kind === 'reply').map((a) => a.date).sort().at(-1);
    return last && daysBetween(last, today) >= 7;
  }) ?? null;
}
