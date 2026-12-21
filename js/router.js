// Hash router: '#/settings' → routes['/settings']. Unknown routes fall back to '/'.
// A route is an async function () => HTMLElement.

import { clearStaleToast } from './ui.js';

// '#/settings?backup' → path '/settings', query 'backup'.
const hashParts = () => location.hash.replace(/^#/, '').split('?');
export const currentPath = () => hashParts()[0] || '/';
export const currentQuery = () => hashParts()[1] ?? '';

export function go(path) {
  if (currentPath() === path) window.dispatchEvent(new HashChangeEvent('hashchange'));
  else location.hash = `#${path}`;
}

export function startRouter(routes, mount) {
  let renderId = 0;
  async function render() {
    const id = ++renderId;
    clearStaleToast(); // the old screen's toast goes at once, not after the next screen loads
    const route = routes[currentPath()] ?? routes['/'];
    const view = await route();
    if (id !== renderId) return; // a newer navigation started while we were rendering
    mount.replaceChildren(view);
    clearStaleToast();
    window.scrollTo(0, 0);
    view.querySelector('h1')?.focus({ preventScroll: true });
  }
  window.addEventListener('hashchange', render);
  return render();
}
