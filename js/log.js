// Learning log (PLAN §7 Log): one record per study day, kept in the backup export.
// Pure updaters return a new log; save/load use the "log" store.

import { get, put } from './db.js';

export const STEP_CAP_SEC = 300; // one visible stretch of a step counts at most this much

export const emptyLog = (date) => ({ date, stepSec: {}, cards: 0, replies: 0, hints: 0, modelFirst: 0,
  trapHits: {}, firstOk: 0, firstN: 0, secondOk: 0, secondN: 0, retestOk: 0, retestN: 0 });

const add = (log, patch) => ({ ...log, ...patch });

export function addStepTime(log, step, sec) {
  const capped = Math.min(Math.max(0, sec), STEP_CAP_SEC);
  return add(log, { stepSec: { ...log.stepSec, [step]: (log.stepSec[step] ?? 0) + capped } });
}

export const logCard = (log) => add(log, { cards: log.cards + 1 });
export const logHint = (log) => add(log, { hints: log.hints + 1 });
export const logModelFirst = (log) => add(log, { modelFirst: log.modelFirst + 1 });
export const logTrap = (log, id) => add(log, { trapHits: { ...log.trapHits, [id]: (log.trapHits[id] ?? 0) + 1 } });

/** One finished reply: first attempt ok?, second attempt ok? (null if no second attempt). */
export function logReply(log, { ok1, ok2 = null }) {
  return add(log, {
    replies: log.replies + 1,
    firstN: log.firstN + 1, firstOk: log.firstOk + (ok1 ? 1 : 0),
    secondN: log.secondN + (ok2 == null ? 0 : 1), secondOk: log.secondOk + (ok2 ? 1 : 0),
  });
}

export const logRetest = (log, ok) => add(log, { retestN: log.retestN + 1, retestOk: log.retestOk + (ok ? 1 : 0) });

/** Total hits per trap over many daily logs. */
export function trapTotals(logs) {
  const totals = {};
  for (const log of logs) for (const [id, n] of Object.entries(log.trapHits)) totals[id] = (totals[id] ?? 0) + n;
  return totals;
}

/**
 * Stopwatch that only counts visible time. `now` and the visibility are injected, so the
 * same code runs in the browser and under node:test.
 */
export function stepTimer(now = () => Date.now()) {
  let startedAt = null;
  let total = 0;
  return {
    start() { startedAt ??= now(); },
    pause() { if (startedAt != null) { total += now() - startedAt; startedAt = null; } },
    stopSec() { this.pause(); const sec = total / 1000; total = 0; return Math.min(sec, STEP_CAP_SEC); },
  };
}

/** Pauses/resumes the timer when the page is hidden/shown. Returns the unsubscribe function. */
export function watchVisibility(timer) {
  const on = () => (document.hidden ? timer.pause() : timer.start());
  document.addEventListener('visibilitychange', on);
  return () => document.removeEventListener('visibilitychange', on);
}

export async function loadLog(date) {
  return (await get('log', date)) ?? emptyLog(date);
}

export const saveLog = (log) => put('log', log);
