// Today's review queue, budgeted in minutes (never a due count), and the new-item cap.
// Pure functions: take cards/profile, return what to show.

import { dateKey, daysBetween } from './stats.js';

export const DAY_ROLLOVER_HOUR = 4;
export const FLASHCARD_CAP = 60;
export const LIGHT_DAY_MINUTES = 12;
export const FLASH_KINDS = ['item', 'drill', 'sentence'];

/** Estimated seconds per card kind (replaced by measured pace once known). */
export const EST_SEC = { item: 15, drill: 25, sentence: 30, fix: 40, reply: 120 };

/** Study day key: the day changes at 04:00, not midnight. */
export function studyDay(now = new Date()) {
  return dateKey(new Date(now.getTime() - DAY_ROLLOVER_HOUR * 3600000));
}

/** Minutes of the review step: 6 at 20, 7 at 25, 8 at 30 (proportional ≈28%). */
export const reviewMinutes = (dailyMinutes) => Math.round(dailyMinutes * 0.28);

export function cardSec(card, pace = {}) {
  const measured = FLASH_KINDS.includes(card.kind) ? pace?.secPerCard : null;
  return measured ?? EST_SEC[card.kind] ?? EST_SEC.item;
}

/** Higher = closer to being forgotten: days overdue ÷ interval. */
export function risk(card, today) {
  return Math.max(0, daysBetween(card.due, today)) / Math.max(1, card.interval);
}

const dueCards = (cards, today) => cards.filter((c) => c.due <= today);
const byRisk = (today) => (a, b) => risk(b, today) - risk(a, today) || a.due.localeCompare(b.due);

/** Seconds of flashcard review that are due today (never shown to the learner). */
export function backlogSec(cards, today, pace) {
  return dueCards(cards, today).filter((c) => FLASH_KINDS.includes(c.kind))
    .reduce((sum, c) => sum + cardSec(c, pace), 0);
}

export const backlogTooBig = (cards, today, minutes, pace) =>
  backlogSec(cards, today, pace) > 2 * minutes * 60;

/**
 * Review step: flashcards (≤60) by risk until the minutes are used, plus ≤1 "fix the sentence"
 * card. Unpicked due cards stay due. Returns { cards, hasMore } — never a count.
 */
export function planReview(cards, { today, minutes, pace }) {
  const due = dueCards(cards, today).sort(byRisk(today));
  const picked = [];
  let used = 0;
  let flash = 0;
  let fix = 0;
  let hasMore = false;
  for (const card of due) {
    if (card.kind === 'reply') continue;
    const isFlash = FLASH_KINDS.includes(card.kind);
    const sec = cardSec(card, pace);
    const fits = used + sec <= minutes * 60 && (!isFlash || flash < FLASHCARD_CAP) && (isFlash || fix < 1);
    if (!fits) { hasMore = true; continue; }
    picked.push(card);
    used += sec;
    if (isFlash) flash++; else fix++;
  }
  return { cards: picked, hasMore };
}

/** Reply re-tests live in the reply step: ≤2 due per day, most at risk first. */
export function planRetests(cards, today) {
  return dueCards(cards, today).filter((c) => c.kind === 'reply').sort(byRisk(today)).slice(0, 2);
}

/** New items ≈ 5 at 20 min rising to 8 at 25+ (linear in between, never below 1). */
export const baseNewCap = (dailyMinutes) => Math.max(1, Math.min(8, Math.round(5 + (dailyMinutes - 20) * 0.6)));

/**
 * New-item cap for today. 0 when due reviews don't all fit (reviews first) or when paused;
 * ≤2 on light days and in Ramadan/travel mode; comeback: 1 on the first day, then 2.
 */
export function newItemCap({ dailyMinutes, light = false, mode = 'normal', reviewsOverflow = false,
  comeback = null }) {
  if (reviewsOverflow || mode === 'pause') return 0;
  let cap = baseNewCap(dailyMinutes);
  if (light || mode !== 'normal') cap = Math.min(cap, 2);
  if (comeback) cap = Math.min(cap, comeback.firstDay ? 1 : 2);
  return cap;
}
