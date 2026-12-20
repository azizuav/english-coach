// Speech check (PLAN M1, [ق-21]): run once on the real iPhone before listening is built.
// Tests iPhone voices, word-boundary events and keyboard dictation; stores Meta.deviceCheck.

import { h, en, screen, card, choiceList, toast } from '../ui.js';
import { getMain, patchMain } from '../db.js';
import { getProfile, saveProfile } from '../profile.js';
import { supported, loadVoices, englishVoices, voicesFor, usableAccent, findVoice, pickVoice, voiceQuality, speak, voiceInfo, ACCENTS, RATES } from '../speech.js';

const SENTENCE = 'I need to make a decision by Friday.';

const DICTATION = [
  { value: 'offline', label: 'اشتغل ووضع الطيران شغّال' },
  { value: 'online', label: 'اشتغل بس مع النت' },
  { value: 'no', label: 'ما اشتغل' },
];

const isStandalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const yesNo = (v) => (v == null ? 'not tested' : v ? 'yes' : 'no');

async function saveCheck(patch) {
  const meta = await getMain('meta');
  const deviceCheck = { ...meta.deviceCheck, ...patch, updatedAt: new Date().toISOString() };
  await patchMain('meta', { deviceCheck });
  return deviceCheck;
}

/** Plain-text technical report (optional, for the developer). */
export function summaryText(c = {}) {
  const v = c.voice;
  const names = (lang) => (c.voices ?? []).filter((x) => x.lang === lang).map((x) => x.name).join(', ') || '—';
  return [
    `English Coach device check — ${c.updatedAt ?? '—'}`,
    `Device: ${c.userAgent ?? '—'}`,
    `Installed to Home Screen: ${yesNo(c.standalone)}`,
    `speechSynthesis: ${yesNo(c.speechSupported)}`,
    `English voices: ${c.voices?.length ?? 0} (offline: ${(c.voices ?? []).filter((x) => x.local).length})`,
    `en-US: ${names('en-US')}`,
    `en-GB: ${names('en-GB')}`,
    `Chosen voice: ${v ? `${v.name} (${v.lang}${v.local ? ', offline' : ''})` : 'default'} · rate ${c.rate ?? '—'}`,
    `Speech started: ${yesNo(c.spoke)} · ended: ${yesNo(c.ended)} · user heard it: ${yesNo(c.heard)}`,
    `Word boundary events: ${c.boundaryEvents == null ? 'not tested' : c.boundaryEvents ? `yes (${c.boundaryCount})` : 'no → whole-sentence highlight'}`,
    `Dictation: ${{ offline: 'worked in airplane mode', online: 'worked only online', no: 'did not work' }[c.dictation] ?? 'not tested'}`,
    `Dictation text: ${c.dictationText ? `"${c.dictationText}"` : '—'}`,
  ].join('\n');
}

function sentenceView() {
  const words = SENTENCE.split(' ');
  let pos = 0;
  const spans = words.map((w) => {
    const s = h('span', { 'data-start': pos }, w);
    pos += w.length + 1;
    return s;
  });
  const p = h('p', { class: 'en-big', dir: 'ltr', lang: 'en' }, spans.flatMap((s, i) => (i ? [' ', s] : [s])));
  return {
    el: p,
    sentenceOn: (on) => p.classList.toggle('speaking', on),
    word: (charIndex) => spans.forEach((s) => s.classList.toggle('hl', Number(s.dataset.start) === charIndex)),
    clear: () => { p.classList.remove('speaking'); spans.forEach((s) => s.classList.remove('hl')); },
  };
}

function voicePart(profile, check, onReport) {
  if (!supported()) {
    saveCheck({ speechSupported: false }).then(onReport);
    return card(h('h2', {}, 'صوت الآيفون'), h('p', {}, 'هذا المتصفح ما يقدر ينطق الإنجليزي. افتح التطبيق من Safari على الآيفون.'));
  }
  const state = { voices: [], accent: profile.accent, rate: profile.rate, voice: profile.voice };
  const status = h('p', { class: 'muted' }, 'يحمّل الأصوات…');
  const select = h('select', { class: 'select', dir: 'ltr', 'aria-label': 'الصوت' });
  const result = h('p', { class: 'muted' });
  const noBritish = h('p', { class: 'card notice small', role: 'status', hidden: true },
    'ما فيه صوت بريطاني على هذا الجهاز، بنستخدم الأمريكي.');
  const noEnhanced = h('p', { class: 'card notice small', hidden: true },
    'لصوت أوضح: الإعدادات ← تسهيلات الاستخدام ← المحتوى المنطوق ← الأصوات ← English، ونزّل صوت Enhanced أو Premium (مثل Ava أو Zoe).');
  const sentence = sentenceView();
  const accent = () => usableAccent(state.voices, state.accent);

  function fillSelect() {
    noBritish.hidden = accent() === state.accent;
    const list = voicesFor(state.voices, accent());
    select.replaceChildren(h('option', { value: '' }, 'تلقائي — أفضل صوت'),
      ...list.map((v) => h('option', { value: v.voiceURI, selected: v.voiceURI === state.voice?.voiceURI },
        `${v.name}${v.localService ? '' : ' (online)'}`)));
    noEnhanced.hidden = !state.voices.length || list.some((v) => voiceQuality(v) > 0);
  }

  select.addEventListener('change', async () => {
    const v = state.voices.find((x) => x.voiceURI === select.value);
    state.voice = v ? voiceInfo(v) : null;
    await saveProfile({ voice: state.voice });
  });

  loadVoices().then(async (all) => {
    state.voices = all;
    const eng = englishVoices(all);
    const offline = eng.filter((v) => v.localService).length;
    status.textContent = eng.length
      ? `على جهازك ${eng.length} صوت إنجليزي، منها ${offline} تشتغل بدون نت.`
      : 'ما لقينا صوت إنجليزي على جهازك — نزّل واحد من إعدادات الآيفون (الطريقة تحت).';
    fillSelect();
    onReport(await saveCheck({ speechSupported: true, voices: eng.map(voiceInfo) }));
  });

  function listen() {
    // Must stay synchronous until speak(): iOS only allows speech inside the tap.
    let boundaryCount = 0;
    const voice = pickVoice(state.voices, state.voice, accent());
    const finish = async (ended, error) => {
      sentence.clear();
      if (error) result.textContent = 'ما اشتغل النطق. ارفع الصوت وتأكد إن الجوال مو على الصامت، وجرّب مرة ثانية.';
      else if (boundaryCount) result.textContent = 'ممتاز: وقت النطق بنلوّن لك كل كلمة وهي تنقرأ.';
      else result.textContent = 'وقت النطق بنلوّن الجملة كاملة (جهازك ما يعطينا كلمة كلمة). هذا يكفي للتعلّم.';
      onReport(await saveCheck({ spoke: true, ended, boundaryEvents: boundaryCount > 0, boundaryCount,
        voice: voice ? voiceInfo(voice) : null, rate: state.rate }));
    };
    speak(SENTENCE, { voice, lang: accent(), rate: state.rate }, {
      onStart: () => sentence.sentenceOn(true),
      onBoundary: (i) => { boundaryCount++; sentence.word(i); },
      onEnd: () => finish(true),
      onError: (e) => finish(false, e),
    });
  }

  const heardYes = h('button', { class: 'btn', 'aria-pressed': String(check?.heard === true) }, 'سمعته');
  const heardNo = h('button', { class: 'btn', 'aria-pressed': String(check?.heard === false) }, 'ما سمعت شي');
  const heard = (yes) => async () => {
    heardYes.setAttribute('aria-pressed', String(yes));
    heardNo.setAttribute('aria-pressed', String(!yes));
    onReport(await saveCheck({ heard: yes }));
    toast(yes ? 'ممتاز، تقدر تسمع النطق في الدروس' : 'شوف النصيحة تحت عن الوضع الصامت');
  };
  heardYes.addEventListener('click', heard(true));
  heardNo.addEventListener('click', heard(false));

  return card(
    h('h2', {}, 'صوت الآيفون'),
    status,
    h('p', { class: 'label' }, 'اللهجة'),
    choiceList('accent', Object.entries(ACCENTS).map(([value, label]) => ({ value, label: `${label} (${value})` })),
      state.accent, async (a) => { state.accent = a; state.voice = null; fillSelect(); await saveProfile({ accent: a, voice: null }); }),
    noBritish,
    noEnhanced,
    h('label', { class: 'label' }, 'الصوت', select),
    h('p', { class: 'label' }, 'السرعة'),
    choiceList('rate', RATES, state.rate, async (r) => { state.rate = r; await saveProfile({ rate: r }); }),
    sentence.el,
    h('button', { class: 'btn primary block', onclick: listen }, 'اسمع'),
    result,
    h('div', { class: 'row' }, heardYes, heardNo),
    h('p', { class: 'muted small' },
      'ما سمعت شي؟ تأكد إن الآيفون مو على الصامت (المفتاح على جنب الجوال، أو زر الإجراء ومركز التحكم في الأجهزة الأحدث) وارفع الصوت. Safari يكتم النطق في الوضع الصامت.'));
}

/** What each dictation result means for the learner. */
const DICTATION_MEANING = {
  offline: 'ممتاز: تقدر تجاوب بصوتك حتى بدون نت — اضغط المايك في أي خانة كتابة.',
  online: 'المايك عندك يحتاج نت. بدون نت اكتب ردّك بالكيبورد، ونفس الفايدة.',
  no: 'عادي: اكتب ردودك بالكيبورد. تمرين «كرّر بعدي» يشتغل بدون مايك.',
};

function dictationPart(check, onReport) {
  let choice = check?.dictation ?? null;
  const field = h('textarea', { class: 'field', dir: 'ltr', lang: 'en', rows: '3',
    placeholder: 'اضغط هنا ثم المايك في الكيبورد' });
  field.value = check?.dictationText ?? '';
  const meaning = h('p', { class: 'card notice', role: 'status', hidden: !choice }, DICTATION_MEANING[choice] ?? '');
  const save = async () => {
    if (!choice) { toast('اختر النتيجة أول'); return; }
    onReport(await saveCheck({ dictation: choice, dictationText: field.value.trim() }));
    meaning.textContent = DICTATION_MEANING[choice];
    meaning.hidden = false;
  };
  return card(
    h('h2', {}, 'مايك الكيبورد'),
    h('ol', { class: 'steps' },
      h('li', {}, 'شغّل وضع الطيران (من مركز التحكم).'),
      h('li', {}, 'اضغط في الحقل تحت، وخلّ الكيبورد إنجليزي (زر الكرة الأرضية).'),
      h('li', {}, 'اضغط المايك في الكيبورد وقل:', en(SENTENCE, 'en-line')),
      h('li', {}, 'اختر وش صار ثم اضغط «احفظ النتيجة». بعدها طفّ وضع الطيران.')),
    field,
    choiceList('dictation', DICTATION, choice, (v) => { choice = v; }),
    h('button', { class: 'btn primary block', onclick: save }, 'احفظ النتيجة'),
    meaning,
    h('p', { class: 'muted small' }, 'هذا مو تقييم لنطقك: الكيبورد يصحّح الكلام تلقائياً، فما نعطي درجات على النطق أبداً.'));
}

function summaryPart() {
  const box = h('textarea', { class: 'field mono', dir: 'ltr', lang: 'en', rows: '12', readonly: true });
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(box.value);
      toast('انتسخ');
    } catch {
      box.select();
      toast('حدّد النص وانسخه');
    }
  };
  return {
    el: h('details', { class: 'card dev' },
      h('summary', {}, 'ملخص للمطوّر (اختياري)'),
      h('p', { class: 'muted small' }, 'ما تحتاجه للتعلّم. ينفع بس لو أحد يساعدك في مشكلة بالصوت أو المايك.'),
      box,
      h('button', { class: 'btn block', onclick: copy }, 'انسخ الملخص')),
    update: (c) => { box.value = summaryText(c); },
  };
}

export async function speechCheckScreen() {
  const [profile, meta] = await Promise.all([getProfile(), getMain('meta')]);
  const summary = summaryPart();
  const base = await saveCheck({ userAgent: navigator.userAgent, standalone: isStandalone() });
  summary.update(base);
  return screen({
    title: 'تجربة الصوت والمايك',
    back: '#/',
    body: [
      h('p', {}, 'جرّبها على الآيفون نفسه (3 دقايق). تعرف منها إذا جوالك ينطق الإنجليزي بدون نت، وإذا مايك الكيبورد يكتب كلامك.'),
      voicePart(profile, meta.deviceCheck, summary.update),
      dictationPart(meta.deviceCheck, summary.update),
      summary.el,
    ],
  });
}
