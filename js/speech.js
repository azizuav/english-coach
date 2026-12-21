// Text-to-speech via speechSynthesis (offline iPhone voices).
// iOS: voices load asynchronously, and the first speak() must run inside a user tap.
// Word-boundary events are optional extras — callers must work without them.

export const ACCENTS = { 'en-US': 'أمريكية', 'en-GB': 'بريطانية' };
export const RATES = [
  { value: 0.75, label: 'بطيء' },
  { value: 0.9, label: 'متوسط' },
  { value: 1, label: 'عادي' },
];

export const supported = () => typeof window !== 'undefined' && 'speechSynthesis' in window;

const normLang = (lang) => (lang || '').replace('_', '-');

// Apple novelty/effect voices (singing, robot, whisper…) and the robotic Eloquence set:
// not usable for learning pronunciation, so they never appear.
const NOVELTY = new Set(['albert', 'bad news', 'bahh', 'bells', 'boing', 'bubbles', 'cellos', 'deranged',
  'good news', 'hysterical', 'jester', 'junior', 'kathy', 'organ', 'pipe organ', 'princess', 'ralph',
  'superstar', 'trinoids', 'whisper', 'wobble', 'zarvox', 'fred', 'eddy', 'flo', 'grandma', 'grandpa',
  'reed', 'rocko', 'sandy', 'shelley']);
const baseName = (v) => (v.name || '').toLowerCase().replace(/\s*\(.*\)\s*$/, '').trim();

/** True for natural voices fit for learning (drops Apple novelty and Eloquence voices). */
export function isLearningVoice(v) {
  const uri = (v.voiceURI || '').toLowerCase();
  if (uri.includes('eloquence') || uri.includes('speech.synthesis.voice.')) return false;
  return !NOVELTY.has(baseName(v));
}

/** 2 = Premium, 1 = Enhanced, 0 = standard. */
export function voiceQuality(v) {
  const s = `${v.name} ${v.voiceURI}`.toLowerCase();
  if (s.includes('premium')) return 2;
  if (s.includes('enhanced')) return 1;
  return 0;
}

/** Learning voices for an accent ('en-US' | 'en-GB'): best quality first, then offline, then name. */
export function voicesFor(voices, accent) {
  return voices
    .filter((v) => normLang(v.lang).toLowerCase() === accent.toLowerCase() && isLearningVoice(v))
    .sort((a, b) => voiceQuality(b) - voiceQuality(a)
      || Number(b.localService) - Number(a.localService) || a.name.localeCompare(b.name));
}

/** The saved voice if it is still a learning voice, else the best one for the accent. */
export function pickVoice(voices, saved, accent) {
  const own = findVoice(voices.filter(isLearningVoice), saved);
  return own ?? voicesFor(voices, accent)[0] ?? null;
}

/** The accent to actually use: British falls back to American when the device has no en-GB voice. */
export function usableAccent(voices, accent) {
  if (!voices.length || voicesFor(voices, accent).length) return accent;
  return 'en-US';
}

export function englishVoices(voices) {
  return voices.filter((v) => normLang(v.lang).toLowerCase().startsWith('en') && isLearningVoice(v));
}

/** Resolves with the voice list; waits for `voiceschanged` (or gives up after `ms`). */
export function loadVoices(ms = 3000) {
  if (!supported()) return Promise.resolve([]);
  const now = speechSynthesis.getVoices();
  if (now.length) return Promise.resolve(now);
  return new Promise((resolve) => {
    const finish = () => {
      clearTimeout(timer);
      speechSynthesis.removeEventListener('voiceschanged', finish);
      resolve(speechSynthesis.getVoices());
    };
    const timer = setTimeout(finish, ms);
    speechSynthesis.addEventListener('voiceschanged', finish);
  });
}

export function findVoice(voices, saved) {
  if (!saved) return null;
  return voices.find((v) => v.voiceURI === saved.voiceURI) ?? voices.find((v) => v.name === saved.name) ?? null;
}

/**
 * Speaks `text`. Call synchronously from a tap handler (no await before it) so iOS allows it.
 * handlers: { onStart, onBoundary(charIndex, charLength), onEnd, onError }
 */
export function speak(text, { voice, lang = 'en-US', rate = 1 } = {}, handlers = {}) {
  if (!supported()) {
    handlers.onError?.('unsupported');
    return;
  }
  if (speechSynthesis.speaking || speechSynthesis.pending) speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = voice?.lang ?? lang;
  if (voice) u.voice = voice;
  u.rate = rate;
  u.onstart = () => handlers.onStart?.();
  u.onboundary = (e) => { if (e.name === 'word') handlers.onBoundary?.(e.charIndex, e.charLength); };
  u.onend = () => handlers.onEnd?.();
  u.onerror = (e) => handlers.onError?.(e.error);
  speechSynthesis.speak(u);
}

export const voiceInfo = (v) => ({ name: v.name, lang: normLang(v.lang), voiceURI: v.voiceURI, local: v.localService });

export function stopSpeech() {
  if (supported()) speechSynthesis.cancel();
}

/**
 * Speaks several sentences in a row, all queued inside the same tap (iOS-safe).
 * handlers: { onSentence(i) when sentence i starts, onEnd, onError }. Whole-sentence highlight only.
 */
export function speakQueue(sentences, { voice, lang = 'en-US', rate = 1 } = {}, handlers = {}) {
  if (!supported()) {
    handlers.onError?.('unsupported');
    return;
  }
  speechSynthesis.cancel();
  sentences.forEach((text, i) => {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = voice?.lang ?? lang;
    if (voice) u.voice = voice;
    u.rate = rate;
    u.onstart = () => handlers.onSentence?.(i);
    if (i === sentences.length - 1) u.onend = () => handlers.onEnd?.();
    u.onerror = (e) => { if (e.error !== 'canceled' && e.error !== 'interrupted') handlers.onError?.(e.error); };
    speechSynthesis.speak(u);
  });
}
