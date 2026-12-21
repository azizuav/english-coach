// The daily lesson: chooser (20/25/30 or light day), then review → new → pattern → listening →
// reply, saved after every step so it resumes where it stopped. Each step module draws itself
// through ctx.show({ body, actions }) and calls ctx.finishStep() when it is done.

import { h, screen, card, choiceList, toast, hideToast } from '../ui.js';
import { currentQuery, go } from '../router.js';
import { getMain, put, getAll } from '../db.js';
import { getProfile, saveProfile, MINUTE_OPTIONS } from '../profile.js';
import { emptyStats, markStudied, streakText, weekProgressText, daysThisWeek } from '../stats.js';
import { studyDay, reviewMinutes } from '../queue.js';
import { isComeback, protectWeek, MODES } from '../modes.js';
import { loadCatalog } from '../catalog.js';
import { buildPlan, comebackStatus, afterLesson } from '../lesson.js';
import { loadCards, saveCard, fixCardsToAdd } from '../deck.js';
import { loadSession, saveSession, newSession, answeredReplyIds, loadAttempts } from '../session.js';
import { loadLog, saveLog, addStepTime, stepTimer, watchVisibility, trapTotals } from '../log.js';
import { measurePace } from '../calibration.js';
import { activateWaitingWorker } from '../content.js';
import { createSpeaker } from './voice.js';
import { progressBar } from './widgets.js';
import { reviewStep } from './flashcards.js';
import { newItemsStep } from './new-items.js';
import { patternStep } from './pattern.js';
import { listeningStep } from './listening.js';
import { replyStep } from './reply-practice.js';

const STEPS = { review: reviewStep, new: newItemsStep, pattern: patternStep, listen: listeningStep, reply: replyStep };
const TITLES = { review: 'مراجعة', new: 'عبارات جديدة', pattern: 'نمط اليوم', listen: 'استماع', reply: 'تمرين الرد' };

const notice = (title, text, ...actions) => screen({ title, back: '#/', body: [card(h('p', {}, text))], actions });

async function loadWorld() {
  const profile = await getProfile();
  const today = studyDay();
  const catalog = await loadCatalog(profile.contentPhase);
  if (!catalog) return { profile, today, catalog: null };
  const [stats, attempts, logs, rawCards] = await Promise.all([getMain('stats', emptyStats()), loadAttempts(), getAll('log'), loadCards()]);
  const added = fixCardsToAdd(rawCards, trapTotals(logs), catalog, today);
  await Promise.all(added.map(saveCard));
  const unit = catalog.unitById.get(profile.currentUnit) ?? catalog.units[0];
  return { profile, today, catalog, stats, attempts, logs, cards: [...rawCards, ...added], unit };
}

function planFor(world, minutes, light) {
  const { profile, today, catalog, cards, stats, attempts, unit } = world;
  const active = isComeback({ lastStudyDate: stats.lastStudyDate, today, cards, reviewMin: reviewMinutes(minutes), pace: profile.pace });
  const cb = comebackStatus({ since: profile.comebackSince, active, today });
  const plan = buildPlan({ catalog, unit, profile, minutes, light, cards, doneReplyIds: answeredReplyIds(attempts),
    comeback: cb.state, strengthen: profile.strengthen, today });
  return { plan, comebackSince: cb.since };
}

export async function lessonScreen() {
  const world = await loadWorld();
  const root = h('div');
  const show = (view) => root.replaceChildren(view);
  if (!world.catalog) return notice('درس اليوم', 'المحتوى ما نزل بعد. افتح التطبيق مع إنترنت مرة وحدة وبعدها يشتغل بدون نت.', homeLink());
  if (world.profile.mode === 'pause') return pauseNotice();
  const session = await loadSession(world.today);
  if (session?.done) return summaryView(world, session);
  if (session) start(world, session, show);
  else if (currentQuery() === 'light' || MODES[world.profile.mode].minutes != null) await begin(world, null, true, show);
  else show(chooser(world, show));
  return root;
}

const homeLink = () => h('a', { class: 'btn primary block', href: '#/' }, 'الرئيسية');

function pauseNotice() {
  const resume = h('button', { class: 'btn primary block', onclick: async () => { await saveProfile({ mode: 'normal' }); location.hash = '#/'; } }, 'رجّع الوضع العادي');
  return notice('درس اليوم', 'وضع الإيقاف شغّال: سلسلتك محمية وما يتغير شي. لما ترجع، رجّع الوضع العادي.', resume);
}

/** Honest estimate: when today's content is less than the chosen time, say so instead of promising it. */
function estimateLine(world, minutes) {
  const est = planFor(world, minutes, false).plan.estMin;
  return est < minutes - 2 ? `تقريباً ${est} دقيقة اليوم (المتاح اليوم أقل من ${minutes})` : `تقريباً ${est} دقيقة اليوم`;
}

function chooser(world, show) {
  let minutes = world.profile.dailyMinutes;
  const options = MINUTE_OPTIONS.map((o) => ({ value: o.value, label: o.label, badge: o.badge, sub: estimateLine(world, o.value) }));
  const go = h('button', { class: 'btn primary block', onclick: () => begin(world, minutes, false, show) }, 'ابدأ');
  const light = h('button', { class: 'btn secondary block', onclick: () => begin(world, minutes, true, show) }, 'يوم خفيف (~12 د)');
  return screen({ title: 'درس اليوم', back: '#/', actions: [go, light],
    body: [card(h('h2', {}, 'كم دقيقة اليوم؟'), choiceList('lesson-minutes', options, minutes, (v) => { minutes = v; })),
      h('p', { class: 'muted center small' }, 'الوقت تقدير من سرعتك. اليوم الخفيف يُحسب يوم دراسة.')] });
}

let starting = false;

async function begin(world, minutes, light, show) {
  if (starting) return;
  starting = true;
  try { await beginLesson(world, minutes, light, show); } finally { starting = false; }
}

async function beginLesson(world, minutes, light, show) {
  const chosen = minutes ?? world.profile.dailyMinutes;
  if (minutes && minutes !== world.profile.dailyMinutes) await saveProfile({ dailyMinutes: minutes });
  const { plan, comebackSince } = planFor(world, chosen, light);
  if (!plan.steps.length) {
    return show(notice('درس اليوم', 'ما فيه شي جاهز اليوم: المراجعة فاضية والوحدة خلصت. ارجع بكرة أو جرّب فحص الوحدة من الرئيسية.', homeLink()));
  }
  await saveProfile({ comebackSince, currentUnit: world.unit.id, contentPhase: world.unit.phaseKey });
  const session = newSession(world.today, plan);
  await saveSession(session);
  start(world, session, show);
}

function start(world, session, show) {
  const ctx = makeContext(world, session, show);
  runStep(ctx);
}

const TAP_LOCK_MS = 450;

/** A second tap right after an action button (double-tap) is swallowed, even when the next screen is already drawn. */
function guardDoubleTap(e, ctx) {
  if (!e.target.closest('button')) return;
  if (Date.now() < (ctx.lockUntil ?? 0)) { e.stopPropagation(); e.preventDefault(); return; }
  ctx.lockUntil = Date.now() + TAP_LOCK_MS;
}

function makeContext(world, session, show) {
  const ctx = { ...world, session, plan: session.plan, cardMap: new Map(world.cards.map((c) => [c.id, c])) };
  let timer = null;
  let unwatch = null;
  Object.assign(ctx, {
    state: (name) => (session.progress[name] ??= {}),
    persist: () => saveSession(session),
    count: (key, n = 1) => { session.progress.counts = { ...session.progress.counts, [key]: (session.progress.counts?.[key] ?? 0) + n }; },
    addPoints: (n) => { session.progress.points = (session.progress.points ?? 0) + n; },
    putCard: (c) => { ctx.cardMap.set(c.id, c); return saveCard(c); },
    updateLog: async (fn) => { ctx.log = fn(ctx.log); await saveLog(ctx.log); },
    show: ({ body, actions = [] }) => {
      const name = ctx.plan.steps[session.step];
      const view = screen({ title: TITLES[name], back: '#/', body: [progressBar(session.step, ctx.plan.steps.length), ...body], actions });
      hideToast(); // a toast belongs to the step that showed it
      view.querySelector('.actions')?.addEventListener('click', (e) => guardDoubleTap(e, ctx), true);
      show(view);
    },
    startTimer: () => { timer = stepTimer(); timer.start(); unwatch = watchVisibility(timer); },
    async finishStep() {
      if (ctx.finishing) return;
      ctx.finishing = true;
      const name = ctx.plan.steps[session.step];
      unwatch?.();
      await ctx.updateLog((l) => addStepTime(l, name, timer.stopSec()));
      session.step += 1;
      await ctx.persist();
      runStep(ctx);
    },
  });
  return ctx;
}

async function runStep(ctx) {
  const { session, plan } = ctx;
  ctx.finishing = false;
  if (!ctx.log) ctx.log = await loadLog(ctx.today);
  if (!ctx.speaker) ctx.speaker = await createSpeaker(ctx.profile);
  if (session.step >= plan.steps.length) return finishLesson(ctx);
  ctx.startTimer();
  STEPS[plan.steps[session.step]](ctx);
}

async function finishLesson(ctx) {
  const { session, plan, profile, today, catalog } = ctx;
  const counts = session.progress.counts ?? {};
  const seconds = Object.values(ctx.log.stepSec).reduce((a, b) => a + b, 0);
  const stats0 = await getMain('stats', emptyStats());
  const stats = { ...stats0, protectedWeeks: protectWeek(stats0.protectedWeeks, plan.mode, today) };
  const points = session.progress.points ?? 0;
  const next = markStudied(stats, today, { minutes: Math.max(1, Math.round(seconds / 60)), points,
    reviews: counts.reviews ?? 0, replies: counts.replies ?? 0, listenMinutes: Math.round((ctx.log.stepSec.listen ?? 0) / 60),
    light: plan.light }, profile.weekGoal);
  await put('stats', { ...next, points: stats0.points + points });
  const cards = await loadCards();
  const taughtIds = new Set(cards.filter((c) => c.kind === 'item').map((c) => c.refId));
  const pace = measurePace(await getAll('log'));
  await saveProfile({ ...afterLesson({ plan, catalog, profile, taughtIds, today }),
    pace: { secPerCard: pace.secPerCard ?? profile.pace.secPerCard, secPerReply: pace.secPerReply ?? profile.pace.secPerReply } });
  session.done = true;
  await saveSession(session);
  activateWaitingWorker();
  toast('أحسنت، خلّصت درس اليوم');
  go('/lesson');
}

async function summaryView(world, session) {
  const stats = await getMain('stats', emptyStats());
  const c = session.progress.counts ?? {};
  const line = (label, n) => (n ? h('li', {}, `${label}: ${n}`) : null);
  const minutes = stats.history[world.today]?.minutes ?? 0;
  return screen({ title: 'خلّصت اليوم', back: '#/', actions: [homeLink()], body: [
    card(h('h2', {}, 'ملخص اليوم'),
      h('ul', { class: 'steps' }, line('بطاقات راجعتها', c.reviews), line('عبارات جديدة', c.new), line('ردود كتبتها', c.replies),
        line('دقائق الدرس', minutes)),
      h('p', {}, weekProgressText(daysThisWeek(stats.history, world.today), world.profile.weekGoal)),
      h('p', { class: 'streak' }, streakText(stats))),
    h('p', { class: 'muted center small' }, 'ارجع بكرة. بتلقى كل شي محفوظ.')] });
}
