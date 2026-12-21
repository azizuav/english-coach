// Offline content: files are named with their version (phase0.v2.json) and live in their own
// cache that survives app updates. The page downloads the current + next phase with progress.
//
// ---- Content JSON shape (written by content-author, read by catalog.js) ----------------
// content/index.json (built by scripts/build-index.mjs):
//   { "phases": ["phase0","b1"], "traps": "traps.json",
//     "files": { "phase0": { "file": "phase0.v2.json", "units": ["0.1","0.2","r0-a"] } } }
//   `units` = unit labels in teaching order; the last one feeds "جاهز بدون نت حتى الوحدة X".
// content/<phase>.v<N>.json — one file per phase, ids are permanent:
//   { "version": 2, "phase": "phase0",
//     "units":    [{ id, label, type: "unit"|"review", title_ar, title_en, canDo_ar,
//                    studyDays: { at20: 8, at25: 6 }  /* numbers or "7-9" */,
//                    patternIds[], itemIds[], replyIds[], checkReplyIds?[] /* 3 NEW replies for the unit check */,
//                    storyId? }],
//       "items":    [{ id, unitId, en, ar, variants[] /* correct only */, spellings[] /* typo/dictation forms */,
//                      wrongForms[], example_en, example_ar, seed?: true /* never taught as new */ }],
//       "patterns": [{ id, title_ar, explain_ar /* ≤3 lines */, formula, examples: [{ en, ar }],
//                      drills: [{ prompt_ar, answer_en, alternatives[], itemIds[] }] }],
//       "replies":  [{ id, unitId, format: "short"|"questions"|"retell"|"message"|"voice",
//                      prompt_ar | prompt_en, model_en, alternatives_en[], keyChunks[] /* item ids */,
//                      tip_ar, trapIds[], localTraps?[] /* trap objects */, minWords?, selfCheck_ar?[],
//                      anchor?, job? }],
//       "stories":  [{ id, unitId, title_en, title_ar, summary_model_en,
//                      segments: [{ id, predict_ar, sentences: [{ id, en, ar, soundFocus? }],
//                                   questions: [{ q_ar | q_en, options[], answer /* index */, explain_ar }] }],
//                      glossary: [{ word, ar, itemId? }] }] }
// content/traps.json — shared error traps (see traps.js).

export const CONTENT_CACHE = 'english-coach-content';
export const MANIFEST_URL = './content/index.json';

export const contentUrl = (file) => `./content/${file}`;
export const contentFileName = (base, version) => `${base}.v${version}.json`;

/** Phases to keep offline: the current one and the next. */
export function phasesToDownload(manifest, currentPhase) {
  const at = manifest.phases.indexOf(currentPhase);
  return manifest.phases.slice(Math.max(0, at), Math.max(0, at) + 2);
}

/** Last unit covered by consecutively downloaded phases, or null. `cachedFiles` = file names. */
export function readyUntil(manifest, cachedFiles) {
  let last = null;
  for (const phase of manifest.phases) {
    const entry = manifest.files[phase];
    if (!entry || !cachedFiles.includes(entry.file)) break;
    last = entry.units.at(-1) ?? last;
  }
  return last;
}

/** Human name of a unit: "الوحدة 0.3: title" for lessons, the title alone for review units. */
export const unitName = (unit) => (unit.type === 'review' ? unit.title_ar : `الوحدة ${unit.label}: ${unit.title_ar}`);

/** `unit` = the unit object (or just its id/label when the title is not at hand), or null. */
export const readyLabel = (unit) => {
  if (!unit) return 'المحتوى غير محمّل بعد';
  return `جاهز بدون نت حتى ${typeof unit === 'string' ? `الوحدة ${unit}` : unitName(unit)} ✓`;
};

// ---- Browser side -------------------------------------------------------

export async function loadManifest() {
  const res = await fetch(MANIFEST_URL, { cache: 'no-cache' });
  if (!res.ok) throw new Error('content manifest unavailable');
  return res.json();
}

/** Content file as JSON (served from the content cache when offline). */
export async function loadContent(file) {
  const res = await fetch(contentUrl(file));
  if (!res.ok) throw new Error(`content ${file} unavailable`);
  return res.json();
}

/** The unit object for an id/label listed in the manifest (read from its cached phase file), or the bare label. */
export async function findUnit(manifest, label) {
  const phase = manifest.phases.find((p) => manifest.files[p]?.units.includes(label));
  if (!phase) return label;
  const file = await loadContent(manifest.files[phase].file).catch(() => null);
  return file?.units?.find((u) => u.id === label || u.label === label) ?? label;
}

export async function cachedContentFiles() {
  const cache = await caches.open(CONTENT_CACHE);
  return (await cache.keys()).map((r) => new URL(r.url).pathname.split('/').pop());
}

/** Downloads the given phases into the content cache. onProgress(done, total). */
export async function downloadPhases(manifest, phases, onProgress = () => {}) {
  const cache = await caches.open(CONTENT_CACHE);
  const files = [...phases.map((p) => manifest.files[p]?.file).filter(Boolean), manifest.traps ?? 'traps.json'];
  let done = 0;
  for (const file of files) {
    if (!(await cache.match(contentUrl(file)))) await cache.add(new Request(contentUrl(file), { cache: 'reload' }));
    onProgress(++done, files.length);
  }
}

/** Tells a waiting service worker to take over — call only between lessons, never mid-lesson. */
export async function activateWaitingWorker() {
  const reg = await navigator.serviceWorker?.getRegistration();
  reg?.waiting?.postMessage('skipWaiting');
}
