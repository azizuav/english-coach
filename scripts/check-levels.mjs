// Compares item CEFR tags in content/phase0.v2.json with the official Oxford 3000/5000 lists.
// Lists are read from research/raw/oxford/*.pdf (git-ignored, never committed) via `pdftotext`,
// or from a cached text dump (o3.txt/o5.txt) in the same folder. Planning use only.
// Usage: node scripts/check-levels.mjs [--json] [content-file]
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const rawDir = path.join(root, 'research', 'raw', 'oxford');
const args = process.argv.slice(2);
const asJson = args.includes('--json');
const contentFile = args.find(a => !a.startsWith('--')) || path.join(root, 'content', 'phase0.v2.json');

const RANK = { A1: 1, A2: 2, B1: 3, B2: 4, C1: 5 };
const BRIDGE_CEILING = 'B1'; // bridge phase = A2+ -> B1
const POS = new Set(['n.', 'v.', 'adj.', 'adv.', 'prep.', 'conj.', 'det.', 'pron.', 'modal', 'auxiliary',
  'exclam.', 'number', 'indefinite', 'definite', 'article', 'adj./adv.', 'det./pron.', 'det./pron./adv.',
  'adv./adj.', 'pron./det.', 'n./adj.', 'v./n.']);

const isPos = t => t.split('/').every(p => POS.has(p));
function loadText(pdf, txt) {
  const p = path.join(rawDir, pdf), t = path.join(rawDir, txt);
  if (fs.existsSync(p)) {
    try { return execFileSync('pdftotext', [p, '-'], { encoding: 'utf8', maxBuffer: 1 << 26 }); } catch { /* fall through */ }
  }
  return fs.existsSync(t) ? fs.readFileSync(t, 'utf8') : null;
}
const t3 = loadText('The_Oxford_3000.pdf', 'r3.txt');
const t5 = loadText('The_Oxford_5000.pdf', 'r5.txt');
if (!t3 || !t5) { console.log('lists not found (expected research/raw/oxford/The_Oxford_3000.pdf and The_Oxford_5000.pdf)'); process.exit(0); }

// Parse "headword pos level[, pos level]..." entries from the pdftotext flow.
function parse(text, listName) {
  const toks = text.split(/\s+/).filter(Boolean).filter(t => !/^(M-\)|Oxford|University|Press|\/|\d+)$/.test(t));
  const out = new Map();
  let cur = [];
  const flush = () => {
    if (!cur.length) return;
    let pi = cur.findIndex((t, i) => i > 0 && isPos(t.replace(/,$/, '')));
    if (pi < 0) { cur = []; return; }
    const head = cur.slice(0, pi).join(' ').replace(/ *\([^)]*\)/g, '').replace(/\d+$/, '').replace(/,$/, '');
    const senses = [];
    let posBuf = [];
    for (const t of cur.slice(pi)) {
      const m = t.match(/^(A1|A2|B1|B2|C1|C2)(,?)$/);
      if (m) { senses.push({ pos: posBuf.join(' '), level: m[1] }); posBuf = []; } else posBuf.push(t);
    }
    if (senses.length) {
      const key = head.toLowerCase().replace(/ *\([^)]*\)/g, '');
      const arr = out.get(key) || [];
      arr.push(...senses.map(s => ({ ...s, list: listName })));
      out.set(key, arr);
    }
    cur = [];
  };
  for (const tok of toks) {
    // skip title/header lines
    cur.push(tok);
    const m = tok.match(/^(A1|A2|B1|B2|C1|C2)(,?)$/);
    if (m && !m[2]) flush();
  }
  return out;
}
// drop the two header sentences so they do not glue onto the first entry
const strip = s => s.replace(/The Oxford (3000|5000)TM/g, ' ').replace(/The Oxford \d+ is the list[^\n]*\n/g, ' ')
  .replace(/The Oxford \d+ (lists|is)[^\n]*\n/g, ' ');
const ox = parse(strip(t3), 'O3000');
for (const [k, v] of parse(strip(t5), 'O5000')) ox.set(k, [...(ox.get(k) || []), ...v]);

// US -> UK spelling aliases (Oxford lists UK spelling)
const ALIAS = { favor: 'favour', favorite: 'favourite', center: 'centre', color: 'colour', movie: 'film', behavior: 'behaviour' };
function lookup(word) {
  const w = word.toLowerCase().trim();
  for (const k of [w, ALIAS[w], w.replace(/-/g, ' '), w.replace(/-/g, ''), w.replace(/ /g, '')]) {
    if (k && ox.has(k)) return { key: k, senses: ox.get(k), viaAlias: k !== w };
  }
  // base-form for "going to" etc. is not handled: phrases fall to the first/main word below
  return null;
}
const minLevel = senses => senses.map(s => s.level).sort((a, b) => RANK[a] - RANK[b])[0];
const maxLevel = senses => senses.map(s => s.level).sort((a, b) => RANK[b] - RANK[a])[0];

const data = JSON.parse(fs.readFileSync(contentFile, 'utf8'));
const unitOf = new Map(data.units.map(u => [u.id, u]));
const PRIORITY = ['forecast', 'wedding', 'depend', 'lend', 'favor', 'mind', 'opinion', 'except', 'disagree', 'discuss', 'prefer',
  'deal with', 'full-time', 'improve', 'responsible', 'workshop', 'schedule', 'trainer', 'orientation', 'married', 'quiet', 'kid',
  'sick', 'customer', 'give me a hand'];

const rows = [];
for (const it of data.items) {
  if (it.seed) continue;
  for (const h of it.headwords || []) {
    const r = lookup(h);
    let first = null;
    if (!r && h.includes(' ')) first = lookup(h.split(' ')[0]);
    rows.push({
      item: it.id, unit: unitOf.get(it.unitId)?.label, en: it.en, headword: h, tag: it.cefr, source: it.source,
      oxLevel: r ? minLevel(r.senses) : null, oxMax: r ? maxLevel(r.senses) : null,
      oxSenses: r ? r.senses.map(s => `${s.pos} ${s.level}`).join('; ') : null,
      oxList: r ? [...new Set(r.senses.map(s => s.list))].join('+') : null,
      baseWord: first ? { key: first.key, level: minLevel(first.senses) } : null,
    });
  }
}
const lower = rows.filter(r => r.oxLevel && RANK[r.tag] < RANK[r.oxLevel]);
const notInList = rows.filter(r => !r.oxLevel);
const aboveRange = rows.filter(r => r.oxLevel && RANK[r.oxLevel] > RANK[BRIDGE_CEILING]);
const higher = rows.filter(r => r.oxLevel && RANK[r.tag] > RANK[r.oxLevel]);

// priority words: scan headwords AND all item text
const textHits = {};
for (const p of PRIORITY) {
  const re = new RegExp(`(^|[^a-z])${p.replace(/[-\s]/g, '[-\\s]?').replace('give me a hand', 'give (me|you|him|her|us|them) a hand')}`, 'i');
  textHits[p] = data.items.filter(it => !it.seed && re.test([it.en, ...(it.variants || []), it.example_en, ...(it.headwords || [])].join(' | ')))
    .map(it => `${it.id}(${it.cefr})`);
}

const storyText = JSON.stringify([data.stories, data.replies]);
const inStories = {};
for (const p of PRIORITY) inStories[p] = (storyText.match(new RegExp(p.replace(/ /g, '[ -]'), 'gi')) || []).length;
if (asJson) { console.log(JSON.stringify({ lower, notInList, aboveRange, higher, textHits, rows }, null, 1)); process.exit(0); }
const f = r => `${r.item} [${r.unit}] "${r.en}" hw=${r.headword} tag=${r.tag} oxford=${r.oxLevel}${r.oxMax !== r.oxLevel ? '..' + r.oxMax : ''} (${r.oxSenses})`;
console.log(`Items checked: ${data.items.filter(i => !i.seed).length}; headword rows: ${rows.length}; Oxford entries parsed: ${ox.size}`);
console.log(`\n== Tagged LOWER than Oxford (${lower.length}) ==`); lower.forEach(r => console.log(f(r)));
console.log(`\n== Not in Oxford 3000/5000 (${notInList.length}) ==`); notInList.forEach(r => console.log(`${r.item} [${r.unit}] "${r.en}" hw=${r.headword} tag=${r.tag} src=${r.source}` + (r.baseWord ? ` (first word "${r.baseWord.key}" = ${r.baseWord.level})` : '')));
console.log(`\n== Oxford level above bridge ceiling ${BRIDGE_CEILING} (${aboveRange.length}) ==`); aboveRange.forEach(r => console.log(f(r)));
console.log(`\n== Tagged HIGHER than Oxford min (info, ${higher.length}) ==`); higher.forEach(r => console.log(f(r)));
console.log('\n== Priority words ==');
for (const p of PRIORITY) {
  const r = lookup(p) || lookup(p.split(' ')[0]);
  console.log(`${p}: oxford=${r ? r.senses.map(s => `${s.pos} ${s.level}[${s.list}]`).join('; ') : 'NOT LISTED'} | items: ${textHits[p].join(', ') || '(none)'}`);
}
