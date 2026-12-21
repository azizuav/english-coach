// Reply step: write a reply (two attempts, one trap hint, model any time), then re-tests of older
// replies (one attempt, auto-graded). Dictation is the keyboard mic; the app never scores sound.

import { h, card, mixed } from '../ui.js';
import { put } from '../db.js';
import { gradeCard } from '../srs.js';
import { tokens } from '../match.js';
import { logReply, logRetest, logHint, logTrap, logModelFirst } from '../log.js';
import { POINTS } from '../lesson.js';
import { resolveReply } from '../catalog.js';
import { evaluateAttempt, replyPoints, retestCard, retestGrade, attemptRecord, replyPrompt } from '../reply.js';
import { englishField, modelBlock, diffView, diffLegend, feedback, keyboardNote, enList } from './widgets.js';

const NOTES = {
  voice: 'قلها بصوت أول (اختياري، ما ينسجّل) وبعدين اكتبها.',
  questions: 'اكتب أسئلتك، سؤال في كل سطر.',
  retell: 'أعد القصة بكلماتك.',
};

export function replyStep(ctx) {
  const st = ctx.state('reply');
  st.idx ??= 0;
  const queue = [...ctx.plan.replyIds.map((id) => ({ retest: false, replyId: id })),
    ...ctx.plan.retestIds.map((id) => ({ retest: true, cardId: id, replyId: ctx.cardMap.get(id)?.refId }))];

  const next = () => { st.idx += 1; st.cur = null; ctx.persist(); advance(); };

  function advance() {
    while (st.idx < queue.length && !ctx.catalog.replyById.get(queue[st.idx].replyId)) st.idx += 1;
    if (st.idx >= queue.length) return ctx.finishStep();
    const job = queue[st.idx];
    st.cur ??= { stage: 'write1', t0: Date.now() };
    return render(job, ctx.catalog.replyById.get(job.replyId));
  }

  function render(job, reply) {
    const cur = st.cur;
    const stage = { write1: () => write(job, reply, 1), write2: () => write(job, reply, 2),
      feedback1: () => feedback1(job, reply), model: () => model(job, reply) }[cur.stage];
    stage();
  }

  const setStage = (job, reply, stage) => { st.cur.stage = stage; ctx.persist(); render(job, reply); };
  const evaluate = (reply, text) => evaluateAttempt({ text, reply, catalog: ctx.catalog, unitId: ctx.plan.unitId, typed: !st.cur.dictated });

  function situation(reply, job) {
    const p = replyPrompt(reply);
    return [h('p', { class: 'muted small' }, job.retest ? 'إعادة اختبار: اكتبها بدون تلميح' : (NOTES[reply.format] ?? 'اكتب ردّك بالإنجليزي:')),
      h('p', { class: 'prompt', ...(p.lang === 'en' ? { dir: 'ltr', lang: 'en' } : {}) }, p.text)];
  }

  function write(job, reply, attempt) {
    const cur = st.cur;
    const slot = h('div');
    const counter = reply.minWords ? h('p', { class: 'field-hint' }, `الطول المطلوب: ${reply.minWords} كلمة أو أكثر`) : null;
    const field = englishField({ rows: reply.minWords ? 6 : 3, value: attempt === 2 ? cur.text1 : '', onInput: (v) => {
      if (counter) counter.textContent = `${tokens(v).length} من ${reply.minWords} كلمة`;
    } });
    const dictated = h('input', { type: 'checkbox', checked: cur.dictated, onchange: (e) => { cur.dictated = e.target.checked; } });
    const checks = reply.format === 'message' && reply.selfCheck_ar?.length
      ? h('div', {}, h('p', { class: 'muted small' }, 'راجع قبل ما تتحقق:'), h('ul', { class: 'checklist' }, reply.selfCheck_ar.map((t) => h('li', {}, t)))) : null;
    const hint = attempt === 2 && cur.hintShown ? hintBox(reply, evaluate(reply, cur.text1)) : null;
    const submit = () => {
      const res = evaluate(reply, field.value);
      if (res.status === 'arabic') return slot.replaceChildren(keyboardNote());
      if (res.status === 'empty') return field.focus();
      attempt === 1 ? first(job, reply, field.value, res) : second(job, reply, field.value, res);
    };
    const showNow = () => { cur.modelFirst = attempt === 1; setStage(job, reply, 'model'); };
    ctx.show({
      body: [card(...situation(reply, job), hint, field, counter, h('label', { class: 'field-hint' }, dictated, ' كتبتها بمايك الكيبورد'), checks, slot)],
      actions: [h('button', { class: 'btn primary block', onclick: submit }, 'تحقق'),
        h('button', { class: 'btn secondary block', onclick: showNow }, 'وريني الجواب الحين')],
    });
    field.focus({ preventScroll: true });
  }

  function first(job, reply, text, res) {
    const cur = st.cur;
    Object.assign(cur, { text1: text, ok1: res.ok, trapId: res.trap?.id ?? null });
    if (res.trap) ctx.updateLog((l) => logTrap(l, res.trap.id));
    setStage(job, reply, res.ok || job.retest ? 'model' : 'feedback1');
  }

  function second(job, reply, text, res) {
    Object.assign(st.cur, { text2: text, ok2: res.ok });
    setStage(job, reply, 'model');
  }

  function hintBox(reply, res) {
    const lines = [];
    if (res.trap) lines.push(h('p', {}, mixed(res.trap.tip_ar)));
    if (res.tooShort) lines.push(h('p', {}, `الرد أقصر من المطلوب (${reply.minWords} كلمة).`));
    const missing = res.missing.map((id) => ctx.catalog.itemById.get(id)).filter(Boolean);
    if (missing.length) {
      lines.push(h('p', {}, 'عبارات مهمة ما استخدمتها:'),
        h('ul', { class: 'chunk-list', dir: 'ltr', lang: 'en' }, missing.map((c) => h('li', { class: 'miss' }, c.en))));
    }
    if (!lines.length) lines.push(h('p', {}, mixed(reply.tip_ar ?? 'راجع ردّك وجرّب مرة ثانية.')));
    return h('div', { class: 'hint-box' }, lines);
  }

  function feedback1(job, reply) {
    const res = evaluate(reply, st.cur.text1);
    const slot = h('div');
    const hint = h('button', { class: 'btn block', onclick: () => {
      if (!st.cur.hintShown) { st.cur.hintShown = true; ctx.updateLog(logHint); ctx.persist(); }
      hint.remove();
      slot.replaceChildren(hintBox(reply, res));
    } }, 'تلميح');
    ctx.show({
      body: [card(...situation(reply, job), feedback('near', 'قريب! جرّب مرة ثانية.'), diffView(res.diff), diffLegend(), hint, slot)],
      actions: [h('button', { class: 'btn primary block', onclick: () => setStage(job, reply, 'write2') }, 'محاولة ثانية'),
        h('button', { class: 'btn secondary block', onclick: () => setStage(job, reply, 'model') }, 'وريني الجواب الحين')],
    });
  }

  async function finalize(job, reply) {
    const cur = st.cur;
    if (cur.final) return;
    cur.final = true;
    const dur = Math.min(300, (Date.now() - cur.t0) / 1000);
    const base = { reply, date: ctx.today, text1: cur.text1 ?? '', text2: cur.text2 ?? null, hintShown: Boolean(cur.hintShown),
      durationSec: dur, modelFirst: Boolean(cur.modelFirst), trapHits: cur.trapId ? [cur.trapId] : [], ok1: Boolean(cur.ok1), typed: !cur.dictated };
    await put('attempts', attemptRecord({ ...base, kind: job.retest ? 'retest' : 'reply' }));
    ctx.count('replies');
    if (job.retest) return finalizeRetest(job, cur);
    await ctx.updateLog((l) => logReply(cur.modelFirst ? logModelFirst(l) : l, { ok1: base.ok1, ok2: cur.text2 == null ? null : Boolean(cur.ok2) }));
    ctx.addPoints(replyPoints({ modelFirst: base.modelFirst, ok1: base.ok1 }));
    if (!ctx.cardMap.has(`reply:${reply.id}`)) await ctx.putCard(retestCard(reply.id, base, ctx.today));
    ctx.persist();
  }

  async function finalizeRetest(job, cur) {
    const ok = Boolean(cur.ok1) && !cur.modelFirst;
    await ctx.putCard(gradeCard(ctx.cardMap.get(job.cardId), retestGrade(ok), ctx.today));
    await ctx.updateLog((l) => logRetest(l, ok));
    if (ok) ctx.addPoints(POINTS.review);
    ctx.persist();
  }

  function resultLine(job) {
    const c = st.cur;
    if (c.modelFirst) return null;
    if (job.retest) return c.ok1 ? feedback('ok', 'زين! ثبّتها.') : feedback('near', 'ما ثبتت بعد — بترجع لك قريب.');
    if (c.ok1) return feedback('ok', 'ممتاز!');
    return c.ok2 ? feedback('ok', 'زين! الحين صح.') : feedback('near', 'قارن ردّك بالنموذج.');
  }

  function chunkList(reply, text) {
    const used = text ? evaluate(reply, text) : null;
    const chunks = resolveReply(ctx.catalog, reply).keyChunks;
    if (!chunks.length) return null;
    return h('ul', { class: 'chunk-list', dir: 'ltr', lang: 'en' }, chunks.map((c) =>
      h('li', { class: used ? (used.missing.includes(c.id) ? 'miss' : 'used') : '' }, c.en)));
  }

  async function model(job, reply) {
    await finalize(job, reply);
    const text = st.cur.text2 ?? st.cur.text1;
    const res = text ? evaluate(reply, text) : null;
    ctx.show({
      body: [card(...situation(reply, job), resultLine(job),
        res?.status === 'ok' ? h('div', {}, h('p', { class: 'muted small' }, 'ردّك:'), diffView(res.diff), diffLegend()) : null,
        h('p', { class: 'muted small' }, 'النموذج:'), modelBlock(ctx.speaker, reply.model_en),
        reply.alternatives_en?.length ? h('div', {}, h('p', { class: 'muted small' }, 'بدائل مقبولة:'), enList(reply.alternatives_en)) : null,
        chunkList(reply, text), reply.tip_ar ? h('p', { class: 'muted' }, mixed(reply.tip_ar)) : null)],
      actions: [h('button', { class: 'btn primary block', onclick: next }, 'التالي')],
    });
  }

  advance();
}

