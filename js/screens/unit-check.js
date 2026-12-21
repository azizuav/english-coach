// Unit check (soft gate, day 3 of the next unit): 10 chunks + the check replies, auto-scored.
// Under 60% means one "يوم تثبيت" — nothing is ever locked.

import { h, screen, card } from '../ui.js';
import { put } from '../db.js';
import { getProfile, saveProfile } from '../profile.js';
import { matchAnswer, hasArabic, usesChunkLoosely, chunkForms, slotHint } from '../match.js';
import { gradeCard } from '../srs.js';
import { studyDay } from '../queue.js';
import { loadCatalog, unitItems, resolveReply } from '../catalog.js';
import { previousCheckUnit } from '../lesson.js';
import { loadCards, saveCard } from '../deck.js';
import { evaluateAttempt, replyPrompt } from '../reply.js';
import { pickCheckItems, chunkPassed, scoreCheck, needsStrengthen, checkRecord, checkReplies, checkSteps, replyPassed } from '../check.js';
import { englishField, keyboardNote } from './widgets.js';

const notice = (text) => screen({ title: 'فحص الوحدة', back: '#/', body: [card(h('p', {}, text))],
  actions: [h('a', { class: 'btn primary block', href: '#/' }, 'الرئيسية')] });

export async function checkScreen() {
  const profile = await getProfile();
  const catalog = await loadCatalog(profile.contentPhase);
  const unit = catalog?.unitById.get(profile.currentUnit) ?? catalog?.units[0];
  const prev = unit && previousCheckUnit(catalog, unit.id);
  if (!prev) return notice('ما فيه فحص جاهز الحين.');
  const today = studyDay();
  const cards = await loadCards();
  const chunks = pickCheckItems(unitItems(catalog, prev));
  const steps = checkSteps(chunks, checkReplies(prev, catalog.replyById));
  if (!steps.length) return notice('الوحدة هذي ما فيها فحص بعد.');
  const chunkResults = [];
  const replyResults = [];
  const root = h('div');
  const show = (view) => root.replaceChildren(view);

  function ask(i) {
    if (i >= steps.length) return finish();
    const step = steps[i];
    const slot = h('div');
    const field = englishField({ rows: step.reply ? 3 : 1, onEnter: step.item ? () => submit() : null });
    const prompt = step.item ? { text: step.item.ar, lang: 'ar' } : replyPrompt(step.reply);
    const submit = () => {
      if (hasArabic(field.value)) return slot.replaceChildren(keyboardNote());
      if (step.item) {
        const kind = usesChunkLoosely(field.value, step.item) ? 'exact' : matchAnswer(field.value, chunkForms(step.item).map((f) => f.join(' ')));
        chunkResults.push(chunkPassed(kind));
      } else {
        const res = evaluateAttempt({ text: field.value, reply: step.reply, catalog, unitId: unit.id });
        replyResults.push(replyPassed(res, field.value, resolveReply(catalog, step.reply).keyChunks ?? [], usesChunkLoosely));
      }
      ask(i + 1);
    };
    show(screen({ title: 'فحص الوحدة', back: '#/', body: [card(h('p', { class: 'muted small' }, 'اكتبها بالإنجليزي:'),
      h('p', { class: 'prompt', ...(prompt.lang === 'en' ? { dir: 'ltr', lang: 'en' } : {}) }, prompt.text),
      step.item && slotHint(step.item) ? h('p', { class: 'muted small' }, `كمّل بـ: (${slotHint(step.item)})`) : null, field, slot)],
    actions: [h('button', { class: 'btn primary block', onclick: submit }, 'التالي')] }));
    field.focus({ preventScroll: true });
  }

  async function finish() {
    const score = scoreCheck(chunkResults, replyResults);
    const weak = needsStrengthen(score);
    await put('checks', checkRecord({ unitId: prev.id, date: today, score, parts: { chunks: chunkResults, replies: replyResults } }));
    const byId = new Map(cards.map((c) => [c.id, c]));
    await Promise.all(chunks.filter((_, i) => !chunkResults[i]).map((it) => byId.get(`item:${it.id}`))
      .filter(Boolean).map((c) => saveCard(gradeCard(c, 'again', today))));
    if (weak) await saveProfile({ strengthen: true });
    show(screen({ title: 'نتيجة الفحص', back: '#/', actions: [h('a', { class: 'btn primary block', href: '#/' }, 'الرئيسية')],
      body: [card(h('h2', {}, `${Math.round(score * 100)}%`),
        h('p', {}, weak ? 'بكرة يوم تثبيت: بدون جديد، نقوّي الضعيف. ما يقفل عليك شي.' : 'ممتاز! الوحدة ثابتة عندك.'))] }));
  }

  ask(0);
  return root;
}

