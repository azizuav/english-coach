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

test('weekStreak: needs 5 days, current week never breaks it', () => {
  const lastWeek = days('2026-12-13', '2026-12-14', '2026-12-15', '2026-12-16', '2026-12-17');
  const twoAgo = days('2026-12-06', '2026-12-08', '2026-12-09', '2026-12-10', '2026-12-12');
  assert.equal(weekStreak({ ...lastWeek, ...twoAgo }, '2026-12-21'), 2); // current week in progress
  assert.equal(weekStreak({ ...lastWeek, ...twoAgo, ...days('2026-12-20', '2026-12-21', '2026-12-22',
    '2026-12-23', '2026-12-24') }, '2026-12-24'), 3);
  assert.equal(weekStreak(twoAgo, '2026-12-21'), 0); // last week missed → streak over
  const four = days('2026-12-13', '2026-12-14', '2026-12-15', '2026-12-16');
  assert.equal(weekStreak(four, '2026-12-21'), 0);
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
