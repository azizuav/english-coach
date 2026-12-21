// Spaced repetition: simplified SM-2 with four grades. Pure functions, no storage.
// Rule: a correct recall never gets a shorter interval than the card already had.

import { addDays, daysBetween } from './stats.js';

export const GRADES = ['again', 'hard', 'good', 'easy'];
export const GRADE_LABELS = { again: 'نسيت', hard: 'صعب', good: 'تمام', easy: 'سهل' };

const START_EASE = 2.5;
const MIN_EASE = 1.3;
export const MATURE_DAYS = 21;
export const YOUNG_REVIEWS = 3;

export function newCard(refId, kind, today) {
  return { id: `${kind}:${refId}`, refId, kind, due: today, interval: 0, ease: START_EASE, reps: 0,
    lapses: 0, lastGrade: null, lastReview: null, firstSeen: today, encounters: 0, typedFirst: true };
}

const rank = (grade) => GRADES.indexOf(grade);

/** Days since the last review (0 if never reviewed or reviewed early). */
export function elapsedDays(card, today) {
  return card.lastReview ? Math.max(0, daysBetween(card.lastReview, today)) : 0;
}

function nextInterval(card, grade, base) {
  if (grade === 'hard') return Math.round(base * 1.2);
  if (card.reps === 0) return grade === 'easy' ? 4 : 1;
  if (card.reps === 1) return grade === 'easy' ? 6 : 3;
  return Math.round(base * card.ease * (grade === 'easy' ? 1.3 : 1));
}

const EASE_DELTA = { again: -0.2, hard: -0.15, good: 0, easy: 0.15 };

/**
 * Returns the card after one review. For an overdue card the base is the real elapsed time
 * (so a card recalled after a long gap earns a longer interval), never less than before.
 */
export function gradeCard(card, grade, today) {
  const ease = Math.max(MIN_EASE, card.ease + EASE_DELTA[grade]);
  const common = { ...card, ease, lastGrade: grade, lastReview: today, due: today };
  if (grade === 'again') {
    return { ...common, interval: 1, reps: 0, lapses: card.lapses + 1, due: addDays(today, 1) };
  }
  const base = Math.max(card.interval, elapsedDays(card, today));
  const interval = Math.max(card.interval + 1, nextInterval(card, grade, base));
  return { ...common, interval, reps: card.reps + 1, due: addDays(today, interval) };
}

/** Young cards are typed first (first 3 reviews, or interval < 21 days). */
export const isYoung = (card) => card.reps < YOUNG_REVIEWS || card.interval < MATURE_DAYS;

/** Matcher result → suggested grade. */
export function suggestGrade(kind) {
  return { exact: 'good', close: 'hard', miss: 'again' }[kind] ?? 'again';
}

/**
 * The learner may lower the suggested grade, never raise a miss. A clean answer may be
 * marked "easy".
 */
export function allowedGrade(suggested, chosen) {
  if (suggested === 'again') return 'again';
  const ceiling = suggested === 'good' ? 'easy' : suggested;
  return rank(chosen) > rank(ceiling) ? ceiling : chosen;
}

/** Model answer shown before any attempt: scheduled as Again, no points. */
export const modelFirstGrade = () => ({ grade: 'again', points: 0 });

export const isDue = (card, today) => card.due <= today;
