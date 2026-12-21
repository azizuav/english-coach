// Builds content/index.json from the versioned phase files (content/<phase>.v<N>.json).
// Usage: node scripts/build-index.mjs   — run after adding or changing a phase file.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const DIR = resolve(fileURLToPath(new URL('../content', import.meta.url)));
const PHASE_ORDER = ['phase0', 'b1', 'b2', 'c1'];

/** Highest version per phase: { phase0: { version: 2, file: 'phase0.v2.json' } }. */
export function latestFiles(names) {
  const out = {};
  for (const name of names) {
    const m = /^(.+)\.v(\d+)\.json$/.exec(name);
    if (m && (!out[m[1]] || Number(m[2]) > out[m[1]].version)) out[m[1]] = { version: Number(m[2]), file: name };
  }
  return out;
}

export function buildIndex(names, read) {
  const latest = latestFiles(names);
  const phases = Object.keys(latest).sort((a, b) => PHASE_ORDER.indexOf(a) - PHASE_ORDER.indexOf(b));
  const files = Object.fromEntries(phases.map((p) => [p, { file: latest[p].file,
    units: (read(latest[p].file).units ?? []).map((u) => u.label ?? u.id) }]));
  return { phases, traps: 'traps.json', files };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const index = buildIndex(readdirSync(DIR), (f) => JSON.parse(readFileSync(join(DIR, f), 'utf8')));
  writeFileSync(join(DIR, 'index.json'), `${JSON.stringify(index, null, 1)}\n`);
  console.log(`content/index.json: ${index.phases.join(', ') || '(no phase files yet)'}`);
}
