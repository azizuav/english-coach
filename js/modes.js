// Comeback mode (after a gap) and Ramadan / travel / pause modes. Modes are offered, never automatic.

import { daysBetween, weekStartKey, parseKey } from './stats.js';
import { backlogTooBig, LIGHT_DAY_MINUTES } from './queue.js';

export const COMEBACK_GAP_DAYS = 5;

/** Comeback: ≥5 days away, or the due backlog is more than 2× the review minutes. */
export function isComeback({ lastStudyDate, today, cards, reviewMin, pace }) {
  if (lastStudyDate && daysBetween(lastStudyDate, today) >= COMEBACK_GAP_DAYS) return true;
  return backlogTooBig(cards, today, reviewMin, pace);
}

/** { firstDay } while comeback is active (it starts on `since`); null otherwise. */
export const comebackState = (since, active, today) =>
  active && since ? { firstDay: since === today } : null;

/** What each mode does to the lesson. Streak is always protected outside "normal". */
export const MODES = {
  normal: { label: 'عادي', minutes: null, maxNew: null, advance: true, protect: false },
  ramadan: { label: 'رمضان', minutes: LIGHT_DAY_MINUTES, maxNew: 2, advance: false, protect: true },
  travel: { label: 'سفر', minutes: LIGHT_DAY_MINUTES, maxNew: 2, advance: false, protect: true },
  pause: { label: 'إيقاف', minutes: 0, maxNew: 0, advance: false, protect: true },
};

/** Minutes for today given the chosen minutes and the mode. */
export function modeMinutes(mode, dailyMinutes) {
  const fixed = MODES[mode]?.minutes;
  return fixed == null ? dailyMinutes : Math.min(fixed, dailyMinutes);
}

/** Hijri { year, month } from Intl (islamic-umalqura); null if the browser lacks the calendar. */
export function hijriDate(date) {
  try {
    const parts = new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', { year: 'numeric', month: 'numeric', day: 'numeric' })
      .formatToParts(date);
    const get = (t) => Number(parts.find((p) => p.type === t)?.value);
    const year = get('year');
    const month = get('month');
    return year && month ? { year, month } : null;
  } catch {
    return null;
  }
}

/** Shawwal … Rabi' I: Ramadan is over (before Ramadan, manually chosen Ramadan mode must stay). */
const afterRamadan = (hijri) => Boolean(hijri) && (hijri.month >= 10 || hijri.month <= 3);

/**
 * The mode change to offer today, or null. `offers.mode` holds the Hijri year already offered
 * (or dismissed), so the question never repeats. Returns { mode, text, offerKey }.
 */
export function modeOffer({ mode, today, offers = {} }) {
  const hijri = hijriDate(parseKey(today));
  const inRamadan = hijri?.month === 9;
  const key = hijri ? `ramadan-${hijri.year}` : null;
  if (mode === 'normal' && inRamadan && offers.mode !== key) {
    return { mode: 'ramadan', offerKey: key, text: 'رمضان مبارك! نخفّف الدرس لـ ~12 دقيقة ونحمي سلسلتك؟' };
  }
  if (mode === 'ramadan' && afterRamadan(hijri)) {
    return { mode: 'normal', offerKey: null, text: 'انتهى رمضان. نرجع للدرس العادي؟' };
  }
  return null;
}

/** Adds the current week to protectedWeeks when a protecting mode is active. */
export function protectWeek(protectedWeeks = [], mode, today) {
  const week = weekStartKey(today);
  return MODES[mode]?.protect && !protectedWeeks.includes(week) ? [...protectedWeeks, week] : protectedWeeks;
}
