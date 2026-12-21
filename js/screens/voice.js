// The voice for a lesson: loaded once (voices arrive asynchronously), then speak() calls are
// synchronous so they run inside a tap (iOS rule). Falls back silently when speech is missing.

import { loadVoices, pickVoice, usableAccent, speak, speakQueue, stopSpeech, supported } from '../speech.js';

const SLOW = 0.7;

export async function createSpeaker(profile) {
  const voices = supported() ? await loadVoices() : [];
  const accent = usableAccent(voices, profile.accent);
  const voice = pickVoice(voices, profile.voice, accent);
  const opts = (slow) => ({ voice, lang: accent, rate: slow ? Math.min(SLOW, profile.rate) : profile.rate });
  return {
    available: supported(),
    say: (text, { slow = false, ...handlers } = {}) => speak(text, opts(slow), handlers),
    queue: (sentences, { slow = false, ...handlers } = {}) => speakQueue(sentences, opts(slow), handlers),
    stop: stopSpeech,
  };
}
