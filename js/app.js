// Entry point: service worker, storage, router.

import { startRouter } from './router.js';
import { initMeta, requestPersist } from './db.js';
import { h } from './ui.js';
import { homeScreen } from './screens/home.js';
import { onboardingScreen } from './screens/onboarding.js';
import { settingsScreen } from './screens/settings.js';
import { speechCheckScreen } from './screens/speech-check.js';
import { lessonScreen } from './screens/lesson.js';
import { checkScreen } from './screens/unit-check.js';
import { thenNowScreen } from './screens/then-now.js';
import { activateWaitingWorker, loadManifest, downloadPhases, phasesToDownload } from './content.js';
import { getProfile } from './profile.js';

const routes = {
  '/': homeScreen,
  '/onboarding': onboardingScreen,
  '/settings': settingsScreen,
  '/speech': speechCheckScreen,
  '/lesson': lessonScreen,
  '/check': checkScreen,
  '/then-now': thenNowScreen,
};

const LESSON_ROUTES = ['/lesson', '/check', '/then-now'];

/** A new app version waits until the learner is between lessons, then takes over and the page reloads once. */
function registerServiceWorker() {
  if (!('serviceWorker' in navigator)) return;
  const hadController = Boolean(navigator.serviceWorker.controller);
  navigator.serviceWorker.register('./sw.js').catch((e) => console.warn('Service worker not registered:', e));
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (hadController) location.reload(); });
  window.addEventListener('hashchange', activateBetweenLessons);
}

function activateBetweenLessons() {
  const path = location.hash.replace(/^#/, '').split('?')[0] || '/';
  if (!LESSON_ROUTES.includes(path)) activateWaitingWorker();
}

/** Quietly keeps the current + next phase in the offline content cache (errors are fine: we retry next start). */
async function keepContentOffline() {
  const profile = await getProfile();
  const manifest = await loadManifest();
  await downloadPhases(manifest, phasesToDownload(manifest, profile.contentPhase ?? manifest.phases[0]));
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
    activateBetweenLessons();
    keepContentOffline().catch(() => {});
  } catch (e) {
    showFatal(mount, e);
  }
}

main();
