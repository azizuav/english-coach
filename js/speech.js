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

/** English voices for an accent ('en-US' | 'en-GB'), offline voices first. */
export function voicesFor(voices, accent) {
  return voices
    .filter((v) => normLang(v.lang).toLowerCase() === accent.toLowerCase())
    .sort((a, b) => Number(b.localService) - Number(a.localService) || a.name.localeCompare(b.name));
}

/** The accent to actually use: British falls back to American when the device has no en-GB voice. */
export function usableAccent(voices, accent) {
  if (!voices.length || voicesFor(voices, accent).length) return accent;
  return 'en-US';
}

export function englishVoices(voices) {
  return voices.filter((v) => normLang(v.lang).toLowerCase().startsWith('en'));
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
