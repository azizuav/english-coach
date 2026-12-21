// "Then vs now": the first answer to an anchor reply beside a new answer 7+ days later. No score.

import { h, screen, card, formatDate } from '../ui.js';
import { put } from '../db.js';
import { getProfile, saveProfile } from '../profile.js';
import { studyDay } from '../queue.js';
import { loadCatalog } from '../catalog.js';
import { loadAttempts } from '../session.js';
import { anchorToRepeat, pickThenNow } from '../calibration.js';
import { evaluateAttempt, attemptRecord, replyPrompt } from '../reply.js';
import { englishField, keyboardNote, modelBlock } from './widgets.js';
import { createSpeaker } from './voice.js';

const back = [h('a', { class: 'btn primary block', href: '#/' }, 'الرئيسية')];
const textOf = (a) => a.text2 ?? a.text1;

function comparison(reply, pair, speaker) {
  const side = (label, a) => card(h('p', { class: 'muted small' }, `${label} — ${formatDate(a.date)}`),
    textOf(a)?.trim() ? h('p', { dir: 'ltr', lang: 'en' }, textOf(a)) : h('p', { class: 'muted' }, 'ما كتبت ردّ هذي المرة (شفت النموذج أول).'));
  return screen({ title: 'قبل وبعد', back: '#/', actions: back, body: [
    h('p', { class: 'muted' }, 'بدون درجة. بس شوف الفرق بنفسك.'),
    h('div', { class: 'side-by-side' }, side('ردّك قبل', pair.then), side('ردّك الحين', pair.now)),
    card(h('p', { class: 'muted small' }, 'النموذج:'), modelBlock(speaker, reply.model_en))] });
}

export async function thenNowScreen() {
  const profile = await getProfile();
  const catalog = await loadCatalog(profile.contentPhase);
  const attempts = await loadAttempts();
  const today = studyDay();
  const anchors = [...(catalog?.replyById.values() ?? [])].filter((r) => r.anchor).map((r) => r.id);
  const speaker = await createSpeaker(profile);
  const id = anchorToRepeat(attempts, anchors, today);
  if (id) return ask(profile, catalog, catalog.replyById.get(id), attempts, speaker, today);
  const done = pickThenNow(attempts, anchors);
  if (done) return showResult(profile, catalog.replyById.get(done.replyId), done, speaker, today);
  return screen({ title: 'قبل وبعد', back: '#/', actions: back, body: [card(h('p', {}, 'ما فيه موقف جاهز للمقارنة بعد. يظهر بعد أسبوع من أول رد.'))] });
}

async function showResult(profile, reply, pair, speaker, today) {
  await saveProfile({ offers: { ...profile.offers, thenNow: today } });
  return comparison(reply, pair, speaker);
}

function ask(profile, catalog, reply, attempts, speaker, today) {
  const root = h('div');
  const slot = h('div');
  const field = englishField({ rows: 4 });
  const p = replyPrompt(reply);
  const submit = async () => {
    const res = evaluateAttempt({ text: field.value, reply, catalog, unitId: profile.currentUnit });
    if (res.status === 'arabic') return slot.replaceChildren(keyboardNote());
    if (res.status !== 'ok') return field.focus();
    const now = attemptRecord({ reply, date: today, text1: field.value, ok1: res.ok });
    await put('attempts', now);
    const then = attempts.filter((a) => a.replyId === reply.id && a.kind === 'reply').sort((a, b) => a.date.localeCompare(b.date))[0];
    await saveProfile({ offers: { ...profile.offers, thenNow: today } });
    root.replaceChildren(comparison(reply, { then, now }, speaker));
  };
  root.append(screen({ title: 'قبل وبعد', back: '#/', body: [card(
    h('p', { class: 'muted small' }, 'أجب عن نفس الموقف مرة ثانية، بدون ما ترجع لردّك القديم:'),
    h('p', { class: 'prompt', ...(p.lang === 'en' ? { dir: 'ltr', lang: 'en' } : {}) }, p.text), field, slot)],
  actions: [h('button', { class: 'btn primary block', onclick: submit }, 'قارن')] }));
  return root;
}
