// Thin IndexedDB wrapper with a schema version and a migration runner.
// Nothing touches `indexedDB` at import time, so the pure parts run under node:test.

import { studyWeeks } from './stats.js';

export const DB_NAME = 'english-coach';
export const SCHEMA_VERSION = 2;

/** Stores and their key paths (PLAN §7). Singletons (meta/profile/stats) use id "main". */
export const STORES = {
  meta: 'id',
  profile: 'id',
  stats: 'id',
  session: 'date',
  cards: 'id',
  attempts: 'id',
  listens: 'id',
  checks: 'id',
  log: 'date',
};

/**
 * Each migration may have:
 *   schema(api) — structural change, run inside IndexedDB's upgrade transaction
 *   data(dump)  — returns an upgraded export dump (used when importing old backups)
 * `api` is { createStore(name, keyPath), createIndex(store, name, keyPath) }.
 */
export const MIGRATIONS = [
  {
    version: 1,
    schema(api) {
      for (const [name, keyPath] of Object.entries(STORES)) if (name !== 'log') api.createStore(name, keyPath); // log arrives in v2
      api.createIndex('cards', 'due', 'due');
      api.createIndex('attempts', 'replyId', 'replyId');
    },
  },
  { version: 2, schema: (api) => api.createStore('log', 'date'), data: migrateV2 },
];

const fill = (records = [], defaults) => records.map((r) => ({ ...defaults, ...r }));

/** v1 → v2 export dump: Log store, Profile/Card/Attempt/Stats fields with defaults. */
function migrateV2(dump) {
  const s = dump.stores ?? {};
  return { ...dump, stores: { ...s,
    log: s.log ?? [],
    profile: (s.profile ?? []).map((p) => ({ weekGoal: 4, mode: 'normal', pace: { secPerCard: null, secPerReply: null },
      job: null, offers: {}, comebackSince: null, ...p, cueTimes: p.cueTimes ?? (p.cueTime ? [p.cueTime] : []) })),
    cards: fill(s.cards, { lastReview: null, typedFirst: true }),
    attempts: fill(s.attempts, { kind: 'reply', input: 'typed', modelSeenFirst: false, trapHits: [], ok1: false }),
    stats: (s.stats ?? []).map((st) => ({ protectedWeeks: [], studyWeeks: studyWeeks(st.history), ...st })),
  } };
}

/** Calls `apply(migration)` for every migration with from < version <= to, in order. */
export function runMigrations(migrations, from, to, apply) {
  migrations
    .filter((m) => m.version > from && m.version <= to)
    .sort((a, b) => a.version - b.version)
    .forEach(apply);
}

/** Brings an export dump from its schemaVersion up to SCHEMA_VERSION. */
export function migrateDump(dump, migrations = MIGRATIONS, to = SCHEMA_VERSION) {
  let out = dump;
  runMigrations(migrations, dump.schemaVersion, to, (m) => { if (m.data) out = m.data(out); });
  return { ...out, schemaVersion: to };
}

const req = (r) => new Promise((resolve, reject) => {
  r.onsuccess = () => resolve(r.result);
  r.onerror = () => reject(r.error);
});

const done = (tx) => new Promise((resolve, reject) => {
  tx.oncomplete = () => resolve();
  tx.onerror = () => reject(tx.error);
  tx.onabort = () => reject(tx.error);
});

function upgradeApi(db, tx) {
  return {
    createStore: (name, keyPath) => db.createObjectStore(name, { keyPath }),
    createIndex: (store, name, keyPath) => tx.objectStore(store).createIndex(name, keyPath),
  };
}

let dbPromise = null;

export function openDB() {
  dbPromise ??= new Promise((resolve, reject) => {
    const r = indexedDB.open(DB_NAME, SCHEMA_VERSION);
    r.onupgradeneeded = (e) => {
      const api = upgradeApi(r.result, r.transaction);
      runMigrations(MIGRATIONS, e.oldVersion, SCHEMA_VERSION, (m) => m.schema?.(api));
    };
    r.onsuccess = () => {
      r.result.onversionchange = () => r.result.close();
      resolve(r.result);
    };
    r.onerror = () => reject(r.error);
    r.onblocked = () => reject(new Error('IndexedDB upgrade blocked by another open tab'));
  });
  return dbPromise;
}

export async function get(store, key) {
  const db = await openDB();
  return req(db.transaction(store).objectStore(store).get(key));
}

export async function getAll(store) {
  const db = await openDB();
  return req(db.transaction(store).objectStore(store).getAll());
}

export async function put(store, value) {
  const db = await openDB();
  const tx = db.transaction(store, 'readwrite');
  tx.objectStore(store).put(value);
  return done(tx);
}

/** Singleton helpers for meta/profile/stats ({ id: 'main', ... }). */
export async function getMain(store, fallback = {}) {
  return (await get(store, 'main')) ?? { id: 'main', ...fallback };
}

export async function patchMain(store, patch) {
  const next = { ...(await getMain(store)), ...patch, id: 'main' };
  await put(store, next);
  return next;
}

/** All stores as { name: records[] }. */
export async function dumpAll() {
  const db = await openDB();
  const names = Object.keys(STORES);
  const tx = db.transaction(names);
  const lists = await Promise.all(names.map((n) => req(tx.objectStore(n).getAll())));
  return Object.fromEntries(names.map((n, i) => [n, lists[i]]));
}

/** Replaces every store's contents in one transaction (all or nothing). */
export async function replaceAll(stores) {
  const db = await openDB();
  const names = Object.keys(STORES);
  const tx = db.transaction(names, 'readwrite');
  for (const n of names) {
    const os = tx.objectStore(n);
    os.clear();
    for (const rec of stores[n] ?? []) os.put(rec);
  }
  return done(tx);
}

/** Ensures Meta exists; returns it. */
export async function initMeta() {
  const meta = await get('meta', 'main');
  if (meta?.schemaVersion === SCHEMA_VERSION) return meta;
  if (meta) return patchMain('meta', { schemaVersion: SCHEMA_VERSION });
  const fresh = { id: 'main', schemaVersion: SCHEMA_VERSION, createdAt: new Date().toISOString(),
    lastBackupAt: null, deviceCheck: null };
  await put('meta', fresh);
  return fresh;
}

/** Asks the browser not to evict our data. Returns 'granted' | 'denied' | 'unsupported'. */
export async function requestPersist() {
  if (!navigator.storage?.persist) return 'unsupported';
  if (await navigator.storage.persisted()) return 'granted';
  return (await navigator.storage.persist()) ? 'granted' : 'denied';
}

export async function persistState() {
  if (!navigator.storage?.persisted) return 'unsupported';
  return (await navigator.storage.persisted()) ? 'granted' : 'denied';
}
