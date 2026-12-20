// Backup: build / validate / import the JSON export file, and the weekly backup prompt.
// The pure functions at the top run under node:test.

import { dateKey } from './stats.js';
import { SCHEMA_VERSION, STORES, migrateDump, dumpAll, replaceAll, patchMain, initMeta } from './db.js';

export const APP_ID = 'english-coach';
export const BACKUP_EVERY_DAYS = 7;

export function buildExport(stores, now = new Date()) {
  return { app: APP_ID, schemaVersion: SCHEMA_VERSION, exportedAt: now.toISOString(), stores };
}

export function backupFileName(now = new Date()) {
  return `english-coach-backup-${dateKey(now)}.json`;
}

/**
 * Checks a parsed export file. Returns { ok: true, dump } with the dump migrated to the
 * current schema, or { ok: false, error } with an Arabic message.
 */
export function validateImport(data, currentVersion = SCHEMA_VERSION) {
  const fail = (error) => ({ ok: false, error });
  if (!data || typeof data !== 'object' || Array.isArray(data)) return fail('الملف مو نسخة احتياطية صالحة.');
  if (data.app !== APP_ID) return fail('هذا الملف مو من English Coach.');
  const v = data.schemaVersion;
  if (!Number.isInteger(v) || v < 1) return fail('رقم إصدار البيانات في الملف غير صالح.');
  if (v > currentVersion) return fail('النسخة من إصدار أحدث للتطبيق. حدّث التطبيق ثم جرّب.');
  if (!data.stores || typeof data.stores !== 'object') return fail('الملف ناقص: ما فيه بيانات.');
  for (const [name, records] of Object.entries(data.stores)) {
    const keyPath = STORES[name];
    if (!keyPath) return fail(`الملف فيه جزء غير معروف: ${name}`);
    if (!Array.isArray(records)) return fail(`الجزء ${name} تالف.`);
    if (records.some((r) => !r || typeof r !== 'object' || r[keyPath] == null)) {
      return fail(`الجزء ${name} فيه سجلات تالفة.`);
    }
  }
  return { ok: true, dump: migrateDump(data) };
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
  await replaceAll(dump.stores);
  await initMeta(); // stamps the current schemaVersion, or creates Meta if the file had none
}
