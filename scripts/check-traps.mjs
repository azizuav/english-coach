// Checks error traps (PLAN ت-1). A trap ships only if it:
//   - compiles (regex, flag i only) and has an Arabic tip
//   - matches every `hits` sentence (≥5) and none of the `misses` (≥5); each text is tried per sentence and per comma phrase
//   - matches no model answer or alternative anywhere in the content
// Usage: node scripts/check-traps.mjs [traps.json] [content-dir-or-file ...]
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { textHits } from '../js/traps.js';

export const MIN_EXAMPLES = 5;

/** Model/alternative sentences found anywhere inside parsed content JSON. */
export function collectModels(node, out = []) {
  if (Array.isArray(node)) node.forEach((n) => collectModels(n, out));
  else if (node && typeof node === 'object') {
    for (const [k, v] of Object.entries(node)) {
      if (k === 'model_en' && typeof v === 'string') out.push(v);
      else if (k === 'alternatives_en' && Array.isArray(v)) out.push(...v.filter((x) => typeof x === 'string'));
      else collectModels(v, out);
    }
  }
  return out;
}

/** Returns a list of problems (strings); empty = all traps pass. */
export function checkTraps(traps, models) {
  const problems = [];
  const seen = new Set();
  for (const t of traps) {
    const fail = (msg) => problems.push(`${t.id}: ${msg}`);
    if (seen.has(t.id)) fail('duplicate id');
    seen.add(t.id);
    let re;
    try { re = new RegExp(t.pattern, 'i'); } catch { fail('pattern does not compile'); continue; }
    if (!/[\u0600-\u06FF]/.test(t.tip_ar ?? '')) fail('tip_ar must be Arabic text');
    if ((t.hits ?? []).length < MIN_EXAMPLES) fail(`needs ≥${MIN_EXAMPLES} hits`);
    if ((t.misses ?? []).length < MIN_EXAMPLES) fail(`needs ≥${MIN_EXAMPLES} misses`);
    for (const s of t.hits ?? []) if (!textHits(re, s)) fail(`does not match wrong sentence: "${s}"`);
    for (const s of t.misses ?? []) if (textHits(re, s)) fail(`matches correct sentence: "${s}"`);
    for (const m of models) if (textHits(re, m)) fail(`matches a model/alternative: "${m}"`);
  }
  return problems;
}

function jsonFiles(path) {
  if (!existsSync(path)) return [];
  if (statSync(path).isFile()) return [path];
  return readdirSync(path).filter((f) => f.endsWith('.json') && f !== 'traps.json').map((f) => join(path, f));
}

function main(args) {
  const root = resolve(fileURLToPath(import.meta.url), '../..');
  const trapFile = args[0] ?? join(root, 'content/traps.json');
  if (!existsSync(trapFile)) { console.log(`No traps file at ${trapFile} — nothing to check.`); return 0; }
  const sources = args.length > 1 ? args.slice(1) : [join(root, 'content')];
  const models = sources.flatMap(jsonFiles).flatMap((f) => collectModels(JSON.parse(readFileSync(f, 'utf8'))));
  const traps = JSON.parse(readFileSync(trapFile, 'utf8'));
  const problems = checkTraps(Array.isArray(traps) ? traps : traps.traps, models);
  problems.forEach((p) => console.error(`FAIL ${p}`));
  console.log(problems.length ? `${problems.length} problem(s).` : `OK: traps checked against ${models.length} model sentences.`);
  return problems.length ? 1 : 0;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) process.exit(main(process.argv.slice(2)));
