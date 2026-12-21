// Pattern of the day: a short Arabic explanation, then a few typed drills from Arabic prompts.
// A missed drill becomes a review card; nothing is scored out loud.

import { h, card, en, mixed } from '../ui.js';
import { matchAnswer, hasArabic } from '../match.js';
import { newCard } from '../srs.js';
import { pickDrills } from '../lesson.js';
import { englishField, progressBar, modelBlock, feedback, keyboardNote } from './widgets.js';

const RESULT = { exact: ['ok', 'زين! صح.'], close: ['near', 'قريب جداً — انتبه للإملاء.'], miss: ['near', 'مو هذا. شوف الجواب.'] };

export function patternStep(ctx) {
  const st = ctx.state('pattern');
  const pattern = ctx.catalog.patternById.get(ctx.plan.patternId);
  if (!pattern) return ctx.finishStep();
  const drills = pickDrills(pattern.drills, ctx.plan.unitDay, ctx.plan.budget.pattern >= 3 ? 3 : 2);
  st.idx ??= -1; // -1 = the explanation

  const next = () => { st.idx += 1; ctx.persist(); advance(); };

  function advance() {
    if (st.idx < 0) return explain();
    return st.idx >= drills.length ? ctx.finishStep() : drill(drills[st.idx]);
  }

  function explain() {
    ctx.show({
      body: [card(h('h2', {}, pattern.title_ar), h('p', {}, mixed(pattern.explain_ar)),
        h('p', { class: 'model', dir: 'ltr', lang: 'en' }, pattern.formula),
        ...(pattern.examples ?? []).slice(0, 2).map((x) => h('p', {}, en(x.en), h('span', { class: 'muted' }, ` — ${x.ar}`))))],
      actions: [h('button', { class: 'btn primary block', onclick: next }, 'ابدأ التمرين')],
    });
  }

  async function missed(d) {
    const id = `drill:${d.id}`;
    if (!ctx.cardMap.has(id)) await ctx.putCard(newCard(d.id, 'drill', ctx.today));
  }

  function drill(d) {
    const slot = h('div');
    const field = englishField({ onEnter: check });
    function check() {
      if (!field.value.trim()) return field.focus();
      if (hasArabic(field.value)) return slot.replaceChildren(keyboardNote());
      const kind = matchAnswer(field.value, [d.answer_en, ...(d.alternatives ?? [])]);
      if (kind === 'miss') missed(d);
      result(d, kind, field.value);
    }
    ctx.show({
      body: [progressBar(st.idx, drills.length), card(h('p', { class: 'muted small' }, 'اكتبها بالإنجليزي:'), h('p', { class: 'prompt' }, d.prompt_ar), field, slot)],
      actions: [h('button', { class: 'btn primary block', onclick: check }, 'تحقق')],
    });
    field.focus({ preventScroll: true });
  }

  function result(d, kind, text) {
    const [tone, line] = RESULT[kind];
    ctx.show({
      body: [progressBar(st.idx, drills.length), card(h('p', { class: 'prompt' }, d.prompt_ar),
        h('p', { dir: 'ltr', lang: 'en', class: 'muted' }, text), feedback(tone, line), modelBlock(ctx.speaker, d.answer_en))],
      actions: [h('button', { class: 'btn primary block', onclick: next }, 'التالي')],
    });
  }

  advance();
}
