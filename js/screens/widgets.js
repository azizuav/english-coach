// Small building blocks shared by the lesson screens.

import { h, en } from '../ui.js';

/** Single-line / multi-line English field: LTR, no autocorrect (it would hide the mistakes we look for). */
export function englishField({ value = '', rows = 1, onInput, onEnter, placeholder = '' } = {}) {
  const attrs = { class: 'field ltr-field', dir: 'ltr', lang: 'en', autocapitalize: 'off', autocorrect: 'off',
    autocomplete: 'off', spellcheck: 'false', placeholder };
  const el = rows > 1 ? h('textarea', { ...attrs, rows }) : h('input', { ...attrs, type: 'text' });
  el.value = value;
  if (onInput) el.addEventListener('input', () => onInput(el.value));
  if (onEnter) el.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); onEnter(); } });
  return el;
}

export const progressBar = (done, total) => h('div', { class: 'progress', role: 'progressbar', 'aria-valuemin': 0,
  'aria-valuemax': total, 'aria-valuenow': done }, h('span', { style: `width:${total ? Math.round((done / total) * 100) : 0}%` }));

/** Speaker button; hidden when the browser has no speech. */
export function speakButton(speaker, text, label = 'سمّعني') {
  if (!speaker?.available) return null;
  return h('button', { class: 'btn', type: 'button', onclick: () => speaker.say(text) }, label);
}

const DIFF_CLASS = { green: 'df-green', grey: 'df-grey', amber: 'df-amber' };

/** The attempt as coloured words: green used, grey ignored, amber to fix. */
export function diffView(diff) {
  return h('p', { class: 'diff', dir: 'ltr', lang: 'en' }, diff.flatMap((d) => [h('span', { class: DIFF_CLASS[d.color] }, d.word), ' ']));
}

export const diffLegend = () => h('p', { class: 'legend' }, 'أخضر: استخدمته · رمادي: ما يضر · برتقالي: عدّله');

/** A line of Arabic feedback: tone = ok | near | miss. */
export const feedback = (tone, text) => h('p', { class: `feedback ${tone}`, role: 'status' }, text);

export const keyboardNote = () => feedback('near', 'غيّر الكيبورد للإنجليزي وجرّب مرة ثانية.');

/** Model answer block with a speaker. */
export const modelBlock = (speaker, model) => h('div', {},
  h('div', { class: 'model', dir: 'ltr', lang: 'en' }, model), speakButton(speaker, model));

export const enList = (items) => h('ul', { class: 'alt-list' }, items.map((t) => h('li', {}, en(t))));
