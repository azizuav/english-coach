// Learner profile (daily minutes, study cue, voice) — choices + storage.

import { getMain, patchMain } from './db.js';

/** Honest ranges from PLAN §3 (cumulative from the start; recalculated monthly later). */
export const MINUTE_OPTIONS = [
  {
    value: 20,
    label: '20 دقيقة',
    sub: 'مع 20 د استماع خارجي: B1 خلال 5–6 أشهر · B2 خلال ~1.5 سنة · C1 خلال 2.5–3 سنوات. بدون استماع: B1 خلال 10–12 شهر.',
  },
  {
    value: 25,
    label: '25 دقيقة',
    badge: 'موصى به',
    sub: 'مع 30 د استماع خارجي: B1 خلال ~4 أشهر · B2 خلال ~14 شهر · C1 خلال 2–2.5 سنة.',
  },
  {
    value: 30,
    label: '30 دقيقة',
    sub: 'مع 30 د استماع خارجي: B1 خلال 3–4 أشهر · B2 خلال 12–14 شهر · C1 خلال ~2 سنة.',
  },
];

export const ESTIMATE_NOTE =
  'تقدير تقريبي مبني على ساعات التعلّم، وبعد ما تبدأ يُعاد حسابه كل شهر من سرعتك الحقيقية. ' +
  'اليوم الخفيف (~12 د) يُحسب يوم دراسة.';

export const GOAL_OPTIONS = [
  { value: 4, label: '4 أيام في الأسبوع' },
  { value: 5, label: '5 أيام في الأسبوع' },
];

export const GOAL_NOTE = 'الأسبوع ينحسب إذا وصلت هدفك. اليوم الخفيف يُحسب يوم دراسة.';

export const MODE_OPTIONS = [
  { value: 'normal', label: 'عادي' },
  { value: 'ramadan', label: 'رمضان', sub: 'درس خفيف ~12 د، جديد ≤2 باليوم، الوحدة ما تتقدّم، وسلسلتك محمية.' },
  { value: 'travel', label: 'سفر', sub: 'نفس وضع رمضان: درس خفيف وسلسلة محمية.' },
  { value: 'pause', label: 'إيقاف قبل السفر', sub: 'بدون درس، وسلسلتك محمية. ترجع متى ما تبي.' },
];

export const CUE_PRESETS = [
  { value: 'fajr', label: 'بعد الفجر' },
  { value: 'dhuhr', label: 'بعد الظهر' },
  { value: 'isha', label: 'بعد العشاء' },
  { value: 'custom', label: 'وقت محدد' },
];

export const DEFAULT_PROFILE = {
  dailyMinutes: 25,
  cueTime: null,          // { kind: 'fajr'|'dhuhr'|'isha'|'custom', time?: 'HH:MM' }
  cueTimes: [],           // named study times (صباحي / ليلي / إجازة)
  weekGoal: 4,            // study days per week: 4 | 5
  mode: 'normal',         // 'normal' | 'ramadan' | 'travel' | 'pause'
  pace: { secPerCard: null, secPerReply: null },
  job: null,              // { title, place, withWhom, tasks[] }
  offers: {},             // last-offered date/key per offer: calibration, plan, thenNow, mode
  comebackSince: null,    // date comeback mode started
  accent: 'en-US',
  voice: null,            // { name, lang, voiceURI, local }
  rate: 0.9,
  placement: null,        // M3
  currentUnit: null,      // unit id being studied (null = first unit)
  contentPhase: null,     // phase file of the current unit
  unitDay: 0,             // study days completed in the current unit
  unitDayDate: null,      // study day the unitDay was last counted
  strengthen: false,      // next lesson is a "يوم تثبيت" (unit check < 60%)
  pronSkips: 0,           // pronunciation minute skips (shrinks after 5)
  onboardingStep: 0,      // resume point for first-run screens
  onboardedAt: null,
};

export async function getProfile() {
  return { ...DEFAULT_PROFILE, ...(await getMain('profile')) };
}

export const saveProfile = (patch) => patchMain('profile', patch);

/** 'HH:MM' (24 h) → Arabic 12-hour with ص/م, e.g. '21:00' → '9:00 م'. The one time format in the app. */
export function formatTime(hhmm) {
  const [h, m] = String(hhmm).split(':').map(Number);
  if (!Number.isInteger(h) || !Number.isInteger(m)) return '';
  return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h < 12 ? 'ص' : 'م'}`;
}

export function cueLabel(cue) {
  if (!cue) return 'ما تحدد';
  if (cue.kind === 'custom') return cue.time ? `الساعة ${formatTime(cue.time)}` : 'وقت محدد';
  return CUE_PRESETS.find((p) => p.value === cue.kind)?.label ?? 'ما تحدد';
}
