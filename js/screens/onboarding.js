// First run (PLAN §6.1): daily minutes with honest estimates → fixed study time →
// iPhone reminder guide → done (placement test comes in M3). Each step is saved,
// so closing the app mid-way resumes at the same step.

import { h, screen, choiceList } from '../ui.js';
import { go } from '../router.js';
import { getProfile, saveProfile, MINUTE_OPTIONS, ESTIMATE_NOTE, GOAL_OPTIONS, GOAL_NOTE, cueLabel } from '../profile.js';
import { cuePicker } from './cue-picker.js';
import { importControl } from './import-backup.js';

const isStandalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const isIOS = () => /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

// iOS keeps a Home Screen app's storage apart from Safari's, so progress made in Safari is lost
// after installing. Until the learner chooses to continue in the browser (this visit only), ask to install first.
let browserChosen = false;
const needsInstall = () => isIOS() && !isStandalone() && !browserChosen;

const goStep = async (step) => { await saveProfile({ onboardingStep: step }); go('/onboarding'); };

/** After restoring a backup on first run, skip the rest of onboarding. */
async function restored() {
  const profile = await getProfile();
  if (!profile.onboardedAt) await saveProfile({ onboardedAt: new Date().toISOString() });
  go('/');
}

function installStep() {
  return screen({
    title: 'ثبّت التطبيق أول',
    body: [
      h('div', { class: 'card notice' },
        h('h2', {}, 'ثبّت التطبيق أول عشان ما يضيع تقدّمك'),
        h('p', { class: 'muted small' }, 'الآيفون يحفظ بيانات التطبيق المثبّت بعيد عن Safari، فاللي تسويه هنا ما ينتقل للأيقونة.'),
        h('ol', { class: 'steps' },
          h('li', {}, 'اضغط زر «مشاركة» في Safari (المربع اللي فيه سهم).'),
          h('li', {}, 'اختر «إضافة إلى الشاشة الرئيسية» ثم «إضافة».'),
          h('li', {}, 'افتح التطبيق من الأيقونة الجديدة وكمّل من هناك.'))),
    ],
    actions: [h('button', { class: 'btn link block', onclick: () => { browserChosen = true; go('/onboarding'); } },
      'أكمل في المتصفح')],
  });
}

function minutesStep(profile) {
  let minutes = profile.dailyMinutes;
  let weekGoal = profile.weekGoal;
  return screen({
    title: 'كم دقيقة باليوم؟',
    body: [
      h('p', {}, 'اختر وقت تقدر تلتزم فيه أغلب الأيام. تقدر تغيّره بعدين من الإعدادات.'),
      choiceList('minutes', MINUTE_OPTIONS, minutes, (v) => { minutes = v; }),
      h('p', { class: 'muted small' }, ESTIMATE_NOTE),
      h('h2', {}, 'هدف الأسبوع'),
      choiceList('goal', GOAL_OPTIONS, weekGoal, (v) => { weekGoal = v; }),
      h('p', { class: 'muted small' }, GOAL_NOTE),
      importControl({ label: 'عندي نسخة احتياطية — رجّعها', cls: 'btn link block', onDone: restored }),
    ],
    actions: [h('button', { class: 'btn primary block', onclick: async () => {
      await saveProfile({ dailyMinutes: minutes, weekGoal });
      goStep(1);
    } }, 'التالي')],
  });
}

function cueStep(profile) {
  let cue = profile.cueTime;
  const next = h('button', { class: 'btn primary block', disabled: !cue, onclick: async () => {
    await saveProfile({ cueTime: cue });
    goStep(2);
  } }, 'التالي');
  return screen({
    title: 'متى تدرس؟',
    body: [
      h('p', {}, 'اربط الدرس بشي تسويه كل يوم. الوقت الثابت يخلّي الدرس عادة ما تحتاج تفكّر فيها.'),
      cuePicker(cue, (c) => { cue = c; next.disabled = false; }),
    ],
    actions: [next, h('button', { class: 'btn secondary block', onclick: () => goStep(0) }, 'رجوع')],
  });
}

function reminderStep(profile) {
  const prayer = profile.cueTime?.kind !== 'custom';
  return screen({
    title: 'ذكّر نفسك',
    body: [
      h('p', {}, 'التطبيق ما يقدر يرسل إشعارات بدون سيرفر، فخلّ الآيفون يذكّرك:'),
      h('ol', { class: 'steps' },
        h('li', {}, 'افتح تطبيق «التذكيرات» (Reminders).'),
        h('li', {}, 'اضغط «تذكير جديد» واكتب: درس الإنجليزي.'),
        h('li', {}, `اضغط زر التفاصيل (i) ← فعّل «التاريخ» و«الوقت» واختر وقتك (${cueLabel(profile.cueTime)}).`),
        h('li', {}, 'اضغط «تكرار» ← «يوميًا» ← «تم».')),
      prayer ? h('p', { class: 'muted small' }, 'وقت الصلاة يتغيّر خلال السنة: اختر وقت تقريبي بعد الصلاة بربع ساعة، وعدّله كل شهر أو شهرين.') : null,
      isStandalone() ? null : h('div', { class: 'card notice' },
        h('p', {}, 'ثبّت التطبيق عشان يشتغل بدون نت: في Safari اضغط «مشاركة» ← «إضافة إلى الشاشة الرئيسية».')),
    ],
    actions: [
      h('button', { class: 'btn primary block', onclick: () => goStep(3) }, 'ضبطت التذكير'),
      h('button', { class: 'btn secondary block', onclick: () => goStep(1) }, 'رجوع'),
    ],
  });
}

function doneStep() {
  const finish = async (path) => {
    await saveProfile({ onboardedAt: new Date().toISOString() });
    go(path);
  };
  return screen({
    title: 'جاهز!',
    body: [
      h('div', { class: 'card' },
        h('h2', {}, 'اختبار المستوى قريباً'),
        h('p', {}, 'اختبار تحديد المستوى (~10 دقائق) ينزل في تحديث قادم، وبعده يبدأ درسك اليومي من مستواك.')),
      h('p', {}, 'الحين جرّب صوت الآيفون ومايك الكيبورد (3 دقايق) — تعرف إذا تقدر تسمع النطق وتجاوب بصوتك بدون نت.'),
    ],
    actions: [
      h('button', { class: 'btn primary block', onclick: () => finish('/speech') }, 'جرّب الصوت والمايك'),
      h('button', { class: 'btn secondary block', onclick: () => finish('/') }, 'إلى الرئيسية'),
    ],
  });
}

const STEPS = [minutesStep, cueStep, reminderStep, doneStep];

export async function onboardingScreen() {
  const profile = await getProfile();
  const step = STEPS[profile.onboardingStep ?? 0] ?? minutesStep;
  if (step === minutesStep && needsInstall()) return installStep();
  return step(profile);
}
