// Study-day statistics: local-date helpers, week counts, weekly streak, welcome-back.
// Pure functions only (no DOM, no storage) so they run under node:test.

export const WEEK_GOAL = 5;        // a week counts for the streak with ≥5 study days
export const WEEK_START = 0;       // 0 = Sunday (Gulf work week)
export const WELCOME_BACK_GAP = 3; // days since last study that trigger "welcome back"

const pad = (n) => String(n).padStart(2, '0');

/** 'YYYY-MM-DD' in the device's local time zone. */
export function dateKey(date = new Date()) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

/** Local-midnight Date for a 'YYYY-MM-DD' key. */
export function parseKey(key) {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function addDays(key, n) {
  const d = parseKey(key);
  d.setDate(d.getDate() + n);
  return dateKey(d);
}

/** Whole calendar days from key a to key b (DST-safe). */
export function daysBetween(a, b) {
  const utc = (k) => { const [y, m, d] = k.split('-').map(Number); return Date.UTC(y, m - 1, d); };
  return Math.round((utc(b) - utc(a)) / 86400000);
}

export function weekStartKey(key) {
  const offset = (parseKey(key).getDay() - WEEK_START + 7) % 7;
  return addDays(key, -offset);
}

/** The 7 date keys of the week containing `key`, first day first. */
export function weekDays(key) {
  const start = weekStartKey(key);
  return Array.from({ length: 7 }, (_, i) => addDays(start, i));
}

const studied = (history, key) => Boolean(history && history[key]);

export function daysThisWeek(history, todayKey) {
  return weekDays(todayKey).filter((k) => studied(history, k)).length;
}

/**
 * Consecutive weeks with ≥WEEK_GOAL study days, ending at the current week.
 * The current week only adds to the streak once it reaches the goal; while it is
 * still in progress it never breaks the streak.
 */
export function weekStreak(history, todayKey) {
  let streak = daysThisWeek(history, todayKey) >= WEEK_GOAL ? 1 : 0;
  let week = addDays(weekStartKey(todayKey), -7);
  while (daysThisWeek(history, week) >= WEEK_GOAL) {
    streak++;
    week = addDays(week, -7);
  }
  return streak;
}

/** Arabic "welcome back" line after a gap, or null. No blame, nothing lost. */
export function welcomeBack(lastStudyDate, todayKey) {
  if (!lastStudyDate) return null;
  if (daysBetween(lastStudyDate, todayKey) < WELCOME_BACK_GAP) return null;
  return 'حيّاك من جديد! ما ضاع شي — نكمل من مكانك.';
}

export function emptyStats() {
  return { id: 'main', weekStreak: 0, bestWeekStreak: 0, daysThisWeek: 0, totalDays: 0,
    lastStudyDate: null, points: 0, history: {} };
}

/** Returns a new Stats object with `todayKey` recorded as a study day. */
export function markStudied(stats, todayKey, entry = {}) {
  const history = { ...stats.history };
  const isNewDay = !history[todayKey];
  history[todayKey] = { minutes: 0, points: 0, reviews: 0, replies: 0, listenMinutes: 0,
    light: false, ...history[todayKey], ...entry };
  const streak = weekStreak(history, todayKey);
  return {
    ...stats,
    history,
    totalDays: stats.totalDays + (isNewDay ? 1 : 0),
    lastStudyDate: todayKey,
    daysThisWeek: daysThisWeek(history, todayKey),
    weekStreak: streak,
    bestWeekStreak: Math.max(stats.bestWeekStreak, streak),
  };
}
