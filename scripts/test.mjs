// Unit tests for the pure modules.  Run: node scripts/test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';

import {
  dateKey, parseKey, addDays, daysBetween, weekStartKey, weekDays, daysThisWeek, weekStreak,
  welcomeBack, emptyStats, markStudied,
} from '../js/stats.js';
import { MIGRATIONS, STORES, SCHEMA_VERSION, runMigrations, migrateDump } from '../js/db.js';
import { buildExport, validateImport, backupDue, backupFileName, fillLastBackup } from '../js/backup.js';
import { formatTime, cueLabel } from '../js/profile.js';
import { newCard, gradeCard, isYoung, suggestGrade, allowedGrade, modelFirstGrade } from '../js/srs.js';
import { studyDay, planReview, planRetests, newItemCap, baseNewCap, reviewMinutes, backlogTooBig } from '../js/queue.js';
import { isComeback, comebackState, modeOffer, modeMinutes, protectWeek, hijriDate } from '../js/modes.js';
import { normalize, clauses, phrases, slotHint, chunkForms, usesChunk, compareReply, matchAnswer, diffAttempt, usesChunkLoosely, missingFrom } from '../js/match.js';
import { shuffleQuestion, pronMissing } from '../js/listen.js';
import { corpusSentences, corpusHits } from './check-corpus.mjs';
import { findTrap, eligibleTraps, trapsNeedingFix, textHits } from '../js/traps.js';
import { contentFileName, phasesToDownload, readyUntil, readyLabel } from '../js/content.js';
import { emptyLog, addStepTime, logReply, stepTimer } from '../js/log.js';
import { calibrationOffer, planOffer, thenNowDue, pickThenNow, measurePace } from '../js/calibration.js';
import { studyWeeks, streakText, weeksInRow, daysAr, weekProgressText } from '../js/stats.js';
import { splitLatin } from '../js/ui.js';
import { checkTraps, collectModels } from './check-traps.mjs';
import { readFileSync } from 'node:fs';
import { voicesFor, englishVoices, findVoice, usableAccent } from '../js/speech.js';

const days = (...keys) => Object.fromEntries(keys.map((k) => [k, { minutes: 20 }]));

// 2026-12-20 is a Sunday → week 2026-12-20 .. 2026-12-26.
test('date keys are local and round-trip', () => {
  assert.equal(dateKey(new Date(2026, 0, 5, 23, 59)), '2026-01-05');
  assert.equal(dateKey(parseKey('2026-12-19')), '2026-12-19');
  assert.equal(addDays('2026-12-31', 1), '2027-01-01');
  assert.equal(addDays('2024-03-01', -1), '2024-02-29');
  assert.equal(daysBetween('2026-12-19', '2027-01-02'), 14);
});

test('weeks start on Sunday', () => {
  assert.equal(weekStartKey('2026-12-19'), '2026-12-13'); // Saturday → previous Sunday
  assert.equal(weekStartKey('2026-12-20'), '2026-12-20');
  assert.deepEqual(weekDays('2026-12-23'), [
    '2026-12-20', '2026-12-21', '2026-12-22', '2026-12-23', '2026-12-24', '2026-12-25', '2026-12-26']);
});

test('daysThisWeek counts only the current week', () => {
  const h = days('2026-12-19', '2026-12-20', '2026-12-22', '2026-12-26');
  assert.equal(daysThisWeek(h, '2026-12-23'), 3);
  assert.equal(daysThisWeek({}, '2026-12-23'), 0);
  assert.equal(daysThisWeek(undefined, '2026-12-23'), 0);
});

test('weekStreak: needs the goal (default 4, or 5), current week never breaks it', () => {
  const lastWeek = days('2026-12-13', '2026-12-14', '2026-12-15', '2026-12-16', '2026-12-17');
  const twoAgo = days('2026-12-06', '2026-12-08', '2026-12-09', '2026-12-10', '2026-12-12');
  assert.equal(weekStreak({ ...lastWeek, ...twoAgo }, '2026-12-21'), 2); // current week in progress
  assert.equal(weekStreak({ ...lastWeek, ...twoAgo, ...days('2026-12-20', '2026-12-21', '2026-12-22',
    '2026-12-23', '2026-12-24') }, '2026-12-24'), 3);
  assert.equal(weekStreak(twoAgo, '2026-12-21'), 0); // last week missed → streak over
  const four = days('2026-12-13', '2026-12-14', '2026-12-15', '2026-12-16');
  assert.equal(weekStreak(four, '2026-12-21', { goal: 5 }), 0);
  assert.equal(weekStreak(four, '2026-12-21'), 1); // default goal is 4
});

test('welcomeBack only after a gap of 3+ days', () => {
  assert.equal(welcomeBack(null, '2026-12-19'), null);
  assert.equal(welcomeBack('2026-12-18', '2026-12-19'), null);
  assert.equal(welcomeBack('2026-12-17', '2026-12-19'), null); // 2 rest days are normal
  assert.match(welcomeBack('2026-12-16', '2026-12-19'), /حيّاك من جديد/);
});

test('markStudied records a day once and updates counters', () => {
  let s = emptyStats();
  s = markStudied(s, '2026-12-20', { minutes: 12, light: true });
  s = markStudied(s, '2026-12-20', { minutes: 25 });
  assert.equal(s.totalDays, 1);
  assert.equal(s.history['2026-12-20'].minutes, 25);
  assert.equal(s.history['2026-12-20'].light, true);
  assert.equal(s.lastStudyDate, '2026-12-20');
  for (const k of ['2026-12-21', '2026-12-22', '2026-12-23', '2026-12-24']) s = markStudied(s, k);
  assert.equal(s.daysThisWeek, 5);
  assert.equal(s.weekStreak, 1);
  assert.equal(s.bestWeekStreak, 1);
});

// ---- Migrations ---------------------------------------------------------

function fakeStore() {
  const stores = {};
  return {
    stores,
    createStore(name, keyPath) {
      assert.ok(!stores[name], `store ${name} created twice`);
      stores[name] = { keyPath, indexes: {} };
    },
    createIndex(store, name, keyPath) { stores[store].indexes[name] = keyPath; },
  };
}

test('migration v1 creates every PLAN §7 store', () => {
  const api = fakeStore();
  runMigrations(MIGRATIONS, 0, SCHEMA_VERSION, (m) => m.schema?.(api));
  assert.deepEqual(Object.keys(api.stores).sort(), Object.keys(STORES).sort());
  assert.equal(api.stores.session.keyPath, 'date');
  assert.equal(api.stores.cards.indexes.due, 'due');
});

test('runMigrations runs only pending versions, in order', () => {
  const ran = [];
  const list = [{ version: 3 }, { version: 1 }, { version: 2 }];
  runMigrations(list, 1, 3, (m) => ran.push(m.version));
  assert.deepEqual(ran, [2, 3]);
  ran.length = 0;
  runMigrations(list, 3, 3, (m) => ran.push(m.version));
  assert.deepEqual(ran, []);
});

test('migrateDump applies data migrations and stamps the version', () => {
  const list = [
    { version: 1 },
    { version: 2, data: (d) => ({ ...d, stores: { ...d.stores, profile: d.stores.profile.map((p) => ({ ...p, rate: p.rate ?? 1 })) } }) },
  ];
  const out = migrateDump({ schemaVersion: 1, stores: { profile: [{ id: 'main' }] } }, list, 2);
  assert.equal(out.schemaVersion, 2);
  assert.equal(out.stores.profile[0].rate, 1);
});

// ---- Backup -------------------------------------------------------------

const goodStores = () => ({
  meta: [{ id: 'main', createdAt: '2026-12-01T00:00:00.000Z' }],
  profile: [{ id: 'main', dailyMinutes: 25 }],
  stats: [{ id: 'main', history: {} }],
  session: [],
  cards: [],
  attempts: [],
  listens: [],
  checks: [],
  log: [],
});

test('export round-trips through validation', () => {
  const file = JSON.parse(JSON.stringify(buildExport(goodStores(), new Date('2026-12-19T10:00:00Z'))));
  assert.equal(file.schemaVersion, SCHEMA_VERSION);
  assert.equal(file.exportedAt, '2026-12-19T10:00:00.000Z');
  const r = validateImport(file);
  assert.equal(r.ok, true);
  assert.deepEqual(r.dump.stores.profile, [{ id: 'main', dailyMinutes: 25 }]);
});

test('import rejects bad files with an Arabic reason', () => {
  const base = buildExport(goodStores());
  const cases = [
    null,
    [],
    { ...base, app: 'other-app' },
    { ...base, schemaVersion: 0 },
    { ...base, schemaVersion: '1' },
    { ...base, schemaVersion: SCHEMA_VERSION + 1 },
    { ...base, stores: undefined },
    { ...base, stores: { ...base.stores, hacks: [] } },
    { ...base, stores: { ...base.stores, profile: {} } },
    { ...base, stores: { ...base.stores, session: [{ step: 1 }] } }, // missing key 'date'
    { ...base, stores: { ...base.stores, stats: [{ id: 'main', totalDays: '3' }] } },
    { ...base, stores: { ...base.stores, stats: [{ id: 'main', history: [] }] } },
    { ...base, stores: { ...base.stores, meta: [{ id: 'main', lastBackupAt: 5 }] } },
  ];
  for (const c of cases) {
    const r = validateImport(c);
    assert.equal(r.ok, false, JSON.stringify(c)?.slice(0, 80));
    assert.match(r.error, /[\u0600-\u06FF]/);
  }
});

test('import rejects a file missing the stats store', () => {
  const { stats, ...rest } = goodStores();
  const r = validateImport(buildExport(rest));
  assert.equal(r.ok, false);
  assert.match(r.error, /stats/);
  assert.match(r.error, /[\u0600-\u06FF]/);
});

test('import rejects dailyMinutes "abc" but accepts 20/25/30 or missing', () => {
  const withMinutes = (m) => buildExport({ ...goodStores(), profile: [{ id: 'main', dailyMinutes: m }] });
  const r = validateImport(withMinutes('abc'));
  assert.equal(r.ok, false);
  assert.match(r.error, /dailyMinutes/);
  assert.equal(validateImport(withMinutes(17)).ok, false);
  for (const m of [20, 25, 30]) assert.equal(validateImport(withMinutes(m)).ok, true);
  assert.equal(validateImport(buildExport({ ...goodStores(), profile: [{ id: 'main' }] })).ok, true);
});

test('import accepts a real-looking full export', () => {
  const stores = {
    ...goodStores(),
    meta: [{ id: 'main', schemaVersion: 1, createdAt: '2026-12-01T00:00:00.000Z', lastBackupAt: null, deviceCheck: null }],
    profile: [{ id: 'main', dailyMinutes: 20, cueTime: { kind: 'isha' }, accent: 'en-GB', voice: null, rate: 0.9,
      onboardingStep: 3, onboardedAt: '2026-12-01T00:00:00.000Z' }],
    stats: [markStudied(emptyStats(), '2026-12-19', { minutes: 12, light: true })],
  };
  assert.equal(validateImport(JSON.parse(JSON.stringify(buildExport(stores)))).ok, true);
});

test('weekly backup prompt', () => {
  const now = new Date('2026-12-19T12:00:00Z');
  assert.equal(backupDue({ createdAt: '2026-12-15T00:00:00Z', lastBackupAt: null }, now), false);
  assert.equal(backupDue({ createdAt: '2026-12-01T00:00:00Z', lastBackupAt: null }, now), true);
  assert.equal(backupDue({ createdAt: '2026-12-01T00:00:00Z', lastBackupAt: '2026-12-14T00:00:00Z' }, now), false);
  assert.equal(backupDue({ createdAt: '2026-11-01T00:00:00Z', lastBackupAt: '2026-12-11T00:00:00Z' }, now), true);
  assert.equal(backupDue({}, now), false);
});

test('export stamps lastBackupAt with its own export time', () => {
  const file = buildExport(goodStores(), new Date('2026-12-19T10:00:00Z'));
  assert.equal(file.stores.meta[0].lastBackupAt, '2026-12-19T10:00:00.000Z');
  assert.equal(file.stores.meta[0].createdAt, '2026-12-01T00:00:00.000Z');
  const r = validateImport(JSON.parse(JSON.stringify(file)));
  assert.equal(r.dump.stores.meta[0].lastBackupAt, '2026-12-19T10:00:00.000Z');
});

test('import of an old file without lastBackupAt uses the file exportedAt', () => {
  const file = { ...buildExport(goodStores(), new Date('2026-12-19T10:00:00Z')) };
  file.stores = { ...file.stores, meta: [{ id: 'main', createdAt: '2026-12-01T00:00:00.000Z', lastBackupAt: null }] };
  assert.equal(validateImport(file).dump.stores.meta[0].lastBackupAt, '2026-12-19T10:00:00.000Z');
  const noField = { ...file, stores: { ...file.stores, meta: [{ id: 'main' }] } };
  assert.equal(validateImport(noField).dump.stores.meta[0].lastBackupAt, '2026-12-19T10:00:00.000Z');
  // An existing value is kept; a bad exportedAt changes nothing.
  const kept = { stores: { meta: [{ id: 'main', lastBackupAt: '2026-12-10T00:00:00.000Z' }] } };
  assert.equal(fillLastBackup(kept, '2026-12-19T10:00:00.000Z'), kept);
  const bad = { stores: { meta: [{ id: 'main', lastBackupAt: null }] } };
  assert.equal(fillLastBackup(bad, 'not a date'), bad);
  assert.equal(fillLastBackup(bad, undefined), bad);
});

test('backup file name uses the local date', () => {
  assert.equal(backupFileName(new Date(2026, 11, 19, 23, 30)), 'english-coach-backup-2026-12-19.json');
});

// ---- Speech helpers (pure parts) ---------------------------------------

test('voice filtering and lookup', () => {
  const voices = [
    { name: 'Daniel', lang: 'en-GB', voiceURI: 'd', localService: true },
    { name: 'Samantha', lang: 'en-US', voiceURI: 's', localService: true },
    { name: 'Google US', lang: 'en_US', voiceURI: 'g', localService: false },
    { name: 'Maged', lang: 'ar-SA', voiceURI: 'm', localService: true },
  ];
  assert.deepEqual(voicesFor(voices, 'en-US').map((v) => v.name), ['Samantha', 'Google US']);
  assert.equal(englishVoices(voices).length, 3);
  assert.equal(findVoice(voices, { voiceURI: 'd' }).name, 'Daniel');
  assert.equal(findVoice(voices, { voiceURI: 'x', name: 'Samantha' }).name, 'Samantha');
  assert.equal(findVoice(voices, null), null);
});

test('British accent falls back to American only when no en-GB voice exists', () => {
  const us = [{ name: 'Samantha', lang: 'en-US', voiceURI: 's', localService: true }];
  assert.equal(usableAccent(us, 'en-GB'), 'en-US');
  assert.equal(usableAccent([...us, { name: 'Daniel', lang: 'en-GB', voiceURI: 'd', localService: true }], 'en-GB'), 'en-GB');
  assert.equal(usableAccent([], 'en-GB'), 'en-GB'); // voices not loaded yet: no notice
  assert.equal(usableAccent(us, 'en-US'), 'en-US');
});

test('novelty voices are hidden and enhanced voices come first', async () => {
  const { isLearningVoice, pickVoice } = await import('../js/speech.js');
  const voices = [
    { name: 'Bubbles', lang: 'en-US', voiceURI: 'com.apple.speech.synthesis.voice.Bubbles', localService: true },
    { name: 'Grandma (English (US))', lang: 'en-US', voiceURI: 'com.apple.eloquence.en-US.Grandma', localService: true },
    { name: 'Zarvox', lang: 'en-US', voiceURI: 'z', localService: true },
    { name: 'Samantha', lang: 'en-US', voiceURI: 'com.apple.voice.compact.en-US.Samantha', localService: true },
    { name: 'Ava (Enhanced)', lang: 'en-US', voiceURI: 'com.apple.voice.enhanced.en-US.Ava', localService: true },
  ];
  assert.deepEqual(voicesFor(voices, 'en-US').map((v) => v.name), ['Ava (Enhanced)', 'Samantha']);
  assert.equal(englishVoices(voices).length, 2);
  assert.equal(isLearningVoice(voices[0]), false);
  assert.equal(pickVoice(voices, null, 'en-US').name, 'Ava (Enhanced)');
  assert.equal(pickVoice(voices, { voiceURI: 'z', name: 'Zarvox' }, 'en-US').name, 'Ava (Enhanced)');
  assert.equal(pickVoice(voices, { voiceURI: 'com.apple.voice.compact.en-US.Samantha' }, 'en-US').name, 'Samantha');
});

// ---- Time format ---------------------------------------------------------

test('formatTime: Arabic 12-hour with ص/م', () => {
  assert.equal(formatTime('21:00'), '9:00 م');
  assert.equal(formatTime('09:30'), '9:30 ص');
  assert.equal(formatTime('00:05'), '12:05 ص');
  assert.equal(formatTime('12:00'), '12:00 م');
  assert.equal(formatTime('23:59'), '11:59 م');
  assert.equal(formatTime(''), '');
  assert.equal(formatTime(undefined), '');
  assert.equal(cueLabel({ kind: 'custom', time: '21:00' }), 'الساعة 9:00 م');
  assert.equal(cueLabel({ kind: 'isha' }), 'بعد العشاء');
});

// ---- M2 part A: schema v2 ------------------------------------------------

test('schema is v2 with a log store and migrates a v1 dump with defaults', () => {
  assert.equal(SCHEMA_VERSION, 2);
  const api = fakeStore();
  runMigrations(MIGRATIONS, 1, 2, (m) => m.schema?.(api));
  assert.deepEqual(Object.keys(api.stores), ['log']);
  const v1 = { app: 'english-coach', schemaVersion: 1, stores: { meta: [{ id: 'main', deviceCheck: { ok: 1 } }],
    profile: [{ id: 'main', dailyMinutes: 20, cueTime: { kind: 'isha' } }], cards: [{ id: 'c', due: '2026-12-20' }],
    attempts: [{ id: 'a', replyId: 'r' }], stats: [{ id: 'main', history: { '2026-12-20': {}, '2026-12-22': {} } }],
    session: [], listens: [], checks: [] } };
  const r = validateImport(v1);
  assert.equal(r.ok, true, r.error);
  const { profile, cards, attempts, stats, log, meta } = r.dump.stores;
  assert.equal(profile[0].weekGoal, 4);
  assert.equal(profile[0].mode, 'normal');
  assert.deepEqual(profile[0].cueTimes, [{ kind: 'isha' }]);
  assert.equal(cards[0].lastReview, null);
  assert.equal(attempts[0].input, 'typed');
  assert.equal(stats[0].studyWeeks, 1);
  assert.deepEqual(log, []);
  assert.equal(meta[0].deviceCheck, null); // never imported
  assert.equal(r.dump.schemaVersion, 2);
});

// ---- srs ----------------------------------------------------------------

test('srs: first reviews follow 1 → 3 → ease growth, never shorter', () => {
  let c = newCard('i1', 'item', '2026-12-01');
  c = gradeCard(c, 'good', '2026-12-01');
  assert.equal(c.interval, 1);
  c = gradeCard(c, 'good', c.due);
  assert.equal(c.interval, 3);
  c = gradeCard(c, 'good', c.due);
  assert.equal(c.interval, 8); // round(3 × 2.5)
  for (const g of ['hard', 'good', 'easy']) {
    const next = gradeCard(c, g, c.due);
    assert.ok(next.interval >= c.interval, `${g} must not shorten`);
  }
});

test('srs: again resets, lapses count, ease has a floor; overdue recall uses real elapsed time', () => {
  let c = { ...newCard('i', 'item', '2026-12-01'), interval: 10, reps: 5, lastReview: '2026-12-01', due: '2026-12-11' };
  const lapsed = gradeCard(c, 'again', '2026-12-11');
  assert.equal(lapsed.interval, 1);
  assert.equal(lapsed.lapses, 1);
  let e = c;
  for (let i = 0; i < 20; i++) e = gradeCard(e, 'again', '2026-12-11');
  assert.equal(e.ease, 1.3);
  const late = gradeCard(c, 'good', '2026-12-31'); // 30 days elapsed, interval was 10
  assert.ok(late.interval >= 30 * 2.5 - 1);
  const early = gradeCard(c, 'good', '2026-12-05'); // reviewed early: base stays the old interval
  assert.ok(early.interval >= 25);
});

test('srs: young cards, suggested grade can be lowered but a miss never raised', () => {
  assert.equal(isYoung({ reps: 1, interval: 30 }), true);
  assert.equal(isYoung({ reps: 5, interval: 10 }), true);
  assert.equal(isYoung({ reps: 5, interval: 25 }), false);
  assert.equal(suggestGrade('miss'), 'again');
  assert.equal(allowedGrade('again', 'easy'), 'again');
  assert.equal(allowedGrade('hard', 'good'), 'hard');
  assert.equal(allowedGrade('good', 'hard'), 'hard');
  assert.equal(allowedGrade('good', 'easy'), 'easy');
  assert.deepEqual(modelFirstGrade(), { grade: 'again', points: 0 });
});

// ---- queue --------------------------------------------------------------

const card = (id, kind, due, interval = 5, lastReview = null) => ({ ...newCard(id, kind, '2026-12-01'), due, interval, lastReview });

test('study day rolls over at 04:00', () => {
  assert.equal(studyDay(new Date(2026, 11, 21, 3, 59)), '2026-12-20');
  assert.equal(studyDay(new Date(2026, 11, 21, 4, 0)), '2026-12-21');
  assert.equal(studyDay(new Date(2026, 11, 21, 23, 30)), '2026-12-21');
});

test('review is budgeted in minutes; the rest stays due; replies and 60-cap handled', () => {
  const cards = Array.from({ length: 100 }, (_, i) => card(`i${i}`, 'item', '2026-12-20'));
  const plan = planReview(cards, { today: '2026-12-21', minutes: 6 });
  assert.equal(plan.cards.length, 24); // 6 min × 60 / 15 s
  assert.equal(plan.hasMore, true);
  const big = planReview(cards, { today: '2026-12-21', minutes: 60 });
  assert.equal(big.cards.length, 60); // flashcard cap
  const withReply = [...cards.slice(0, 3), card('r', 'reply', '2026-12-20')];
  assert.equal(planReview(withReply, { today: '2026-12-21', minutes: 6 }).cards.length, 3);
  assert.equal(reviewMinutes(20), 6);
  assert.equal(reviewMinutes(25), 7);
  const pace = planReview(cards, { today: '2026-12-21', minutes: 6, pace: { secPerCard: 30 } });
  assert.equal(pace.cards.length, 12);
});

test('review orders by days overdue ÷ interval; reply re-tests ≤2; fix card ≤1', () => {
  const a = card('a', 'item', '2026-12-10', 30);  // 11 overdue / 30
  const b = card('b', 'item', '2026-12-18', 2);   // 3 overdue / 2
  const plan = planReview([a, b], { today: '2026-12-21', minutes: 6 });
  assert.deepEqual(plan.cards.map((c) => c.refId), ['b', 'a']);
  const replies = ['x', 'y', 'z'].map((id) => card(id, 'reply', '2026-12-20'));
  assert.equal(planRetests(replies, '2026-12-21').length, 2);
  const fixes = [card('f1', 'fix', '2026-12-20'), card('f2', 'fix', '2026-12-20')];
  assert.equal(planReview(fixes, { today: '2026-12-21', minutes: 6 }).cards.length, 1);
});

test('new-item cap: 5 at 20, 8 at 25–30, 0 on overflow, light/mode/comeback limits', () => {
  assert.equal(baseNewCap(20), 5);
  assert.equal(baseNewCap(25), 8);
  assert.equal(baseNewCap(30), 8);
  assert.equal(newItemCap({ dailyMinutes: 20 }), 5);
  assert.equal(newItemCap({ dailyMinutes: 25 }), 8);
  assert.equal(newItemCap({ dailyMinutes: 25, reviewsOverflow: true }), 0);
  assert.equal(newItemCap({ dailyMinutes: 25, light: true }), 2);
  assert.equal(newItemCap({ dailyMinutes: 25, mode: 'ramadan' }), 2);
  assert.equal(newItemCap({ dailyMinutes: 25, mode: 'pause' }), 0);
  assert.equal(newItemCap({ dailyMinutes: 25, comeback: { firstDay: true } }), 1);
  assert.equal(newItemCap({ dailyMinutes: 25, comeback: { firstDay: false } }), 2);
});

// ---- modes --------------------------------------------------------------

test('comeback after ≥5 days away or a backlog over 2× the review minutes', () => {
  const few = [card('a', 'item', '2026-12-20')];
  const base = { today: '2026-12-21', cards: few, reviewMin: 6 };
  assert.equal(isComeback({ ...base, lastStudyDate: '2026-12-17' }), false);
  assert.equal(isComeback({ ...base, lastStudyDate: '2026-12-16' }), true);
  const many = Array.from({ length: 100 }, (_, i) => card(`i${i}`, 'item', '2026-12-20')); // 1500 s > 720 s
  assert.equal(backlogTooBig(many, '2026-12-21', 6), true);
  assert.equal(isComeback({ ...base, cards: many, lastStudyDate: '2026-12-20' }), true);
  assert.deepEqual(comebackState('2026-12-21', true, '2026-12-21'), { firstDay: true });
  assert.deepEqual(comebackState('2026-12-21', true, '2026-12-22'), { firstDay: false });
  assert.equal(comebackState(null, false, '2026-12-22'), null);
});

test('Ramadan is offered, not automatic, and only once per Hijri year', () => {
  assert.equal(hijriDate(new Date(2027, 1, 20)).month, 9);
  assert.equal(modeOffer({ mode: 'normal', today: '2027-01-15' }), null);
  const offer = modeOffer({ mode: 'normal', today: '2027-02-20' });
  assert.equal(offer.mode, 'ramadan');
  assert.equal(modeOffer({ mode: 'normal', today: '2027-02-20', offers: { mode: offer.offerKey } }), null);
  assert.equal(modeOffer({ mode: 'ramadan', today: '2027-04-01' }).mode, 'normal');
  assert.equal(modeOffer({ mode: 'travel', today: '2027-02-20' }), null);
});

test('modes: light minutes, protected weeks keep the streak', () => {
  assert.equal(modeMinutes('ramadan', 25), 12);
  assert.equal(modeMinutes('normal', 25), 25);
  assert.deepEqual(protectWeek([], 'travel', '2026-12-23'), ['2026-12-20']);
  assert.deepEqual(protectWeek([], 'normal', '2026-12-23'), []);
  const five = days('2026-12-13', '2026-12-14', '2026-12-15', '2026-12-16', '2026-12-17');
  const earlier = days('2026-11-29', '2026-11-30', '2026-12-01', '2026-12-02', '2026-12-03');
  // week of 12-06 empty but protected: streak continues through it
  assert.equal(weekStreak({ ...five, ...earlier }, '2026-12-21', { protectedWeeks: ['2026-12-06'] }), 2);
  assert.equal(weekStreak({ ...five, ...earlier }, '2026-12-21'), 1);
});

test('streak goal 4 and never a bare zero', () => {
  const four = days('2026-12-13', '2026-12-14', '2026-12-15', '2026-12-16');
  assert.equal(weekStreak(four, '2026-12-21', { goal: 4 }), 1);
  assert.equal(studyWeeks(four), 1);
  assert.doesNotMatch(streakText({ weekStreak: 0, bestWeekStreak: 3, studyWeeks: 9 }), /: 0\b/);
  assert.match(streakText({ weekStreak: 0, bestWeekStreak: 3, studyWeeks: 9 }), /أفضل سلسلة/);
});

// ---- match + traps ------------------------------------------------------

const chunk = { id: 'c1', en: 'make a decision', variants: ['made a decision', 'making a decision'], spellings: ['make a desision'] };

test('normalize: case, punctuation, curly quotes, contractions', () => {
  assert.equal(normalize("I\u2019m  SURE, it's fine!"), 'i am sure it is fine');
  assert.equal(normalize("Don't go."), 'do not go');
});

test('key chunks match variants and author spellings, whole words only', () => {
  assert.equal(usesChunk('Yesterday I made a decision.', chunk), true);
  assert.equal(usesChunk('i make a desision now', chunk), true);
  assert.equal(usesChunk('i do a decision', chunk), false);
  assert.equal(usesChunk('remake a decisions', chunk), false);
});

test('compareReply: diff is green/grey/amber, ≤2 amber, trap words first, Arabic not graded', () => {
  const reply = { model_en: 'I will make a decision tomorrow.', alternatives_en: ['I will decide tomorrow.'], keyChunks: [chunk] };
  const good = compareReply('I will make a decision tomorrow', reply);
  assert.equal(good.ok, true);
  assert.ok(good.diff.every((d) => d.color === 'green'));
  const bad = compareReply('I will do a decision tomorrow now', reply);
  assert.deepEqual(bad.missing, ['c1']);
  assert.deepEqual(bad.diff.filter((d) => d.color === 'amber').map((d) => d.word), ['do']);
  assert.ok(!bad.diff.some((d) => d.color === 'red'));
  const withTrap = diffAttempt('I will do a decision tomorrow', [reply.model_en], { trapWords: ['do', 'a', 'decision'] });
  assert.deepEqual(withTrap.filter((d) => d.color === 'amber').map((d) => d.word), ['do', 'a']);
  assert.equal(compareReply('أنا أبي', reply).status, 'arabic');
});

test('matchAnswer: exact, close (typo), miss', () => {
  const accepted = ['make a decision', 'made a decision'];
  assert.equal(matchAnswer('Make a decision.', accepted), 'exact');
  assert.equal(matchAnswer('make a desision', accepted), 'close');
  assert.equal(matchAnswer('do a decision', accepted), 'miss');
  assert.equal(matchAnswer('', accepted), 'miss');
  assert.equal(matchAnswer('خذ قرار', accepted), 'arabic');
});

const fixtureTraps = JSON.parse(readFileSync(new URL('./fixtures/traps.json', import.meta.url), 'utf8'));
const fixtureReplies = JSON.parse(readFileSync(new URL('./fixtures/replies.json', import.meta.url), 'utf8'));

test('findTrap: one trap, tip starts with "قريب!", no corrected form, typed-only skipped when dictated', () => {
  const hit = findTrap('Yes I am agree with you', fixtureTraps);
  assert.equal(hit.id, 't-i-am-agree');
  assert.match(hit.tip_ar, /^قريب!/);
  assert.deepEqual(hit.words, ['am', 'agree']);
  assert.equal(findTrap('I agree with you', fixtureTraps), null);
  assert.equal(findTrap('أنا am agree', fixtureTraps), null);
  const spelling = [{ id: 's', pattern: 'recieve', tip_ar: 'تهجئة', typedOnly: true }];
  assert.equal(findTrap('I recieve it', spelling, { typed: true }).id, 's');
  assert.equal(findTrap('I recieve it', spelling, { typed: false }), null);
  const both = findTrap('I am agree and it is more better', fixtureTraps);
  assert.equal(both.id, 't-i-am-agree'); // only the first is shown
});

test('traps run per clause: anchors work after a sentence boundary', () => {
  const anchored = [
    { id: 'past', pattern: '^(?!did\\b|where did\\b).*\\blast (night|weekend)\\b.* (go|watch)\\b', tip_ar: 'x' },
    { id: 'be-from', pattern: '^i from\\b', tip_ar: 'x' },
    { id: 'aux', pattern: '^what time you\\b', tip_ar: 'x' },
  ];
  assert.deepEqual(clauses('My name is Omar. I from Doha!'), ['my name is omar', 'i from doha']);
  assert.equal(findTrap('My name is Omar. I from Doha.', anchored).id, 'be-from');
  assert.equal(findTrap('Where do you work? What time you get up?', anchored).id, 'aux');
  assert.equal(findTrap('Where did you go last weekend?', anchored), null);
  assert.equal(findTrap('I go to bed at eleven. Last night I went at twelve.', anchored), null);
});

test('real traps: question inversion is not a tense error; real errors still caught', () => {
  for (const ok of ['Where did you go last weekend?', 'Did you watch the match last night?',
    'I go to bed at eleven. Last night I went at twelve.', 'Do you go to work every day?']) {
    assert.equal(findTrap(ok, sharedTraps), null, ok);
  }
  assert.equal(findTrap('Yesterday I go to work.', sharedTraps).id, 'tense-past-time-present-verb');
  assert.equal(findTrap('Yesterday, we eat at home.', sharedTraps).id, 'tense-past-time-present-verb');
  assert.equal(findTrap('Do you thing so?', sharedTraps).id, 'spelling-think-thing');
  assert.equal(findTrap('Because it was late, so we went home.', sharedTraps).id, 'double-linker');
  assert.equal(findTrap('Where do you work? What time you get up?', sharedTraps).id, 'question-wh-no-aux');
});

test('phrases split at commas too; traps see both levels', () => {
  assert.deepEqual(phrases('Yesterday, we eat. Fine!'), ['yesterday', 'we eat', 'fine']);
  assert.equal(textHits(/^i from\b/i, 'My name is Omar, I from Doha.'), true);
  assert.equal(textHits(/^i from\b/i, 'My name is Omar.'), false);
});

test('unit check: replies come from checkReplyIds; empty or unknown ids give no steps', () => {
  const byId = new Map([['r1', { id: 'r1' }]]);
  assert.deepEqual(checkReplies({ checkReplyIds: ['r1', 'nope'] }, byId), [{ id: 'r1' }]);
  assert.deepEqual(checkReplies({ checkReplyIds: [] }, byId), []);
  assert.deepEqual(checkReplies({}, byId), []);
  assert.deepEqual(checkSteps([], []), []);
  assert.equal(checkSteps([{ id: 'c' }], [{ id: 'r1' }]).length, 2);
});

test('chunk with a slot: hint shown, placeholder ignored in matching', () => {
  const chunk = { id: 'c', en: "I'm from (city)", variants: [] };
  assert.equal(slotHint(chunk), 'city');
  assert.equal(slotHint({ en: 'How are you?' }), null);
  assert.equal(usesChunk("I'm from Doha", chunk), true);
  assert.equal(usesChunk('I live in Doha', chunk), false);
  assert.deepEqual(chunkForms(chunk), [['i', 'am', 'from']]);
});

test('shuffleQuestion: answer follows its option, deterministic per seed', () => {
  const q = { options: ['a', 'b', 'c', 'd'], answer: 2 };
  const a = shuffleQuestion(q, 's1');
  assert.equal(a.options[a.answer], 'c');
  assert.deepEqual([...a.options].sort(), ['a', 'b', 'c', 'd']);
  assert.deepEqual(shuffleQuestion(q, 's1'), a);
  assert.ok(['s2', 's3', 's4', 's5', 's6'].some((s) => shuffleQuestion(q, s).options.join() !== a.options.join()));
});

test('check-corpus: finds a trap that flags a correct sentence', () => {
  const file = { items: [{ id: 'i', example_en: 'I agree.' }], replies: [{ id: 'r', model_en: 'I am agree.' }] };
  const sentences = corpusSentences(file);
  assert.equal(sentences.length, 2);
  assert.deepEqual(corpusHits([{ id: 't', pattern: '\\bam agree\\b' }], sentences).map((h) => h.where), ['reply r']);
});

test('eligibleTraps: own first, shared only for taught units; repeated hits earn a fix card', () => {
  const rankOf = (u) => Number(u);
  const shared = [{ id: 'a', fromUnit: '1' }, { id: 'b', fromUnit: '5' }];
  const list = eligibleTraps(shared, { trapIds: ['b'], localTraps: [{ id: 'L' }] }, { currentRank: 2, rankOf });
  assert.deepEqual(list.map((t) => t.id), ['b', 'L', 'a']);
  assert.deepEqual(trapsNeedingFix({ a: 2, b: 1, c: 3 }, ['c']), ['a']);
});

test('check-traps: fixtures pass; bad traps are caught', () => {
  assert.deepEqual(checkTraps(fixtureTraps, collectModels(fixtureReplies)), []);
  const bad = { id: 'bad', pattern: 'agree', tip_ar: 'نصيحة', hits: fixtureTraps[0].hits, misses: fixtureTraps[0].misses };
  const problems = checkTraps([bad], collectModels(fixtureReplies));
  assert.ok(problems.some((p) => /matches correct sentence/.test(p)));
  assert.ok(problems.some((p) => /matches a model/.test(p)));
  assert.ok(checkTraps([{ ...fixtureTraps[1], hits: ['more better'] }], []).some((p) => /needs/.test(p)));
});

// ---- content, log, calibration -----------------------------------------

test('content: versioned names, current + next phase, ready label', () => {
  const manifest = { phases: ['phase0', 'b1', 'b2'], files: {
    phase0: { file: 'phase0.v2.json', units: ['0.1', '0.2', 'r0-a'] }, b1: { file: 'b1.v1.json', units: ['1.1'] } } };
  assert.equal(contentFileName('phase0', 2), 'phase0.v2.json');
  assert.deepEqual(phasesToDownload(manifest, 'phase0'), ['phase0', 'b1']);
  assert.deepEqual(phasesToDownload(manifest, 'b2'), ['b2']);
  assert.equal(readyUntil(manifest, ['phase0.v2.json']), 'r0-a');
  assert.equal(readyUntil(manifest, ['phase0.v2.json', 'b1.v1.json']), '1.1');
  assert.equal(readyUntil(manifest, []), null);
});

test('log: step time is capped, replies and re-tests are counted; timer ignores hidden time', () => {
  let log = emptyLog('2026-12-21');
  log = addStepTime(log, 'review', 100);
  log = addStepTime(log, 'review', 9999);
  assert.equal(log.stepSec.review, 400);
  log = logReply(log, { ok1: true, ok2: null });
  log = logReply(log, { ok1: false, ok2: true });
  assert.deepEqual([log.firstOk, log.firstN, log.secondOk, log.secondN], [1, 2, 1, 1]);
  let t = 0;
  const timer = stepTimer(() => t);
  timer.start(); t = 10000; timer.pause(); t = 50000; timer.start(); t = 55000;
  assert.equal(timer.stopSec(), 15);
});

test('calibration: offers after 6 replies only, both directions, once', () => {
  const mk = (n, ok) => Array.from({ length: n }, (_, i) => ({ kind: 'reply', date: `2026-12-0${i + 1}`, ok1: i < ok }));
  assert.equal(calibrationOffer(mk(5, 5)), null);
  assert.equal(calibrationOffer(mk(6, 6)).kind, 'advance');
  assert.equal(calibrationOffer(mk(6, 2)).kind, 'back');
  assert.equal(calibrationOffer(mk(6, 4)), null);
  assert.equal(calibrationOffer(mk(6, 6), true), null);
});

test('plan offer: resized only after week 1 and only when ≥20% off; 20–30 min', () => {
  const day = (d, min) => ({ ...emptyLog(`2026-12-${d}`), stepSec: { review: min * 60 } });
  const week = (min) => ['01', '02', '03', '05', '07', '08'].map((d) => day(d, min));
  assert.equal(planOffer(week(35), 25).minutes, 30);
  assert.equal(planOffer(week(24), 25), null);
  assert.equal(planOffer(week(35).slice(0, 3), 25), null);
  assert.equal(planOffer(week(35), 25, true), null);
  assert.equal(planOffer(week(10).concat(week(10)), 25), null); // short days are not full lessons
  const pace = measurePace([{ ...emptyLog('x'), cards: 20, replies: 4, stepSec: { review: 400, reply: 480 } }]);
  assert.deepEqual(pace, { secPerCard: 20, secPerReply: 120 });
  assert.deepEqual(measurePace([emptyLog('x')]), { secPerCard: null, secPerReply: null });
});

test('then vs now: first in week 2, then every 14 days; anchor needs ≥7 days between attempts', () => {
  assert.equal(thenNowDue('2026-12-01', null, '2026-12-07'), false);
  assert.equal(thenNowDue('2026-12-01', null, '2026-12-08'), true);
  assert.equal(thenNowDue('2026-12-01', '2026-12-08', '2026-12-21'), false);
  assert.equal(thenNowDue('2026-12-01', '2026-12-08', '2026-12-22'), true);
  const at = (date) => ({ replyId: 'r1', kind: 'reply', date, text1: date });
  assert.equal(pickThenNow([at('2026-12-01'), at('2026-12-05')], ['r1']), null);
  const pick = pickThenNow([at('2026-12-01'), at('2026-12-09'), at('2026-12-15')], ['r1']);
  assert.equal(pick.then.date, '2026-12-01');
  assert.equal(pick.now.date, '2026-12-15');
});

// ---- M2 part B: screens' pure logic ------------------------------------------------------
import { buildCatalog, parseDays, studyDaysFor, unitAfter, resolveReply, rankOf } from '../js/catalog.js';
import { stepBudget, buildPlan, pickReplies, patternForDay, pickDrills, afterLesson, comebackStatus, previousCheckUnit,
  unitDayFor, ownSentenceCount, pickNewItems } from '../js/lesson.js';
import { cardView, fixCardsToAdd } from '../js/deck.js';
import { evaluateAttempt, replyPoints, retestCard, retestGrade, attemptRecord } from '../js/reply.js';
import { pickCheckItems, scoreCheck, needsStrengthen, checkDue, chunkPassed, checkReplies, checkSteps } from '../js/check.js';
import { pronSentences, glossFor, answerFeedback } from '../js/listen.js';
import { collectOffers } from '../js/offers.js';
import { anchorToRepeat } from '../js/calibration.js';
import { buildIndex, latestFiles } from './build-index.mjs';
import { newCard as mkCard } from '../js/srs.js';

const sample = JSON.parse(readFileSync(new URL('./fixtures/phase-sample.json', import.meta.url), 'utf8'));
const sharedTraps = JSON.parse(readFileSync(new URL('../content/traps.json', import.meta.url), 'utf8')).traps;
const catalog = buildCatalog([sample], sharedTraps);
const baseProfile = { mode: 'normal', pace: { secPerCard: null, secPerReply: null }, dailyMinutes: 25, unitDay: 0, unitDayDate: null, offers: {} };
const TODAY = '2026-12-21';
const planOf = (over = {}) => buildPlan({ catalog, unit: catalog.units[0], profile: baseProfile, minutes: 25, cards: [], doneReplyIds: [], today: TODAY, ...over });

test('catalog: study days parse, drills get ids, ranks accept labels and phase prefixes', () => {
  assert.equal(parseDays('7-9'), 8);
  assert.equal(parseDays(6), 6);
  assert.equal(parseDays(null), null);
  assert.equal(studyDaysFor(catalog.units[0], 20), 8);
  assert.equal(studyDaysFor(catalog.units[0], 25), 6);
  assert.equal(studyDaysFor(catalog.units[1], 25), 6);
  assert.equal(catalog.drillById.get('p-be.d2').answer_en, "He's from Riyadh.");
  assert.equal(rankOf(catalog, '0.2'), 1);
  assert.equal(rankOf(catalog, 'b0'), 0);
  assert.equal(rankOf(catalog, 'b9'), Infinity);
  assert.equal(unitAfter(catalog, 'b0-01').id, 'b0-02');
  assert.equal(resolveReply(catalog, catalog.replyById.get('b0-01-r01')).keyChunks[0].en, 'Nice to meet you.');
});

test('lesson budget: 6/3/2/4/5 at 20, 7/5/2/5/6 at 25, scaled otherwise, light = review + replies', () => {
  assert.deepEqual(stepBudget(20), { review: 6, new: 3, pattern: 2, listen: 4, reply: 5 });
  assert.equal(stepBudget(25).new, 5);
  assert.equal(stepBudget(30).review, 8);
  assert.equal(stepBudget(35).review, 10);
  assert.deepEqual(Object.keys(stepBudget(12, true)), ['review', 'new', 'reply']);
});

test('plan: first day has new items (≤8 at 25), seeds are never taught, steps skip empty ones', () => {
  const plan = planOf();
  assert.deepEqual(plan.newIds, ['b0-01-c01', 'b0-01-c02', 'b0-01-c03', 'b0-01-c04', 'b0-01-c05', 'b0-01-c06', 'b0-01-c07']);
  assert.ok(!plan.newIds.includes('seed-01'));
  assert.deepEqual(plan.steps, ['new', 'pattern', 'listen', 'reply']); // nothing due yet → no review step
  assert.equal(plan.unitDay, 1);
  assert.equal(plan.replyIds.length, 3); // r01 r02 r03 fit 4 slots; the message needs two
  assert.deepEqual(planOf({ minutes: 20 }).newIds.length, 5);
});

test('plan: light day and Ramadan mode = 12 minutes, ≤2 new, no pattern/listening, unit does not advance', () => {
  const light = planOf({ light: true });
  assert.equal(light.minutes, 12);
  assert.equal(light.newIds.length, 2);
  assert.deepEqual(light.steps, ['new', 'reply']);
  assert.equal(light.replyIds.length, 2);
  assert.equal(light.advances, false);
  const ramadan = planOf({ profile: { ...baseProfile, mode: 'ramadan' } });
  assert.equal(ramadan.light, true);
  assert.equal(ramadan.advances, false);
  assert.equal(planOf({ profile: { ...baseProfile, mode: 'pause' } }), null);
});

test('plan: due reviews come first, no new items when they overflow, strengthen day teaches nothing new', () => {
  const due = Array.from({ length: 80 }, (_, i) => ({ ...mkCard(`b0-01-c0${(i % 7) + 1}`, 'item', '2026-12-01'), id: `item:x${i}`, due: '2026-12-10', interval: 3 }));
  const plan = planOf({ cards: due });
  assert.ok(plan.reviewIds.length > 0 && plan.reviewIds.length < 80);
  assert.equal(plan.newIds.length, 0);
  assert.equal(planOf({ strengthen: true }).newIds.length, 0);
  assert.equal(planOf({ strengthen: true }).advances, false);
  const cb = planOf({ cards: due, comeback: { firstDay: true } });
  assert.equal(cb.newIds.length, 1); // comeback day 1: one new item even with a backlog
});

test('plan: review units teach nothing new; comeback cap 1 then 2', () => {
  const review = planOf({ unit: catalog.units[2] });
  assert.equal(review.newIds.length, 0);
  assert.equal(planOf({ comeback: { firstDay: false } }).newIds.length, 2);
});

test('replies: message takes two slots and is skipped on light days; answered replies never repeat', () => {
  const replies = catalog.units[0].replyIds.map((id) => catalog.replyById.get(id));
  assert.deepEqual(pickReplies(replies, [], 4, false), ['b0-01-r01', 'b0-01-r02', 'b0-01-r03']);
  assert.deepEqual(pickReplies(replies, ['b0-01-r01', 'b0-01-r02', 'b0-01-r03'], 3, false), ['b0-01-r04']);
  assert.deepEqual(pickReplies(replies, ['b0-01-r01'], 2, true), ['b0-01-r02', 'b0-01-r03']);
});

test('pattern of the day spreads over the days; drills rotate; own sentences by minutes', () => {
  const unit = catalog.units[0];
  assert.equal(patternForDay(unit, 1, 8), 'p-be');
  assert.equal(patternForDay(unit, 8, 8), 'p-ps');
  assert.equal(patternForDay(catalog.units[1], 1, 8), null);
  const drills = catalog.patternById.get('p-be').drills;
  assert.deepEqual(pickDrills(drills, 1, 2).map((d) => d.id), ['p-be.d1', 'p-be.d2']);
  assert.deepEqual(pickDrills(drills, 2, 2).map((d) => d.id), ['p-be.d3', 'p-be.d1']);
  assert.equal(ownSentenceCount(20, 5), 2);
  assert.equal(ownSentenceCount(25, 7), 7);
  assert.deepEqual(pickNewItems([{ id: 'a' }, { id: 'b' }], new Set(['item:a']), 5), ['b']);
});

test('unit days count only when the mode advances; unit moves on when days done and chunks taught', () => {
  assert.equal(unitDayFor({ unitDay: 2, unitDayDate: null }, TODAY, true), 3);
  assert.equal(unitDayFor({ unitDay: 2, unitDayDate: null }, TODAY, false), 2);
  assert.equal(unitDayFor({ unitDay: 2, unitDayDate: TODAY }, TODAY, true), 2);
  const plan = { unitId: 'b0-01', unitDay: 6, advances: true };
  const all = new Set(catalog.units[0].itemIds.filter((id) => id !== 'seed-01'));
  const patch = afterLesson({ plan, catalog, profile: { dailyMinutes: 25 }, taughtIds: all, today: TODAY });
  assert.equal(patch.currentUnit, 'b0-02');
  assert.equal(patch.unitDay, 0);
  const notYet = afterLesson({ plan, catalog, profile: { dailyMinutes: 25 }, taughtIds: new Set(['b0-01-c01']), today: TODAY });
  assert.equal(notYet.currentUnit, undefined);
  assert.equal(notYet.unitDay, 6);
  assert.equal(afterLesson({ plan: { ...plan, advances: false }, catalog, profile: { dailyMinutes: 25 }, taughtIds: all, today: TODAY }).currentUnit, undefined);
  assert.equal(previousCheckUnit(catalog, 'b0-02').id, 'b0-01');
  assert.equal(previousCheckUnit(catalog, 'r0-a').id, 'b0-02');
  assert.equal(previousCheckUnit(catalog, 'b0-01'), null);
});

test('comeback stays on for a few days after the backlog fits', () => {
  assert.deepEqual(comebackStatus({ since: null, active: true, today: TODAY }).state, { firstDay: true });
  assert.equal(comebackStatus({ since: '2026-12-20', active: false, today: TODAY }).state.firstDay, false);
  assert.equal(comebackStatus({ since: '2026-12-10', active: false, today: TODAY }).state, null);
  assert.equal(comebackStatus({ since: null, active: false, today: TODAY }).since, null);
});

test('cards: item, drill, sentence and fix cards have a view; missing content is skipped; placeholders match', () => {
  const item = cardView(mkCard('b0-01-c03', 'item', TODAY), catalog);
  assert.equal(item.prompt, 'أنا من (مدينة)');
  assert.ok(usesChunk("I'm from Riyadh", item.chunk));
  assert.equal(cardView(mkCard('b0-01-c05', 'item', TODAY), catalog).accepted.includes('i work at a company'), true);
  assert.equal(cardView(mkCard('p-be.d1', 'drill', TODAY), catalog).model, "I'm married.");
  assert.equal(cardView(mkCard('b0-01-s1.1.1', 'sentence', TODAY), catalog).model, 'Nice to meet you.');
  assert.equal(cardView(mkCard('nope', 'item', TODAY), catalog), null);
  const fix = cardView(mkCard('be-missing-adj', 'fix', TODAY), catalog);
  assert.equal(fix.promptLang, 'en');
  assert.equal(fix.model, 'I am tired today.');
});

test('fix card: a trap hit twice earns one card, at most one new per day', () => {
  const added = fixCardsToAdd([], { 'be-missing-adj': 2, 'be-missing-ing': 3 }, catalog, TODAY);
  assert.equal(added.length, 1);
  assert.equal(added[0].kind, 'fix');
  assert.equal(fixCardsToAdd(added, { 'be-missing-ing': 3 }, catalog, TODAY).length, 0);
  assert.equal(fixCardsToAdd([], { 'be-missing-adj': 1 }, catalog, TODAY).length, 0);
});

test('reply attempt: ok, trap hint (one, no corrected form), Arabic not graded, short message', () => {
  const r1 = catalog.replyById.get('b0-01-r01');
  const ev = (text, reply = r1) => evaluateAttempt({ text, reply, catalog, unitId: 'b0-01' });
  const good = ev("Nice to meet you. I'm from Riyadh.");
  assert.equal(good.ok, true);
  assert.equal(good.trap, null);
  const trap = ev('Sorry I tired today. Nice to meet you.');
  assert.equal(trap.ok, false);
  assert.ok(trap.trap.tip_ar.startsWith('قريب!'));
  assert.ok(trap.diff.some((d) => d.color === 'amber'));
  assert.equal(ev('أنا من الرياض').status, 'arabic');
  assert.equal(ev('   ').status, 'empty');
  assert.deepEqual(ev('Nice to meet you.').missing, ['b0-01-c03']);
  const msg = catalog.replyById.get('b0-01-r04');
  assert.equal(ev('I work for a company.', msg).tooShort, true);
});

test('reply points and retest cards: model first = 0, excellent only on attempt 1, weak replies return sooner', () => {
  assert.equal(replyPoints({ modelFirst: true, ok1: true }), 0);
  assert.equal(replyPoints({ modelFirst: false, ok1: true }), 8);
  assert.equal(replyPoints({ modelFirst: false, ok1: false }), 5);
  assert.equal(retestCard('r', { ok1: true }, TODAY).due, '2026-12-28');
  assert.equal(retestCard('r', { ok1: false }, TODAY).due, '2026-12-24');
  assert.equal(retestCard('r', { modelFirst: true }, TODAY).due, '2026-12-22');
  assert.equal(retestCard('r', { ok1: true }, TODAY).id, 'reply:r');
  assert.equal(retestGrade(true), 'good');
  const rec = attemptRecord({ reply: { id: 'r1' }, date: TODAY, text1: 'x', typed: false, now: 5 });
  assert.equal(rec.input, 'dictated');
  assert.equal(rec.id, 'r1:5');
});

test('unit check: 10 spread chunks, typo counts as right, <60% = strengthen day, due on day 3 once', () => {
  const items = Array.from({ length: 33 }, (_, i) => ({ id: `i${i}` }));
  const picked = pickCheckItems(items);
  assert.equal(picked.length, 10);
  assert.equal(picked[0].id, 'i0');
  assert.equal(picked.at(-1).id, 'i29');
  assert.equal(pickCheckItems(items.slice(0, 4)).length, 4);
  assert.equal(chunkPassed('close'), true);
  assert.equal(chunkPassed('miss'), false);
  assert.equal(scoreCheck([true, true, false], [true]), 0.75);
  assert.equal(needsStrengthen(0.59), true);
  assert.equal(needsStrengthen(0.6), false);
  const prev = { id: 'b0-01' };
  assert.equal(checkDue({ prevUnit: prev, unitDay: 2, studiedToday: false, checks: [] }), true);
  assert.equal(checkDue({ prevUnit: prev, unitDay: 2, studiedToday: true, checks: [] }), false);
  assert.equal(checkDue({ prevUnit: prev, unitDay: 5, studiedToday: true, checks: [{ kind: 'unit', unitId: 'b0-01' }] }), false);
  assert.equal(checkDue({ prevUnit: null, unitDay: 5, studiedToday: true, checks: [] }), false);
});

test('listening: pronunciation minute shrinks after 5 skips; word gloss; question feedback', () => {
  const seg = catalog.storyById.get('b0-01-s1').segments[0];
  assert.equal(pronSentences(seg, 0).length, 3);
  assert.equal(pronSentences(seg, 5).length, 1);
  assert.equal(pronSentences(catalog.storyById.get('b0-01-s1').segments[1], 0).length, 0);
  const story = catalog.storyById.get('b0-01-s1');
  assert.equal(glossFor(story, 'Team,').ar, 'فريق');
  assert.equal(glossFor(story, 'bank'), null);
  assert.equal(answerFeedback(seg.questions[0], 0).correct, true);
  assert.equal(answerFeedback(seg.questions[0], 1).correct, false);
});

test('offers: each is an offer with yes/no patches that remember the answer', () => {
  const none = collectOffers({ profile: baseProfile, attempts: [], logs: [], today: TODAY });
  assert.deepEqual(none, []);
  const six = Array.from({ length: 6 }, (_, i) => ({ replyId: `r${i}`, kind: 'reply', date: `2026-12-1${i}`, ok1: true }));
  const [cal] = collectOffers({ profile: baseProfile, attempts: six, logs: [], today: TODAY });
  assert.equal(cal.id, 'calibration');
  assert.equal(cal.unitShift, 1);
  assert.equal(cal.no.offers.calibration, TODAY);
  assert.deepEqual(collectOffers({ profile: { ...baseProfile, offers: { calibration: TODAY } }, attempts: six, logs: [], today: TODAY }), []);
});

test('then vs now: an anchor can be answered again 7+ days after its last answer', () => {
  const at = (date) => ({ replyId: 'a', kind: 'reply', date });
  assert.equal(anchorToRepeat([at('2026-12-10')], ['a'], TODAY), 'a');
  assert.equal(anchorToRepeat([at('2026-12-10'), at('2026-12-20')], ['a'], TODAY), null);
  assert.equal(anchorToRepeat([at('2026-12-18')], ['a'], TODAY), null);
  assert.equal(anchorToRepeat([], ['a'], TODAY), null);
});

test('content index: highest version per phase, in phase order, unit labels listed', () => {
  assert.deepEqual(latestFiles(['phase0.v1.json', 'phase0.v3.json', 'b1.v1.json', 'traps.json']),
    { phase0: { version: 3, file: 'phase0.v3.json' }, b1: { version: 1, file: 'b1.v1.json' } });
  const index = buildIndex(['b1.v1.json', 'phase0.v2.json'], (f) => ({ units: f === 'phase0.v2.json' ? [{ label: '0.1' }, { id: 'r0-a' }] : [] }));
  assert.deepEqual(index.phases, ['phase0', 'b1']);
  assert.deepEqual(index.files.phase0, { file: 'phase0.v2.json', units: ['0.1', 'r0-a'] });
});

test('sample content passes the trap check (no trap matches any model or alternative)', () => {
  assert.deepEqual(checkTraps(sharedTraps, collectModels(sample)), []);
});

// ---- M2 bug fixes (app-tester round 1) ----

test('reply diff: a reply with all key chunks has no amber; extra words are grey, not orange', () => {
  const reply = { model_en: "Nice to meet you. I'm Omar, and I'm from Doha.", alternatives_en: ["Hi, I'm Sara. I'm from Muscat."],
    keyChunks: [{ id: 'k1', en: "I'm from (city)" }] };
  const r = compareReply("My name is Omar. I'm from Doha.", reply);
  assert.equal(r.ok, true);
  assert.ok(!r.diff.some((d) => d.color === 'amber'));
  assert.equal(compareReply("Hello, I'm Sara. I'm from Doha.", reply).diff.filter((d) => d.color === 'amber').length, 0);
});

test('reply diff: amber only inside a missed chunk, never on unrelated words', () => {
  const reply = { model_en: 'I will make a decision tomorrow.', keyChunks: [chunk] };
  const r = compareReply('Yesterday we will do a decision', reply);
  assert.deepEqual(r.diff.filter((d) => d.color === 'amber').map((d) => d.word), ['do']);
  assert.equal(compareReply('Tomorrow we talk', reply).diff.filter((d) => d.color === 'amber').length, 0);
});

test('lenient chunk use: content words in order within a small window', () => {
  const live = { id: 'c', en: 'I live with my family.' };
  assert.equal(usesChunkLoosely("No, I'm from Muscat, but I live in Doha with my family.", live), true);
  assert.equal(usesChunkLoosely('My family lives with me far away from here today', live), false);
  assert.equal(usesChunkLoosely('I work in Doha', live), false);
});

test('check reply passes with >=60% key chunks (loose), no trap, long enough', async () => {
  const { replyPassed } = await import('../js/check.js');
  const chunks = [{ id: 'a', en: 'I live with my family.' }, { id: 'b', en: 'I work for a company.' }, { id: 'c', en: "I'm from (city)" }];
  const text = "I'm from Muscat, but I live in Doha with my family.";
  assert.equal(replyPassed({ status: 'ok', ok: false, trap: null, tooShort: false }, text, chunks, usesChunkLoosely), true);
  assert.equal(replyPassed({ status: 'ok', ok: false, trap: { id: 't' }, tooShort: false }, text, chunks, usesChunkLoosely), false);
  assert.equal(replyPassed({ status: 'ok', ok: false, trap: null, tooShort: false }, 'I like tea', chunks, usesChunkLoosely), false);
});

test('matchAnswer: a wrong word is a miss, only a typo in a long word is close', () => {
  assert.equal(matchAnswer('They are in home', ['They are at home']), 'miss');
  assert.equal(matchAnswer('They are at hom', ['They are at home']), 'miss');
  assert.equal(matchAnswer('They are at hoome', ['They are at home']), 'close');
});

test('pronunciation compare lists the words the dictation lacks', () => {
  assert.deepEqual(pronMissing('i am from', "I'm from Doha"), ['doha']);
  assert.deepEqual(missingFrom("I'm from Doha", "I'm from Doha"), []);
});

test('Arabic week plurals: 1, 2, 3-10, 11+', () => {
  assert.equal(weeksInRow(1), 'أسبوع واحد متتالي');
  assert.equal(weeksInRow(2), 'أسبوعين متتاليين');
  assert.equal(weeksInRow(5), '5 أسابيع متتالية');
  assert.equal(weeksInRow(11), '11 أسبوعاً متتالياً');
  assert.match(streakText({ weekStreak: 1 }), /أسبوع واحد/);
});

test('Ramadan mode chosen before Ramadan does not offer "Ramadan ended"', () => {
  assert.equal(modeOffer({ mode: 'ramadan', today: '2026-12-21' }), null);
  assert.equal(modeOffer({ mode: 'ramadan', today: '2027-04-01' }).mode, 'normal');
});

test('offline label shows the unit name, not its id', () => {
  assert.match(readyLabel({ type: 'review', label: 'r0-a', title_ar: 'تثبيت 1' }), /تثبيت 1/);
  assert.doesNotMatch(readyLabel({ type: 'review', label: 'r0-a', title_ar: 'تثبيت 1' }), /r0-a/);
  assert.match(readyLabel({ type: 'unit', label: '0.3', title_ar: 'أمس' }), /الوحدة 0\.3: أمس/);
});

test('bidi: each Latin run with apostrophes is one English part', () => {
  const parts = splitLatin('لا تنسى I\'m قبل from: I\'m from Doha (مو I from Doha)');
  assert.deepEqual(parts.filter((_, i) => i % 2), ["I'm", 'from', "I'm from Doha", 'I from Doha']);
  assert.deepEqual(splitLatin('قل I\'m a / I\'m an هنا').filter((_, i) => i % 2), ["I'm a / I'm an"]);
});

test('Arabic day plurals and streak text never show a bare 0', () => {
  assert.deepEqual([1, 2, 3, 10, 11].map(daysAr), ['يوم واحد', 'يومين', '3 أيام', '10 أيام', '11 يوماً']);
  assert.equal(weekProgressText(1, 4), 'هذا الأسبوع: يوم واحد من هدفك 4 أيام');
  assert.ok(!/\b0\b/.test(streakText({ weekStreak: 0, bestWeekStreak: 0, studyWeeks: 1 })));
  assert.ok(!/\b0\b/.test(weekProgressText(0, 5)));
});

test('compareReply: an alternative lacking a chunk only the model has is not "missing"', () => {
  const hi = { id: 'hi', en: 'nice to meet you' };
  const from = { id: 'from', en: "I'm from (city)" };
  const reply = { model_en: "Hi, I'm Sara. I'm from Doha, nice to meet you.",
    alternatives_en: ["Hi, nice to meet you. I'm Sara, and I'm from Muscat."], keyChunks: [hi, from] };
  assert.deepEqual(compareReply("Hi, nice to meet you. I'm Sara, and I'm from Muscat.", reply).missing, []);
  const solo = { ...reply, alternatives_en: ['Hello, I am Sara.'], keyChunks: [hi, from] };
  assert.deepEqual(compareReply('Hello, I am Sara.', solo).missing, ['hi', 'from']);
  assert.deepEqual(compareReply('Hi there', reply).missing, ['hi', 'from']);
});
