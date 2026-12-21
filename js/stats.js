// Study-day statistics: local-date helpers, week counts, weekly streak, welcome-back.
// Pure functions only (no DOM, no storage) so they run under node:test.

export const WEEK_GOAL = 4;        // default: a week counts for the streak with ≥4 study days (4 or 5)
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
 * Consecutive weeks with ≥goal study days, ending at the current week (goal 4 or 5).
 * The current week only adds once it reaches the goal; while in progress it never breaks
 * the streak. A protected week (Ramadan / travel / pause) neither adds nor breaks.
 */
export function weekStreak(history, todayKey, { goal = WEEK_GOAL, protectedWeeks = [] } = {}) {
  const skip = (week) => protectedWeeks.includes(week);
  let streak = daysThisWeek(history, todayKey) >= goal ? 1 : 0;
  let week = addDays(weekStartKey(todayKey), -7);
  while (skip(week) || daysThisWeek(history, week) >= goal) {
    if (!skip(week)) streak++;
    week = addDays(week, -7);
    if (week < '2000-01-01') break;
  }
  return streak;
}

/** Number of distinct weeks with at least one study day (shown beside the best streak). */
export function studyWeeks(history) {
  return new Set(Object.keys(history ?? {}).map(weekStartKey)).size;
}

/** Arabic plural of "N weeks in a row": 1, 2, 3–10, 11+. */
export function weeksInRow(n) {
  if (n === 1) return 'أسبوع واحد متتالي';
  if (n === 2) return 'أسبوعين متتاليين';
  return n <= 10 ? `${n} أسابيع متتالية` : `${n} أسبوعاً متتالياً`;
}

/** Arabic streak line that never shows a bare 0: falls back to best streak + study weeks. */
export function streakText(stats) {
  if (stats.weekStreak > 0) return weeksInRow(stats.weekStreak);
  if (stats.bestWeekStreak > 0 || stats.studyWeeks > 0) {
    return `أفضل سلسلة — محفوظة: ${stats.bestWeekStreak} · أسابيع الدراسة: ${stats.studyWeeks}`;
  }
  return 'ابدأ أسبوعك الأول';
}

/** Arabic "welcome back" line after a gap, or null. No blame, nothing lost. */
export function welcomeBack(lastStudyDate, todayKey) {
  if (!lastStudyDate) return null;
  if (daysBetween(lastStudyDate, todayKey) < WELCOME_BACK_GAP) return null;
  return 'حيّاك من جديد! ما ضاع شي — نكمل من مكانك.';
}

export function emptyStats() {
  return { id: 'main', weekStreak: 0, bestWeekStreak: 0, daysThisWeek: 0, totalDays: 0,
    lastStudyDate: null, points: 0, history: {}, studyWeeks: 0, protectedWeeks: [] };
}

/** Returns a new Stats object with `todayKey` recorded as a study day. */
export function markStudied(stats, todayKey, entry = {}, goal = WEEK_GOAL) {
  const history = { ...stats.history };
  const isNewDay = !history[todayKey];
  history[todayKey] = { minutes: 0, points: 0, reviews: 0, replies: 0, listenMinutes: 0,
    light: false, ...history[todayKey], ...entry };
  const streak = weekStreak(history, todayKey, { goal, protectedWeeks: stats.protectedWeeks });
  return {
    ...stats,
    history,
    totalDays: stats.totalDays + (isNewDay ? 1 : 0),
    lastStudyDate: todayKey,
    daysThisWeek: daysThisWeek(history, todayKey),
    studyWeeks: studyWeeks(history),
    weekStreak: streak,
    bestWeekStreak: Math.max(stats.bestWeekStreak, streak),
  };
}
