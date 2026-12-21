// New + own sentence: meet each new chunk, write a sentence of your own with it (the app only
// checks that the chunk is used), and the chunk becomes a review card due tomorrow.

import { h, card, en } from '../ui.js';
import { newCard, gradeCard } from '../srs.js';
import { usesChunk, hasArabic } from '../match.js';
import { POINTS } from '../lesson.js';
import { englishField, progressBar, modelBlock, feedback, keyboardNote } from './widgets.js';

export function newItemsStep(ctx) {
  const st = ctx.state('new');
  st.idx ??= 0;
  const ids = ctx.plan.newIds;

  const next = () => { st.idx += 1; ctx.persist(); advance(); };

  async function learn(item) {
    const fresh = { ...gradeCard(newCard(item.id, 'item', ctx.today), 'good', ctx.today), encounters: 1 };
    await ctx.putCard(fresh);
    ctx.count('new');
    ctx.addPoints(POINTS.newItem);
    next();
  }

  function advance() {
    if (st.idx >= ids.length) return ctx.finishStep();
    const item = ctx.catalog.itemById.get(ids[st.idx]);
    return item ? intro(item) : next();
  }

  function intro(item) {
    const example = item.example_en
      ? h('p', {}, en(item.example_en), h('span', { class: 'muted' }, ` — ${item.example_ar ?? ''}`)) : null;
    const go = () => (st.idx < ctx.plan.ownCount ? own(item) : learn(item));
    ctx.show({
      body: [progressBar(st.idx, ids.length),
        card(h('p', { class: 'muted small' }, 'عبارة جديدة'), modelBlock(ctx.speaker, item.en), h('p', { class: 'prompt' }, item.ar), example)],
      actions: [h('button', { class: 'btn primary block', onclick: go }, 'فهمت')],
    });
  }

  function own(item) {
    let tries = 0;
    const slot = h('div');
    const field = englishField({ rows: 2, onInput: () => slot.replaceChildren() });
    const check = () => {
      if (hasArabic(field.value)) return slot.replaceChildren(keyboardNote());
      if (usesChunk(field.value, item) || tries >= 1) return learn(item);
      tries += 1;
      slot.replaceChildren(feedback('near', 'ما لقينا العبارة في جملتك. حاول تضمّنها كما هي، أو اضغط «كمّل».'));
      go.textContent = 'كمّل';
    };
    const go = h('button', { class: 'btn primary block', onclick: check }, 'تحقق');
    ctx.show({
      body: [progressBar(st.idx, ids.length), card(h('p', { class: 'muted small' }, 'جملتك'),
        h('p', {}, 'اكتب جملة من عندك فيها: ', en(item.en, 'model')), field, slot)],
      actions: [go],
    });
    field.focus({ preventScroll: true });
  }

  advance();
}
