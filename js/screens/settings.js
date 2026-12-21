// Settings: minutes, study time, voice, backup export/import, storage protection, dev tools.

import { h, screen, card, choiceList, toast, formatDate, soonButton } from '../ui.js';
import { go, currentQuery } from '../router.js';
import { getMain, put, persistState, requestPersist, SCHEMA_VERSION } from '../db.js';
import { getProfile, saveProfile, MINUTE_OPTIONS } from '../profile.js';
import { ACCENTS, RATES } from '../speech.js';
import { dateKey, emptyStats, markStudied } from '../stats.js';
import { makeBackupFile, saveBackup } from '../backup.js';
import { cuePicker } from './cue-picker.js';
import { importControl } from './import-backup.js';
import { goalModeSection, contentSection } from './plan-settings.js';

function lessonSection(profile, saved) {
  const options = MINUTE_OPTIONS.map(({ value, label, badge }) => ({ value, label, badge }));
  return card(
    h('h2', {}, 'الدقائق اليومية'),
    choiceList('minutes', options, profile.dailyMinutes, async (v) => { await saveProfile({ dailyMinutes: v }); saved(); }),
    h('h2', {}, 'الوقت الثابت'),
    cuePicker(profile.cueTime, async (c) => { await saveProfile({ cueTime: c }); saved(); }));
}

function voiceSection(profile) {
  const rate = RATES.find((r) => r.value === profile.rate)?.label ?? profile.rate;
  return card(
    h('h2', {}, 'الصوت'),
    h('p', {}, `اللهجة: ${ACCENTS[profile.accent]} · السرعة: ${rate}`),
    profile.voice ? h('p', { class: 'muted' }, 'الصوت: ', h('span', { dir: 'ltr', lang: 'en' }, profile.voice.name)) : null,
    h('a', { class: 'btn block', href: '#/speech' }, 'فحص الصوت والمايك'));
}

/**
 * One primary "save" (share sheet → Files when the device can share files, else a download)
 * and a small download link as a fallback when sharing is offered. The file is kept ready
 * so the tap reaches navigator.share with no await before it (iOS needs the user gesture).
 * Returns { el, refresh } — call refresh() after any data change on this screen.
 */
function backupSection(meta) {
  let file = null;
  const lastText = (iso) => (iso ? `آخر نسخة: ${formatDate(iso)}` : 'ما أخذت نسخة للحين');
  const last = h('p', {}, lastText(meta.lastBackupAt));
  const hint = h('span', { class: 'btn-hint' }, 'يجهّز الملف…');
  const saveBtn = h('button', { class: 'btn primary block two-line', disabled: true, onclick: () => onSave(true) },
    h('span', {}, 'احفظ نسخة'), hint);
  const downloadLink = h('button', { class: 'btn link block', hidden: true, onclick: () => onSave(false) },
    'تنزيل الملف بدل المشاركة');

  async function onSave(preferShare) {
    if (!file) return;
    const how = await saveBackup(file, { preferShare });
    if (how === 'cancelled') return;
    toast(how === 'shared' ? 'تمت المشاركة' : 'نزل الملف');
    last.textContent = lastText(new Date().toISOString());
    refresh();
  }

  function refresh() {
    makeBackupFile().then((f) => {
      file = f;
      const share = Boolean(navigator.canShare?.({ files: [f] }));
      hint.textContent = share ? 'مشاركة / حفظ في الملفات' : 'تنزيل ملف';
      downloadLink.hidden = !share;
      saveBtn.disabled = false;
    });
  }
  refresh();

  const el = h('div', { class: 'card', id: 'backup' },
    h('h2', {}, 'النسخة الاحتياطية'),
    last,
    h('p', { class: 'muted small' }, 'على الآيفون اختر «حفظ في الملفات» واحفظها في iCloud Drive، عشان ترجع تقدّمك لو انمسح التطبيق.'),
    saveBtn,
    downloadLink,
    importControl({ label: 'استورد نسخة', onDone: () => go('/settings') }));
  return { el, refresh };
}

const PERSIST_TEXT = {
  granted: 'محمية: الجهاز ما يمسح بيانات التطبيق تلقائياً.',
  denied: 'غير محمية بعد: iOS ممكن يمسح البيانات لو ما فتحت التطبيق فترة طويلة. النسخة الاحتياطية تحميك.',
  unsupported: 'المتصفح ما يدعم حماية التخزين. النسخة الاحتياطية تحميك.',
};

async function storageSection() {
  const state = await persistState();
  const status = h('p', { role: 'status' }, PERSIST_TEXT[state]);
  const ask = h('button', { class: 'btn block', hidden: state !== 'denied', onclick: async () => {
    const r = await requestPersist();
    status.textContent = r === 'granted' ? PERSIST_TEXT.granted : 'المتصفح ما وافق — خلك على النسخ الاحتياطي.';
    ask.hidden = r === 'granted';
  } }, 'اطلب الحماية');
  return card(h('h2', {}, 'حماية البيانات'), status, ask);
}

/** Developer tools only with ?dev in the URL (index.html?dev#/settings) or on a local dev server. */
const isDev = () => new URLSearchParams(location.search).has('dev') || ['localhost', '127.0.0.1'].includes(location.hostname);

async function devSection(onChange) {
  const caches_ = 'caches' in window ? await caches.keys() : [];
  const markToday = async () => {
    const stats = await getMain('stats', emptyStats());
    await put('stats', markStudied(stats, dateKey(), { minutes: 1 }));
    toast('انحسب اليوم يوم دراسة');
    onChange();
  };
  return h('details', { class: 'card dev' },
    h('summary', {}, 'للمطوّر'),
    h('button', { class: 'btn block', onclick: markToday }, 'سجّل اليوم كيوم دراسة'),
    h('p', { class: 'muted small', dir: 'ltr' },
      `schemaVersion ${SCHEMA_VERSION} · cache ${caches_.join(', ') || '—'}`));
}

export async function settingsScreen() {
  const [profile, meta] = await Promise.all([getProfile(), getMain('meta')]);
  const backup = backupSection(meta);
  const saved = () => { toast('انحفظ'); backup.refresh(); };
  const view = screen({
    title: 'الإعدادات',
    back: '#/',
    body: [
      lessonSection(profile, saved),
      goalModeSection(profile, saved),
      await contentSection(profile),
      voiceSection(profile),
      backup.el,
      await storageSection(),
      card(h('h2', {}, 'اختبار المستوى'), soonButton('أعد الاختبار')),
      isDev() ? await devSection(backup.refresh) : null,
    ],
  });
  if (currentQuery() === 'backup') requestAnimationFrame(() => view.querySelector('#backup')?.scrollIntoView());
  return view;
}
