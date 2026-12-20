// Home: this week's study days, today's goal ring, start buttons (lesson comes in M2).

import { h, en, screen, card, soonButton } from '../ui.js';
import { getMain } from '../db.js';
import { getProfile, cueLabel } from '../profile.js';
import { dateKey, weekDays, daysThisWeek, weekStreak, welcomeBack, emptyStats, WEEK_GOAL } from '../stats.js';
import { backupDue } from '../backup.js';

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

function notices(stats, meta, today) {
  const out = [];
  const welcome = welcomeBack(stats.lastStudyDate, today);
  if (welcome) out.push(h('div', { class: 'card notice' }, h('p', {}, welcome)));
  if (backupDue(meta)) {
    out.push(h('div', { class: 'card notice' },
      h('p', {}, 'صار لك أكثر من أسبوع بدون نسخة احتياطية. خذها الحين — دقيقة وحدة تحمي تقدّمك.'),
      h('a', { class: 'btn', href: '#/settings?backup' }, 'خذ نسخة احتياطية')));
  }
  if (!meta.deviceCheck?.spoke && !meta.deviceCheck?.dictation) {
    out.push(h('div', { class: 'card notice' },
      h('p', {}, 'جرّب صوت الآيفون ومايك الكيبورد (3 دقايق، مرة وحدة) — تعرف إذا تقدر تسمع النطق وتجاوب بصوتك بدون نت.'),
      h('a', { class: 'btn', href: '#/speech' }, 'جرّب الصوت والمايك')));
  }
  return out;
}

export async function homeScreen() {
  const [profile, stats, meta] = await Promise.all([getProfile(), getMain('stats', emptyStats()), getMain('meta')]);
  if (!profile.onboardedAt) {
    location.replace('#/onboarding');
    return h('div');
  }
  const today = dateKey();
  const history = stats.history ?? {};
  const days = daysThisWeek(history, today);
  const streak = weekStreak(history, today);

  return screen({
    title: en('English Coach'),
    settings: true,
    body: [
      ...notices(stats, meta, today),
      card(
        h('h2', {}, 'هذا الأسبوع'),
        weekRow(history, today),
        h('p', { class: 'muted' }, `${days} من 7 أيام · ${WEEK_GOAL} أيام تكفي للأسبوع`),
        streak ? h('p', { class: 'streak' }, `سلسلة الأسابيع: ${streak}`) : null),
      card(
        h('h2', {}, 'هدف اليوم'),
        goalRing(history[today]?.minutes ?? 0, profile.dailyMinutes),
        h('p', { class: 'muted center' }, `وقتك الثابت: ${cueLabel(profile.cueTime)}`)),
      h('p', { class: 'muted center' }, 'شريط المستوى يظهر بعد اختبار المستوى (قريباً).'),
    ],
    actions: [soonButton('ابدأ درس اليوم', 'primary'), soonButton('يوم خفيف (~12 د)', 'secondary')],
  });
}
