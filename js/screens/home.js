// Home: this week's study days, today's goal ring, start buttons (lesson comes in M2).

import { h, en, screen, card } from '../ui.js';
import { go } from '../router.js';
import { getMain, getAll } from '../db.js';
import { getProfile, cueLabel } from '../profile.js';
import { weekDays, daysThisWeek, weekStreak, streakText, weekProgressText, welcomeBack, emptyStats, daysBetween } from '../stats.js';
import { backupDue } from '../backup.js';
import { studyDay, LIGHT_DAY_MINUTES } from '../queue.js';
import { loadCatalog } from '../catalog.js';
import { loadSession, loadAttempts } from '../session.js';
import { previousCheckUnit, COMEBACK_DAYS } from '../lesson.js';
import { checkDue } from '../check.js';
import { collectOffers } from '../offers.js';
import { thenNowDue, anchorToRepeat, pickThenNow } from '../calibration.js';
import { offerCard } from './offers.js';

const DAY_NAMES = ['أحد', 'إثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت'];
const DAY_LETTERS = ['ح', 'ن', 'ث', 'ر', 'خ', 'ج', 'س']; // shown when the row is narrow or text is large

function weekRow(history, today) {
  return h('ol', { class: 'week', 'aria-label': 'أيام هذا الأسبوع' }, weekDays(today).map((k) => {
    const done = Boolean(history[k]);
    const cls = ['day', done && 'done', k === today && 'today'].filter(Boolean).join(' ');
    const day = new Date(`${k}T12:00`).getDay();
    const name = DAY_NAMES[day];
    return h('li', { class: cls, 'aria-label': `${name}${done ? ' — درست' : ''}` },
      h('span', { class: 'dot', 'aria-hidden': 'true' }),
      h('span', { class: 'day-name', 'aria-hidden': 'true' },
        h('span', { class: 'day-long' }, name), h('span', { class: 'day-short' }, DAY_LETTERS[day])));
  }));
}

function goalRing(minutes, goal) {
  const r = 52;
  const c = 2 * Math.PI * r;
  const frac = Math.min(minutes / goal, 1);
  const svg = `<svg viewBox="0 0 120 120" width="132" height="132" aria-hidden="true">
    <circle cx="60" cy="60" r="${r}" class="ring-track"/>
    <circle cx="60" cy="60" r="${r}" class="ring-fill" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - frac)}" transform="rotate(-90 60 60)"/>
  </svg>`;
  return h('div', { class: 'ring', role: 'img', 'aria-label': `هدف اليوم: ${minutes} من ${goal} دقيقة` },
    h('div', { html: svg }),
    h('div', { class: 'ring-label' }, h('strong', {}, String(minutes)), h('span', {}, `من ${goal} د`)));
}

const BANNERS_SHOWN = 2;
const BANNER_ORDER = ['welcome', 'comeback', 'check', 'calibration'];

/** At most two banners stay open (welcome-back/comeback, unit check, calibration first); the rest fold under one row. */
function banners(items) {
  const rank = (b) => (BANNER_ORDER.includes(b.key) ? BANNER_ORDER.indexOf(b.key) : BANNER_ORDER.length);
  const sorted = [...items].sort((a, b) => rank(a) - rank(b));
  const shown = sorted.slice(0, BANNERS_SHOWN).map((b) => b.el);
  const rest = sorted.slice(BANNERS_SHOWN).map((b) => b.el);
  if (!rest.length) return shown;
  return [...shown, h('details', { class: 'more-notices' }, h('summary', { class: 'btn block' }, `تنبيهات (${rest.length})`), ...rest)];
}

function notices(stats, meta, today, profile) {
  const out = [];
  const add = (key, el) => out.push({ key, el });
  const welcome = welcomeBack(stats.lastStudyDate, today);
  if (welcome) add('welcome', h('div', { class: 'card notice' }, h('p', {}, welcome)));
  if (profile.comebackSince && daysBetween(profile.comebackSince, today) < COMEBACK_DAYS) {
    add('comeback', h('div', { class: 'card notice' },
      h('p', {}, 'رتّبنا مراجعتك بحسب الأهم، ونعرض لك اللي يكفي اليوم بس. الباقي ينتظرك بدون ضغط.')));
  }
  if (backupDue(meta)) {
    add('backup', h('div', { class: 'card notice' },
      h('p', {}, 'صار لك أكثر من أسبوع بدون نسخة احتياطية. خذها الحين — دقيقة وحدة تحمي تقدّمك.'),
      h('a', { class: 'btn', href: '#/settings?backup' }, 'خذ نسخة احتياطية')));
  }
  if (!meta.deviceCheck?.spoke && !meta.deviceCheck?.dictation) {
    add('device', h('div', { class: 'card notice' },
      h('p', {}, 'جرّب صوت الآيفون ومايك الكيبورد (3 دقايق، مرة وحدة) — تعرف إذا تقدر تسمع النطق وتجاوب بصوتك بدون نت.'),
      h('a', { class: 'btn', href: '#/speech' }, 'جرّب الصوت والمايك')));
  }
  return out;
}

const linkCard = (key, text, href, label) =>
  ({ key, el: h('div', { class: 'card notice' }, h('p', {}, text), h('a', { class: 'btn', href }, label)) });

/** Cards that depend on the loaded content: unit check (day 3) and then-vs-now (every 2 weeks). */
function contentCards({ catalog, profile, stats, attempts, checks, today }) {
  if (!catalog) return [];
  const out = [];
  const unit = catalog.unitById.get(profile.currentUnit) ?? catalog.units[0];
  const prevUnit = previousCheckUnit(catalog, unit.id);
  if (checkDue({ prevUnit, unitDay: profile.unitDay, studiedToday: profile.unitDayDate === today, checks })) {
    out.push(linkCard('check', 'فحص الوحدة السابقة جاهز (~5 دقائق). يثبّت اللي تعلمته.', '#/check', 'ابدأ الفحص'));
  }
  const anchors = [...catalog.replyById.values()].filter((r) => r.anchor).map((r) => r.id);
  const start = Object.keys(stats.history).sort()[0];
  if (thenNowDue(start, profile.offers?.thenNow, today) && (anchorToRepeat(attempts, anchors, today) || pickThenNow(attempts, anchors))) {
    out.push(linkCard('thenNow', 'وقت «قبل وبعد»: شوف ردّك اليوم جنب أول ردّ لك.', '#/then-now', 'شوف الفرق'));
  }
  return out;
}

function startButtons(session, profile) {
  if (profile.mode === 'pause') return [h('a', { class: 'btn primary block', href: '#/lesson' }, 'وضع الإيقاف شغّال')];
  if (session?.done) return [h('a', { class: 'btn primary block', href: '#/lesson' }, 'ملخص اليوم')];
  const label = session ? 'كمّل درس اليوم' : 'ابدأ درس اليوم';
  return [h('a', { class: 'btn primary block', href: '#/lesson' }, label),
    session ? null : h('a', { class: 'btn secondary block', href: "#/lesson?light" }, `يوم خفيف (~${LIGHT_DAY_MINUTES} د)`)];
}

export async function homeScreen() {
  const profile = await getProfile();
  if (!profile.onboardedAt) {
    location.replace('#/onboarding');
    return h('div');
  }
  const today = studyDay();
  const [stats, meta, attempts, logs, checks, session, catalog] = await Promise.all([getMain('stats', emptyStats()),
    getMain('meta'), loadAttempts(), getAll('log'), getAll('checks'), loadSession(today),
    loadCatalog(profile.contentPhase).catch(() => null)]);
  const history = stats.history ?? {};
  const goal = profile.weekGoal;
  const days = daysThisWeek(history, today);
  const streak = weekStreak(history, today, { goal, protectedWeeks: stats.protectedWeeks });
  const offers = collectOffers({ profile, attempts, logs, today }).filter((o) => catalog || o.id !== 'calibration');
  const ringGoal = history[today]?.light ? LIGHT_DAY_MINUTES : profile.dailyMinutes;

  return screen({
    title: en('English Coach'),
    settings: true,
    body: [
      ...banners([...notices(stats, meta, today, profile),
        ...offers.map((o) => ({ key: o.id, el: offerCard(o, { catalog, profile, today, onDone: () => go('/') }) })),
        ...contentCards({ catalog, profile, stats, attempts, checks, today })]),
      card(
        h('h2', {}, 'هذا الأسبوع'),
        weekRow(history, today),
        h('p', { class: 'muted' }, weekProgressText(days, goal)),
        h('p', { class: 'streak' }, streakText({ ...stats, weekStreak: streak }))),
      card(
        h('h2', {}, 'هدف اليوم'),
        goalRing(history[today]?.minutes ?? 0, ringGoal),
        h('p', { class: 'muted center' }, `وقتك الثابت: ${cueLabel(profile.cueTime)}`)),
      h('p', { class: 'muted center' }, 'شريط المستوى يظهر بعد اختبار المستوى (قريباً).'),
    ],
    actions: startButtons(session, profile),
  });
}
