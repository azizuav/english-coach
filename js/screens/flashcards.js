// Review step: Arabic → English flashcards. Young cards are typed first and the matcher suggests the
// grade (it can be lowered, a miss never raised). Mature cards are self-graded. Seeing the model
// before trying counts as "نسيت" with no points and no message.

import { h, card, en } from '../ui.js';
import { gradeCard, isYoung, suggestGrade, allowedGrade, modelFirstGrade, GRADES, GRADE_LABELS } from '../srs.js';
import { matchAnswer, usesChunk } from '../match.js';
import { logCard, logModelFirst } from '../log.js';
import { cardView } from '../deck.js';
import { POINTS } from '../lesson.js';
import { englishField, progressBar, modelBlock, feedback, keyboardNote } from './widgets.js';

const FEEDBACK = {
  exact: ['ok', 'زين! جوابك صح.'],
  close: ['near', 'قريب جداً — انتبه للإملاء.'],
  miss: ['near', 'مو هذا. شوف الجواب.'],
};
const GUIDE = 'نسيت: ما تذكّرتها · صعب: بعد تفكير · تمام: تذكّرتها · سهل: فوراً';

export function reviewStep(ctx) {
  const st = ctx.state('review');
  st.idx ??= 0;
  const ids = ctx.plan.reviewIds;
  const next = () => { st.idx += 1; ctx.persist(); advance(); };

  function advance() {
    while (st.idx < ids.length) {
      const c = ctx.cardMap.get(ids[st.idx]);
      const view = c && c.lastReview !== ctx.today ? cardView(c, ctx.catalog) : null;
      if (view) return ask(c, view);
      st.idx += 1;
    }
    return ctx.finishStep();
  }

  const promptEl = (view) => (view.promptLang === 'en'
    ? h('div', {}, h('p', { class: 'muted small' }, 'صحّح الجملة وأعد كتابتها:'), h('p', { class: 'prompt', dir: 'ltr', lang: 'en' }, view.prompt))
    : h('div', {}, h('p', { class: 'muted small' }, 'اكتبها بالإنجليزي:'), h('p', { class: 'prompt' }, view.prompt),
      view.slot ? h('p', { class: 'muted small' }, 'كمّل بـ: ', en(`(${view.slot})`)) : null));

  function apply(c, grade, { modelFirst = false } = {}) {
    ctx.putCard(gradeCard(c, grade, ctx.today));
    ctx.updateLog((l) => (modelFirst ? logModelFirst(logCard(l)) : logCard(l)));
    ctx.count('reviews');
    if (!modelFirst && grade !== 'again') ctx.addPoints(POINTS.review);
  }

  function ask(c, view) {
    const typed = view.fix || isYoung(c);
    const slot = h('div');
    const field = typed ? englishField({ onEnter: check }) : null;
    function check() {
      const kind = view.chunk && usesChunk(field.value, view.chunk) ? 'exact' : matchAnswer(field.value, view.accepted);
      if (kind === 'arabic') return slot.replaceChildren(keyboardNote());
      if (!field.value.trim()) return field.focus();
      reveal(c, view, { kind, text: field.value, suggested: suggestGrade(kind) });
    }
    const showModel = () => { apply(c, modelFirstGrade().grade, { modelFirst: true }); reveal(c, view, { modelFirst: true }); };
    ctx.show({
      body: [progressBar(st.idx, ids.length), card(promptEl(view), field, slot)],
      actions: typed
        ? [h('button', { class: 'btn primary block', onclick: check }, 'تحقق'),
          h('button', { class: 'btn secondary block', onclick: showModel }, 'وريني الجواب')]
        : [h('button', { class: 'btn primary block', onclick: () => reveal(c, view, { suggested: null }) }, 'اعرض الجواب')],
    });
    field?.focus({ preventScroll: true });
  }

  function reveal(c, view, info) {
    const typedLine = info.text ? h('p', { dir: 'ltr', lang: 'en', class: 'muted' }, info.text) : null;
    const [tone, text] = FEEDBACK[info.kind] ?? [];
    const example = view.example ? h('p', { class: 'muted' }, en(view.example.en), ' — ', view.example.ar) : null;
    const body = [progressBar(st.idx, ids.length), card(promptEl(view), typedLine, tone ? feedback(tone, text) : null,
      modelBlock(ctx.speaker, view.model), example, info.suggested === null ? h('p', { class: 'muted small' }, GUIDE) : null)];
    if (info.modelFirst) {
      return ctx.show({ body, actions: [h('button', { class: 'btn primary block', onclick: next }, 'التالي')] });
    }
    const buttons = GRADES.map((g) => {
      const ok = !info.suggested || allowedGrade(info.suggested, g) === g;
      const cls = `btn grade-${g}${g === info.suggested ? ' suggested' : ''}`;
      return h('button', { class: cls, disabled: !ok, onclick: () => { apply(c, g); next(); } }, GRADE_LABELS[g]);
    });
    return ctx.show({ body, actions: [h('div', { class: 'grades' }, buttons)] });
  }

  advance();
}
