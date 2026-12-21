// Saved lesson session: written after every step so a killed page resumes where it stopped.

import { get, put, getAll } from './db.js';

export const loadSession = (date) => get('session', date);
export const saveSession = (session) => put('session', session);

export const newSession = (date, plan) => ({ date, plan, step: 0, progress: {}, startedAt: Date.now(), done: false });

/** Ids of replies already answered (daily replies don't repeat). */
export const loadAttempts = () => getAll('attempts');
export const answeredReplyIds = (attempts) => [...new Set(attempts.filter((a) => a.kind === 'reply').map((a) => a.replyId))];
