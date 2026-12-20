// Settings: minutes, study time, voice, backup export/import, storage protection, dev tools.

import { h, screen, card, choiceList, toast, formatDate } from '../ui.js';
import { go, currentQuery } from '../router.js';
import { getMain, put, persistState, requestPersist, SCHEMA_VERSION } from '../db.js';
import { getProfile, saveProfile, MINUTE_OPTIONS } from '../profile.js';
import { ACCENTS, RATES } from '../speech.js';
import { dateKey, emptyStats, markStudied } from '../stats.js';
import { makeBackupFile, saveBackup, readBackup, restoreBackup } from '../backup.js';
import { cuePicker } from './cue-picker.js';

const saved = () => toast('انحفظ');

function lessonSection(profile) {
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

function backupSection(meta, fileReady) {
  const canShare = (f) => Boolean(f && navigator.canShare?.({ files: [f] }));
  let file = null; // kept ready so the tap reaches navigator.share with no await before it
  const onSave = (preferShare) => async () => {
    if (!file) return;
    const how = await saveBackup(file, { preferShare });
    if (how === 'cancelled') return;
    toast(how === 'shared' ? 'تمت المشاركة' : 'نزل الملف');
    go('/settings');
  };
  const shareBtn = h('button', { class: 'btn primary block', onclick: onSave(true) }, 'احفظ نسخة (مشاركة / الملفات)');
  fileReady.then((f) => {
    file = f;
    if (!canShare(f)) shareBtn.textContent = 'احفظ نسخة (تنزيل)';
  });

  const fileInput = h('input', { type: 'file', accept: '.json,application/json', class: 'visually-hidden', id: 'import-file' });
  fileInput.addEventListener('change', async () => {
    const file = fileInput.files[0];
    fileInput.value = '';
    if (!file) return;
    const result = await readBackup(file);
    if (!result.ok) { alert(result.error); return; }
    if (!confirm('الاستيراد يستبدل كل تقدّمك الحالي بالنسخة اللي اخترتها. تكمل؟')) return;
    await restoreBackup(result.dump);
    toast('رجعت النسخة الاحتياطية');
    go('/settings');
  });

  return h('div', { class: 'card', id: 'backup' },
    h('h2', {}, 'النسخة الاحتياطية'),
    h('p', {}, `آخر نسخة: ${formatDate(meta.lastBackupAt)}`),
    h('p', { class: 'muted small' }, 'على الآيفون اختر «حفظ في الملفات» واحفظها في iCloud Drive، عشان ترجع تقدّمك لو انمسح التطبيق.'),
    shareBtn,
    h('button', { class: 'btn block', onclick: onSave(false) }, 'تنزيل الملف'),
    h('label', { class: 'btn block', for: 'import-file' }, 'استورد نسخة'),
    fileInput);
}

async function storageSection() {
  const state = await persistState();
  const text = {
    granted: 'محمية: الجهاز ما يمسح بيانات التطبيق تلقائياً.',
    denied: 'غير محمية بعد: iOS ممكن يمسح البيانات لو ما فتحت التطبيق فترة طويلة. النسخة الاحتياطية تحميك.',
    unsupported: 'المتصفح ما يدعم حماية التخزين. النسخة الاحتياطية تحميك.',
  }[state];
  const ask = h('button', { class: 'btn block', onclick: async () => {
    const r = await requestPersist();
    toast(r === 'granted' ? 'صارت البيانات محمية' : 'المتصفح ما وافق — خلك على النسخ الاحتياطي');
    go('/settings');
  } }, 'اطلب الحماية');
  return card(h('h2', {}, 'حماية البيانات'), h('p', {}, text), state === 'denied' ? ask : null);
}

async function devSection() {
  const caches_ = 'caches' in window ? await caches.keys() : [];
  const markToday = async () => {
    const stats = await getMain('stats', emptyStats());
    await put('stats', markStudied(stats, dateKey(), { minutes: 1 }));
    toast('انحسب اليوم يوم دراسة');
  };
  return h('details', { class: 'card dev' },
    h('summary', {}, 'للمطوّر'),
    h('button', { class: 'btn block', onclick: markToday }, 'سجّل اليوم كيوم دراسة'),
    h('p', { class: 'muted small', dir: 'ltr' },
      `schemaVersion ${SCHEMA_VERSION} · cache ${caches_.join(', ') || '—'}`));
}

export async function settingsScreen() {
  const [profile, meta] = await Promise.all([getProfile(), getMain('meta')]);
  const fileReady = makeBackupFile(); // prepared early: iOS share needs the tap's user gesture
  const view = screen({
    title: 'الإعدادات',
    back: '#/',
    body: [
      lessonSection(profile),
      voiceSection(profile),
      backupSection(meta, fileReady),
      await storageSection(),
      card(h('h2', {}, 'اختبار المستوى'), h('button', { class: 'btn block', disabled: true }, 'أعد الاختبار', h('span', { class: 'soon' }, 'قريباً'))),
      await devSection(),
    ],
  });
  if (currentQuery() === 'backup') requestAnimationFrame(() => view.querySelector('#backup')?.scrollIntoView());
  return view;
}
