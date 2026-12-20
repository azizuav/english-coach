// Entry point: service worker, storage, router.

import { startRouter } from './router.js';
import { initMeta, requestPersist } from './db.js';
import { h } from './ui.js';
import { homeScreen } from './screens/home.js';
import { onboardingScreen } from './screens/onboarding.js';
import { settingsScreen } from './screens/settings.js';
import { speechCheckScreen } from './screens/speech-check.js';

const routes = {
  '/': homeScreen,
  '/onboarding': onboardingScreen,
  '/settings': settingsScreen,
  '/speech': speechCheckScreen,
};

function registerServiceWorker() {
  if (!('serviceWorker' in navigator)) return;
  navigator.serviceWorker.register('./sw.js').catch((e) => console.warn('Service worker not registered:', e));
}

function showFatal(mount, error) {
  console.error(error);
  mount.replaceChildren(h('section', { class: 'screen' }, h('div', { class: 'body' },
    h('div', { class: 'card notice' },
      h('h2', {}, 'تعذّر فتح التطبيق'),
      h('p', {}, 'ما قدرنا نفتح التخزين على الجهاز. لو Safari في وضع التصفح الخاص، افتحه بالوضع العادي.'),
      h('p', { class: 'muted small', dir: 'ltr' }, String(error?.message ?? error))))));
}

async function main() {
  const mount = document.getElementById('app');
  registerServiceWorker();
  try {
    await initMeta();
    requestPersist().catch((e) => console.warn('storage.persist failed:', e));
    await startRouter(routes, mount);
  } catch (e) {
    showFatal(mount, e);
  }
}

main();
