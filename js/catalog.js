// Catalog: the loaded content files indexed for lookups. Pure builders + one browser loader.
// Content shape is documented at the top of content.js.

import { loadManifest, loadContent, phasesToDownload } from './content.js';

/** "8" | 8 | "7-9" → 8 (middle of a range, rounded); null when unknown. */
export function parseDays(value) {
  if (typeof value === 'number') return value;
  const nums = String(value ?? '').match(/\d+/g)?.map(Number) ?? [];
  return nums.length ? Math.round(nums.reduce((a, b) => a + b, 0) / nums.length) : null;
}

const DEFAULT_STUDY_DAYS = 6;

/** Study days the unit takes: the 25–30 min plan from 25 up, else the 20 min plan. */
export function studyDaysFor(unit, minutes) {
  const days = unit.studyDays ?? {};
  return parseDays(minutes >= 25 ? days.at25 : days.at20) ?? DEFAULT_STUDY_DAYS;
}

const byId = (list = []) => new Map(list.map((x) => [x.id, x]));

/** Drills get ids `<patternId>.d<n>` so a missed drill can become a review card. */
function withDrillIds(pattern) {
  return { ...pattern, drills: (pattern.drills ?? []).map((d, i) => ({ ...d, id: `${pattern.id}.d${i + 1}` })) };
}

function sentenceIndex(stories) {
  const map = new Map();
  for (const story of stories) {
    story.segments?.forEach((seg, segIdx) => seg.sentences?.forEach((s) => map.set(s.id, { ...s, storyId: story.id, segIdx })));
  }
  return map;
}

/** phaseFiles: parsed phase files in manifest order. sharedTraps: content/traps.json `traps`. */
export function buildCatalog(phaseFiles, sharedTraps = []) {
  const units = phaseFiles.flatMap((f) => (f.units ?? []).map((u) => ({ ...u, phaseKey: f.phase })));
  const patterns = phaseFiles.flatMap((f) => f.patterns ?? []).map(withDrillIds);
  const stories = phaseFiles.flatMap((f) => f.stories ?? []);
  const drills = new Map(patterns.flatMap((p) => p.drills.map((d) => [d.id, d])));
  const catalog = {
    units,
    unitById: byId(units),
    itemById: byId(phaseFiles.flatMap((f) => f.items ?? [])),
    replyById: byId(phaseFiles.flatMap((f) => f.replies ?? [])),
    patternById: byId(patterns),
    storyById: byId(stories),
    sentenceById: sentenceIndex(stories),
    drillById: drills,
    traps: sharedTraps,
  };
  catalog.rankOf = (label) => rankOf(catalog, label);
  return catalog;
}

/** Position of a unit by id, label, or phase prefix ("b1" → first B1 unit); Infinity if unknown. */
export function rankOf(catalog, label) {
  const at = catalog.units.findIndex((u) => u.id === label || u.label === label);
  if (at >= 0) return at;
  const prefix = catalog.units.findIndex((u) => u.id.startsWith(label) || String(u.label).startsWith(label));
  return prefix >= 0 ? prefix : Infinity;
}

export const unitAfter = (catalog, unitId, step = 1) => catalog.units[catalog.units.findIndex((u) => u.id === unitId) + step] ?? null;

export const unitItems = (catalog, unit) =>
  (unit.itemIds ?? []).map((id) => catalog.itemById.get(id)).filter((i) => i && !i.seed);

export const unitReplies = (catalog, unit) =>
  (unit.replyIds ?? []).map((id) => catalog.replyById.get(id)).filter(Boolean);

/** Reply with its key chunk ids replaced by chunk objects (what compareReply expects). */
export const resolveReply = (catalog, reply) =>
  ({ ...reply, keyChunks: (reply.keyChunks ?? []).map((id) => catalog.itemById.get(id)).filter(Boolean) });

// ---- Browser side -------------------------------------------------------

let loaded = null;

/** Loads the current + next phase (from cache when offline). Returns null when no content is published. */
export async function loadCatalog(currentPhase) {
  const manifest = await loadManifest().catch(() => null);
  if (!manifest?.phases?.length) return null;
  const key = `${currentPhase ?? manifest.phases[0]}`;
  if (loaded?.key === key) return loaded.catalog;
  const phases = phasesToDownload(manifest, key);
  const [files, traps] = await Promise.all([
    Promise.all(phases.map((p) => loadContent(manifest.files[p].file))),
    loadContent(manifest.traps ?? 'traps.json').catch(() => ({ traps: [] })),
  ]);
  const catalog = buildCatalog(files, traps.traps);
  loaded = { key, catalog };
  return catalog;
}
