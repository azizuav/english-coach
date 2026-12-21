// Cards: how a stored card looks on screen (prompt, accepted answers, model) and small storage helpers.

import { getAll, put } from './db.js';
import { chunkForms, slotHint } from './match.js';
import { newCard } from './srs.js';
import { trapsNeedingFix } from './traps.js';

export const loadCards = () => getAll('cards');
export const saveCard = (card) => put('cards', card);

const fixSentence = (trap) => ({ prompt: trap.hits?.[0], accepted: [trap.fix_en], model: trap.fix_en });

/**
 * What to show for a card: { prompt, promptLang: 'ar'|'en', accepted[], model, example?, tip }.
 * Returns null when the content behind the card is not loaded (the card is skipped, not lost).
 */
export function cardView(card, catalog) {
  if (card.kind === 'item') {
    const item = catalog.itemById.get(card.refId);
    if (!item) return null;
    const accepted = chunkForms(item).map((f) => f.join(' '));
    return { prompt: item.ar, promptLang: 'ar', accepted: [item.en, ...accepted], model: item.en, chunk: item, slot: slotHint(item),
      example: item.example_en ? { en: item.example_en, ar: item.example_ar } : null };
  }
  if (card.kind === 'drill') {
    const drill = catalog.drillById.get(card.refId);
    return drill ? { prompt: drill.prompt_ar, promptLang: 'ar', accepted: [drill.answer_en, ...(drill.alternatives ?? [])],
      model: drill.answer_en } : null;
  }
  if (card.kind === 'sentence') {
    const s = catalog.sentenceById.get(card.refId);
    return s ? { prompt: s.ar, promptLang: 'ar', accepted: [s.en], model: s.en } : null;
  }
  if (card.kind === 'fix') {
    const trap = catalog.traps.find((t) => t.id === card.refId);
    return trap?.fix_en && trap.hits?.length ? { ...fixSentence(trap), promptLang: 'en', fix: true } : null;
  }
  return null;
}

/** A trap hit twice earns one "fix the sentence" card — at most one new one per day. */
export function fixCardsToAdd(cards, trapCounts, catalog, today) {
  if (cards.some((c) => c.kind === 'fix' && c.firstSeen === today)) return [];
  const have = cards.filter((c) => c.kind === 'fix').map((c) => c.refId);
  const ids = trapsNeedingFix(trapCounts, have).filter((id) => catalog.traps.some((t) => t.id === id && t.fix_en));
  return ids.slice(0, 1).map((id) => newCard(id, 'fix', today));
}
