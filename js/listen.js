// Listening: story segment helpers (pure). The player itself lives in screens/listening.js.

import { tokens, diffAttempt, missingFrom } from './match.js';

export const PRON_SKIPS_TO_SHRINK = 5;
export const MAX_SAVED_SENTENCES = 2;

export function segmentOf(catalog, ref) {
  const story = catalog.storyById.get(ref.storyId);
  return story ? { story, segment: story.segments[ref.segIdx], last: ref.segIdx === story.segments.length - 1 } : null;
}

/** Sentences for the pronunciation minute: up to 3 with a sound focus; one after 5 skips. */
export function pronSentences(segment, skips = 0) {
  const marked = segment.sentences.filter((s) => s.soundFocus);
  return marked.slice(0, skips >= PRON_SKIPS_TO_SHRINK ? 1 : 3);
}

/** Glossary entry that contains the tapped word (tokens compared after normalizing), or null. */
export function glossFor(story, word) {
  const [token] = tokens(word);
  return story.glossary?.find((g) => tokens(g.word).includes(token)) ?? null;
}

/** Same question with its options in a seeded random order; `answer` follows its option. */
export function shuffleQuestion(question, seed) {
  let s = [...String(seed)].reduce((a, ch) => (Math.imul(a, 31) + ch.charCodeAt(0)) >>> 0, 7) || 1;
  const rand = () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 2 ** 32; };
  const order = question.options.map((_, i) => i);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return { ...question, options: order.map((i) => question.options[i]), answer: order.indexOf(question.answer) };
}

export const answerFeedback = (question, choice) => ({ correct: choice === question.answer, explain: question.explain_ar });

/** Dictated attempt vs the sentence: same green/grey/amber diff, never a score. */
export const pronDiff = (spoken, sentence) => diffAttempt(spoken, [sentence], { strict: true });

/** Words of the sentence the dictated text lacks (shown as information, never counted). */
export const pronMissing = (spoken, sentence) => missingFrom(spoken, sentence);
