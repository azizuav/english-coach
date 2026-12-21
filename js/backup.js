// Backup: build / validate / import the JSON export file, and the weekly backup prompt.
// The pure functions at the top run under node:test.

import { dateKey } from './stats.js';
import { SCHEMA_VERSION, STORES, migrateDump, dumpAll, replaceAll, getMain, patchMain, initMeta } from './db.js';
import { MINUTE_OPTIONS } from './profile.js';

export const APP_ID = 'english-coach';
export const BACKUP_EVERY_DAYS = 7;

/** Sets meta.lastBackupAt in a stores dump (the backup being made, or the file's export time). */
const withLastBackup = (stores, at) =>
  ({ ...stores, meta: (stores.meta ?? []).map((m) => (m.id === 'main' ? { ...m, lastBackupAt: at } : m)) });

/** The file already records itself as the latest backup, so a restore doesn't ask for a new one at once. */
export function buildExport(stores, now = new Date()) {
  const exportedAt = now.toISOString();
  return { app: APP_ID, schemaVersion: SCHEMA_VERSION, exportedAt, stores: withLastBackup(stores, exportedAt) };
}

/** Older files have lastBackupAt null: count the file itself as the last backup. */
export function fillLastBackup(dump, exportedAt) {
  const meta = dump.stores.meta?.find((m) => m.id === 'main');
  if (!meta || meta.lastBackupAt || !isStr(exportedAt) || Number.isNaN(Date.parse(exportedAt))) return dump;
  return { ...dump, stores: withLastBackup(dump.stores, exportedAt) };
}

export function backupFileName(now = new Date()) {
  return `english-coach-backup-${dateKey(now)}.json`;
}

const isStr = (v) => typeof v === 'string';
const isObj = (v) => Boolean(v) && typeof v === 'object' && !Array.isArray(v);
const isCount = (v) => Number.isInteger(v) && v >= 0;
const isDay = (v) => isStr(v) && /^\d{4}-\d{2}-\d{2}$/.test(v);
const isHistory = (v) => isObj(v) && Object.entries(v).every(([k, day]) => isDay(k) && isObj(day));
const opt = (test) => (v) => v === undefined || test(v);      // field may be missing
const nullable = (test) => (v) => v == null || test(v);       // field may be missing or null

/** Key fields checked per store (PLAN §7). Unlisted fields are kept as they are. */
const FIELDS = {
  meta: { schemaVersion: opt(Number.isInteger), createdAt: nullable(isStr), lastBackupAt: nullable(isStr),
    deviceCheck: nullable(isObj) },
  profile: { dailyMinutes: opt((v) => MINUTE_OPTIONS.some((o) => o.value === v)), cueTime: nullable(isObj),
    weekGoal: opt((v) => v === 4 || v === 5), mode: opt((v) => ['normal', 'ramadan', 'travel', 'pause'].includes(v)),
    cueTimes: opt(Array.isArray),
    accent: opt(isStr), voice: nullable(isObj), rate: opt(Number.isFinite), onboardingStep: opt(isCount),
    onboardedAt: nullable(isStr) },
  stats: { weekStreak: opt(isCount), bestWeekStreak: opt(isCount), daysThisWeek: opt(isCount),
    totalDays: opt(isCount), points: opt(Number.isFinite), lastStudyDate: nullable(isDay), history: opt(isHistory),
    studyWeeks: opt(isCount), protectedWeeks: opt(Array.isArray) },
  session: { date: isDay },
};

/** Name of the first bad field in a store's records, or null. */
function badField(name, records) {
  for (const r of records) {
    const bad = Object.entries(FIELDS[name] ?? {}).find(([field, ok]) => !ok(r[field]));
    if (bad) return bad[0];
  }
  return null;
}

/**
 * Checks a parsed export file. Returns { ok: true, dump } with the dump migrated to the
 * current schema, or { ok: false, error } with an Arabic message. Every store of the
 * current schema must be present, so a cut or corrupted file never wipes progress.
 */
export function validateImport(data, currentVersion = SCHEMA_VERSION) {
  const fail = (error) => ({ ok: false, error });
  if (!isObj(data)) return fail('الملف مو نسخة احتياطية صالحة.');
  if (data.app !== APP_ID) return fail('هذا الملف مو من English Coach.');
  const v = data.schemaVersion;
  if (!Number.isInteger(v) || v < 1) return fail('رقم إصدار البيانات في الملف غير صالح.');
  if (v > currentVersion) return fail('النسخة من إصدار أحدث للتطبيق. حدّث التطبيق ثم جرّب.');
  if (!isObj(data.stores)) return fail('الملف ناقص: ما فيه بيانات.');
  for (const [name, records] of Object.entries(data.stores)) {
    const keyPath = STORES[name];
    if (!keyPath) return fail(`الملف فيه جزء غير معروف: ${name}`);
    if (!Array.isArray(records)) return fail(`الجزء ${name} تالف.`);
    if (records.some((r) => !isObj(r) || r[keyPath] == null)) return fail(`الجزء ${name} فيه سجلات تالفة.`);
  }
  let dump;
  try {
    dump = migrateDump(data);
  } catch {
    return fail('ما قدرنا نحدّث بيانات النسخة القديمة. الملف يمكن تالف.');
  }
  for (const name of Object.keys(STORES)) {
    const records = dump.stores[name];
    if (!Array.isArray(records)) return fail(`الملف ناقص: ما فيه جزء ${name}. ما تغيّر شي في تقدّمك.`);
    const field = badField(name, records);
    if (field) return fail(`الجزء ${name} فيه قيمة غير صالحة (${field}). ما تغيّر شي في تقدّمك.`);
  }
  return { ok: true, dump: dropDeviceCheck(fillLastBackup(dump, data.exportedAt)) };
}

/** meta.deviceCheck describes the old phone's speech test: never restored. */
function dropDeviceCheck(dump) {
  return { ...dump, stores: { ...dump.stores, meta: dump.stores.meta.map((m) => ({ ...m, deviceCheck: null })) } };
}

/** True when the last backup (or install, if never backed up) is older than 7 days. */
export function backupDue(meta, now = new Date()) {
  const since = meta?.lastBackupAt ?? meta?.createdAt;
  if (!since) return false;
  return now - new Date(since) > BACKUP_EVERY_DAYS * 86400000;
}

// ---- Browser side -------------------------------------------------------

export async function makeBackupFile() {
  const now = new Date();
  const json = JSON.stringify(buildExport(await dumpAll(), now), null, 1);
  return new File([json], backupFileName(now), { type: 'application/json' });
}

function download(file) {
  const url = URL.createObjectURL(file);
  const a = Object.assign(document.createElement('a'), { href: url, download: file.name });
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}

/**
 * Must be called straight from a tap with a ready File (iOS needs the user gesture
 * for navigator.share). Returns 'shared' | 'downloaded' | 'cancelled'.
 */
export async function saveBackup(file, { preferShare = true } = {}) {
  if (preferShare && navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file], title: 'English Coach backup' });
      return markBackedUp('shared');
    } catch (e) {
      if (e.name === 'AbortError') return 'cancelled';
    }
  }
  download(file);
  return markBackedUp('downloaded');
}

async function markBackedUp(how) {
  await patchMain('meta', { lastBackupAt: new Date().toISOString() });
  return how;
}

/** Reads and validates a backup file. Returns validateImport's result. */
export async function readBackup(file) {
  try {
    return validateImport(JSON.parse(await file.text()));
  } catch {
    return { ok: false, error: 'تعذّرت قراءة الملف (مو JSON صالح).' };
  }
}

/** Replaces all progress with a validated dump. */
export async function restoreBackup(dump) {
  const { deviceCheck } = await getMain('meta');
  await replaceAll(dump.stores);
  if (deviceCheck) await patchMain('meta', { deviceCheck });
  await initMeta(); // stamps the current schemaVersion, or creates Meta if the file had none
}
