// Tiny DOM helpers shared by the screens.

/** h('button', { class: 'btn', onclick }, 'text', childEl) */
export function h(tag, attrs = {}, ...children) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v == null || v === false) continue;
    if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k === 'html') el.innerHTML = v; // only for static inline SVG
    else el.setAttribute(k, v === true ? '' : v);
  }
  el.append(...children.flat().filter((c) => c != null && c !== false));
  return el;
}

/** English text inside Arabic UI. */
export const en = (text, cls) => h('span', { dir: 'ltr', lang: 'en', class: cls }, text);

/** Arabic text with Latin runs (B1, en-US, Safari…) wrapped as English so RTL order stays right. */
const WORD = "[A-Za-z][\\w.'\u2019-]*";
export const LATIN_RUN = new RegExp(`(${WORD}(?:(?: ?[,/] ?| +)${WORD})*[?!]?)`);

/** Splits text into [arabic, english, arabic, ...]: each maximal Latin run (I'm from Doha, I'm a / I'm an) is one part. */
export const splitLatin = (text) => String(text).split(LATIN_RUN);

export const mixed = (text) => splitLatin(text).map((part, i) => (i % 2 ? en(part) : part));

const ICONS = {
  back: '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  gear: '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><g stroke="currentColor" stroke-width="3.2" stroke-linecap="butt"><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1"/></g><circle cx="12" cy="12" r="6.2" fill="none" stroke="currentColor" stroke-width="2.4"/><circle cx="12" cy="12" r="2.2" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
};

/**
 * A full screen: top bar (title, optional back / settings link), scrollable body,
 * and an optional bottom action area near the thumb.
 */
export function screen({ title, back, settings, body = [], actions = [] }) {
  return h('section', { class: 'screen' },
    h('header', { class: 'bar' },
      back ? h('a', { class: 'icon-btn', href: back, 'aria-label': 'رجوع', html: ICONS.back }) : h('span', { class: 'icon-spacer' }),
      h('h1', { tabindex: '-1' }, title),
      settings ? h('a', { class: 'icon-btn', href: '#/settings', 'aria-label': 'الإعدادات', html: ICONS.gear }) : h('span', { class: 'icon-spacer' })),
    h('div', { class: 'body' }, body),
    actions.length ? h('div', { class: 'actions' }, actions) : null);
}

export const card = (...children) => h('div', { class: 'card' }, children);

/** Radio-like option list. options: [{ value, label, sub?, badge? }] */
export function choiceList(name, options, selected, onChange) {
  return h('div', { class: 'choices', role: 'radiogroup' }, options.map((o) => {
    const input = h('input', { type: 'radio', name, value: String(o.value), checked: String(o.value) === String(selected) });
    input.addEventListener('change', () => onChange(o.value));
    return h('label', { class: 'choice' }, input,
      h('span', { class: 'choice-main' }, h('span', { class: 'choice-label' }, mixed(o.label)),
        o.badge ? h('span', { class: 'badge' }, o.badge) : null),
      o.sub ? h('span', { class: 'choice-sub' }, mixed(o.sub)) : null);
  }));
}

/** A disabled button for a feature that comes later, with a readable "قريباً" badge. */
export const soonButton = (label, cls = '') =>
  h('button', { class: `btn block soon-btn ${cls}`, disabled: true }, label, h('span', { class: 'soon' }, 'قريباً'));

let toastTimer;
export function toast(message) {
  let el = document.querySelector('.toast');
  if (!el) {
    el = h('div', { class: 'toast', role: 'status', 'aria-live': 'polite' });
    document.body.append(el);
  }
  // Sit just above the bottom action buttons when the screen has them.
  const actions = document.querySelector('.actions');
  const above = actions ? Math.max(0, window.innerHeight - actions.getBoundingClientRect().top) : 0;
  el.style.setProperty('--toast-above', `${above}px`);
  el.textContent = message;
  el.dataset.hash = location.hash; // belongs to this screen only
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}

/** Called on every route render: a toast from another screen disappears at once. */
export const hideToast = () => document.querySelector('.toast.show')?.classList.remove('show');

export function clearStaleToast() {
  const el = document.querySelector('.toast.show');
  if (el && el.dataset.hash !== location.hash) el.classList.remove('show');
}

export const formatDate = (iso) =>
  new Date(iso).toLocaleDateString('ar-u-ca-gregory-nu-latn', { day: 'numeric', month: 'long', year: 'numeric' });
