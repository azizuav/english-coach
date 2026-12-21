// Listening step for one story segment: predict → listen (no text) → questions → check with text
// (whole-sentence highlight, tap a word for its meaning, save a sentence) → listen again (+ summary at
// the story's end) → one unscored pronunciation minute. Word-boundary events are never used.

import { h, card, en, mixed, toast } from '../ui.js';
import { newCard, gradeCard } from '../srs.js';
import { put } from '../db.js';
import { saveProfile } from '../profile.js';
import { hasArabic } from '../match.js';
import { POINTS } from '../lesson.js';
import { segmentOf, pronSentences, glossFor, answerFeedback, shuffleQuestion, pronDiff, pronMissing, MAX_SAVED_SENTENCES } from '../listen.js';
import { englishField, modelBlock, diffView, feedback, keyboardNote } from './widgets.js';

const missingLine = (words) => (words.length
  ? h('p', { class: 'muted' }, 'كلمات ما انكتبت: ', en(words.join(' ')))
  : h('p', { class: 'muted' }, 'كل الكلمات انكتبت.'));

const PLAY_FAIL = 'الصوت ما اشتغل على هذا الجهاز. تقدر تقرأ النص وتكمل.';

export function listeningStep(ctx) {
  const seg = segmentOf(ctx.catalog, ctx.plan.listen);
  if (!seg) return ctx.finishStep();
  const { story, segment, last } = seg;
  const st = ctx.state('listen');
  st.stage ??= 'predict';
  st.t0 ??= Date.now();
  st.correct ??= 0;
  st.saved ??= [];
  const sentences = segment.sentences.map((s) => s.en);
  let slow = false;

  const go = (stage) => { st.stage = stage; ctx.persist(); render(); };
  const title = card(h('p', { class: 'muted small' }, story.title_ar ?? ''), h('h2', { dir: 'ltr', lang: 'en' }, story.title_en));

  /** Plays all sentences; `rows` (optional) get the "speaking" highlight, one sentence at a time. */
  function play(rows) {
    ctx.speaker.queue(sentences, { slow,
      onSentence: (i) => rows?.forEach((r, j) => r.classList.toggle('speaking', i === j)),
      onEnd: () => rows?.forEach((r) => r.classList.remove('speaking')),
      onError: () => toast(PLAY_FAIL) });
  }

  const slowToggle = () => {
    const b = h('button', { class: 'btn', type: 'button', 'aria-pressed': 'false', onclick: () => {
      slow = !slow;
      b.setAttribute('aria-pressed', String(slow));
    } }, 'بطيء');
    return b;
  };

  const playBar = (rows) => h('div', { class: 'row' },
    h('button', { class: 'btn primary', type: 'button', onclick: () => play(rows) }, 'شغّل'),
    h('button', { class: 'btn', type: 'button', onclick: () => ctx.speaker.stop() }, 'وقّف'), slowToggle());

  const next = (label, stage) => [h('button', { class: 'btn primary block', onclick: () => go(stage) }, label)];

  const STAGES = {
    predict: () => ({ body: [title, card(h('h2', {}, 'وش تتوقع؟'), h('p', {}, mixed(segment.predict_ar)))],
      actions: [h('button', { class: 'btn primary block', onclick: () => { st.stage = 'listen'; ctx.persist(); play(); render(); } }, 'اسمع')] }),
    listen: () => ({ body: [title, card(h('p', {}, 'اسمع بدون نص، وبعدها جاوب.'), playBar())], actions: next('جاوب الأسئلة', 'questions') }),
    questions: () => questionsView(),
    check: () => checkView(),
    relisten: () => relistenView(),
    pron: () => pronView(),
  };

  function questionsView() {
    const answered = new Set();
    const box = h('div');
    const cont = h('button', { class: 'btn primary block', disabled: true, onclick: () => go('check') }, 'تأكد من النص');
    segment.questions.forEach((original, qi) => {
      const q = shuffleQuestion(original, `${segment.id}:${qi}:${ctx.today}`);
      const fb = h('div');
      const opts = q.options.map((o, oi) => h('button', { class: 'btn opt', dir: 'ltr', lang: 'en', onclick: () => {
        if (answered.has(qi)) return;
        answered.add(qi);
        const r = answerFeedback(q, oi);
        if (r.correct) st.correct += 1;
        opts.forEach((b, j) => b.classList.toggle('right', j === q.answer));
        if (!r.correct) opts[oi].classList.add('wrong');
        fb.replaceChildren(feedback(r.correct ? 'ok' : 'near', r.correct ? 'صح!' : 'مو هذا.'), h('p', { class: 'muted' }, mixed(r.explain)));
        cont.disabled = answered.size < segment.questions.length;
      } }, o));
      box.append(h('div', { class: 'question' }, h('p', { class: 'prompt', ...(q.q_en ? { dir: 'ltr', lang: 'en' } : {}) }, q.q_ar ?? q.q_en), opts, fb));
    });
    return { body: [card(box)], actions: [cont] };
  }

  async function saveSentence(s, btn) {
    if (st.saved.length >= MAX_SAVED_SENTENCES) return toast('يكفي جملتين اليوم');
    st.saved.push(s.id);
    btn.disabled = true;
    await ctx.putCard(gradeCard(newCard(s.id, 'sentence', ctx.today), 'good', ctx.today));
    ctx.persist();
    toast('انحفظت للمراجعة');
  }

  function checkView() {
    const rows = segment.sentences.map((s) => {
      const gloss = h('div');
      const saveBtn = h('button', { class: 'btn small', type: 'button', disabled: st.saved.includes(s.id), onclick: () => saveSentence(s, saveBtn) }, 'احفظ الجملة');
      const words = s.en.split(' ').map((w) => {
        const g = glossFor(story, w);
        return h('button', { class: `word${g ? ' gloss' : ''}`, type: 'button', onclick: () => g && showGloss(gloss, g, s) }, w);
      });
      return h('div', { class: 'sentence' },
        h('div', { class: 'en-text', dir: 'ltr', lang: 'en' }, words.flatMap((w) => [w, ' '])),
        gloss, h('p', { class: 'ar-text', lang: 'ar' }, s.ar),
        h('div', { class: 'row' }, h('button', { class: 'btn small', type: 'button', onclick: () => ctx.speaker.say(s.en, { slow }) }, 'سمّعني'), saveBtn));
    });
    return { body: [title, card(playBar(rows), ...rows)], actions: next('أعد السماع', 'relisten') };
  }

  /** The meaning appears right under the tapped sentence; a word without a catalog item can save its sentence instead. */
  function showGloss(slot, g, sentence) {
    document.querySelectorAll('.gloss-box').forEach((el) => el.remove());
    const known = g.itemId && ctx.catalog.itemById.get(g.itemId);
    const addItem = known && !ctx.cardMap.has(`item:${g.itemId}`)
      ? h('button', { class: 'btn small', onclick: async (e) => {
        e.target.disabled = true;
        await ctx.putCard(gradeCard(newCard(g.itemId, 'item', ctx.today), 'good', ctx.today));
        toast('انضافت للمراجعة');
      } }, 'أضف للمراجعة') : null;
    const addSentence = !known && !st.saved.includes(sentence.id)
      ? h('button', { class: 'btn small', onclick: (e) => saveSentence(sentence, e.target) }, 'احفظ جملتها للمراجعة') : null;
    slot.replaceChildren(h('div', { class: 'gloss-box', role: 'status' }, en(g.word), ' = ', g.ar, addItem || addSentence ? h('div', {}, addItem ?? addSentence) : null));
  }

  function relistenView() {
    const marks = last && story.summary_model_en;
    const slot = h('div');
    const field = marks ? englishField({ rows: 3 }) : null;
    const compare = () => {
      if (hasArabic(field.value)) return slot.replaceChildren(keyboardNote());
      slot.replaceChildren(h('p', { class: 'muted small' }, 'ملخص نموذجي (قارن بدون درجة):'), modelBlock(ctx.speaker, story.summary_model_en));
    };
    const hasPron = pronSentences(segment, ctx.profile.pronSkips).length > 0;
    return { body: [card(h('p', {}, 'اسمع مرة ثانية، وركّز على اللي فاتك.'), playBar(),
      marks ? h('div', {}, h('h2', {}, 'لخّص القصة بجملتين بالإنجليزي'), field,
        h('button', { class: 'btn block', onclick: compare }, 'قارن'), slot) : null)],
    actions: next(hasPron ? 'دقيقة النطق' : 'خلّصت', hasPron ? 'pron' : 'done') };
  }

  function pronView() {
    const list = pronSentences(segment, ctx.profile.pronSkips);
    const rows = list.map((s) => {
      const slot = h('div');
      const field = englishField({ placeholder: 'اختياري: قلها بمايك الكيبورد' });
      const compare = () => { if (field.value.trim()) slot.replaceChildren(diffView(pronDiff(field.value, s.en)), missingLine(pronMissing(field.value, s.en)),
        h('p', { class: 'muted small' }, 'هذا وش كتب الجوال من صوتك. الفرق للمعلومة فقط، بدون درجة.')); };
      return h('div', { class: 'question' }, modelBlock(ctx.speaker, s.en),
        h('div', { class: 'row' }, h('button', { class: 'btn', onclick: () => ctx.speaker.say(s.en) }, 'كرّر ورايّ'),
          h('button', { class: 'btn', onclick: () => ctx.speaker.say(s.en, { slow: true }) }, 'بطيء')),
        field, h('button', { class: 'btn block', onclick: compare }, 'قارن'), slot);
    });
    const skip = async () => { await saveProfile({ pronSkips: ctx.profile.pronSkips + 1 }); ctx.profile.pronSkips += 1; go('done'); };
    return { body: [card(h('h2', {}, 'دقيقة النطق'), h('p', { class: 'muted' }, 'كرّر الجملة بصوت عالي. بدون درجة.'), ...rows)],
      actions: [h('button', { class: 'btn primary block', onclick: () => go('done') }, 'خلّصت'),
        h('button', { class: 'btn secondary block', onclick: skip }, 'تخطّي')] };
  }

  async function done() {
    ctx.speaker.stop();
    await put('listens', { id: `${segment.id}:${ctx.today}`, date: ctx.today, kind: 'story', storyId: story.id, segmentId: segment.id,
      minutes: Math.round(Math.min(10, (Date.now() - st.t0) / 6000)) / 10, correct: st.correct, total: segment.questions.length });
    ctx.addPoints(POINTS.listen);
    ctx.finishStep();
  }

  function render() {
    if (st.stage === 'done') return done();
    return ctx.show(STAGES[st.stage]());
  }

  render();
}
