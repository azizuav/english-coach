// No-false-positive corpus test: every trap (shared + reply-local) is run, clause by clause, against all
// correct English in content/*.json: item example_en/variants, pattern examples and drill answers,
// story sentences, reply models/alternatives. Any hit is listed and the script exits 1.
// Matching is the app's own (js/traps.js textHits): sentence clauses and comma phrases, same question-inversion rule.
// Usage: node scripts/check-corpus.mjs [traps.json] [content-dir-or-file ...]
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { textHits } from '../js/traps.js';

const strings = (list) => (list ?? []).filter((x) => typeof x === 'string');

/** [{ where, text }] — every correct English sentence in one parsed phase file. */
export function corpusSentences(file) {
  const out = [];
  const add = (where, ...texts) => strings(texts).forEach((text) => out.push({ where, text }));
  for (const i of file.items ?? []) add(`item ${i.id}`, i.example_en, ...(i.variants ?? []));
  for (const p of file.patterns ?? []) {
    (p.examples ?? []).forEach((e) => add(`pattern ${p.id}`, e.en));
    (p.drills ?? []).forEach((d, n) => add(`pattern ${p.id}.d${n + 1}`, d.answer_en, ...(d.alternatives ?? [])));
  }
  for (const s of file.stories ?? []) {
    for (const seg of s.segments ?? []) for (const x of seg.sentences ?? []) add(`story ${x.id}`, x.en);
    add(`story ${s.id} summary`, s.summary_model_en);
  }
  for (const r of file.replies ?? []) add(`reply ${r.id}`, r.model_en, ...(r.alternatives_en ?? []));
  return out;
}

/** Traps that would flag a correct sentence: [{ trap, where, text }]. */
export function corpusHits(traps, sentences) {
  const hits = [];
  for (const trap of traps) {
    const re = new RegExp(trap.pattern, 'i');
    for (const { where, text } of sentences) {
      if (textHits(re, text)) hits.push({ trap: trap.id, where, text });
    }
  }
  return hits;
}

function jsonFiles(path) {
  if (!existsSync(path)) return [];
  if (statSync(path).isFile()) return [path];
  return readdirSync(path).filter((f) => f.endsWith('.json') && f !== 'traps.json' && f !== 'index.json').map((f) => join(path, f));
}

function main(args) {
  const root = resolve(fileURLToPath(import.meta.url), '../..');
  const trapFile = args[0] ?? join(root, 'content/traps.json');
  const sources = args.length > 1 ? args.slice(1) : [join(root, 'content')];
  const files = sources.flatMap(jsonFiles).map((f) => JSON.parse(readFileSync(f, 'utf8')));
  const shared = existsSync(trapFile) ? JSON.parse(readFileSync(trapFile, 'utf8')) : [];
  const local = files.flatMap((f) => (f.replies ?? []).flatMap((r) => r.localTraps ?? []));
  const traps = [...(Array.isArray(shared) ? shared : shared.traps ?? []), ...local];
  const sentences = files.flatMap(corpusSentences);
  const hits = corpusHits(traps, sentences);
  hits.forEach((h) => console.error(`HIT ${h.trap} in ${h.where}: "${h.text}"`));
  console.log(hits.length ? `${hits.length} false positive(s).` : `OK: ${traps.length} traps, ${sentences.length} sentences, no hits.`);
  return hits.length ? 1 : 0;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) process.exit(main(process.argv.slice(2)));
