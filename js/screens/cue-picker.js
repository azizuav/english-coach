// Fixed study-time picker (habit cue), used by onboarding and settings.

import { h, choiceList } from '../ui.js';
import { CUE_PRESETS, formatTime } from '../profile.js';

/** onChange({ kind, time? }) fires on every valid change. */
export function cuePicker(cue, onChange) {
  let state = cue ? { ...cue } : null;
  const time = h('input', { type: 'time', value: cue?.time ?? '21:00', 'aria-label': 'الساعة' });
  const shown = h('span', { class: 'time-shown', 'aria-hidden': 'true' });
  const show = () => { shown.textContent = formatTime(time.value); };
  show();
  time.addEventListener('input', show);
  // Desktop browsers only open their picker from the (hidden) clock icon; iOS opens its wheel on tap anyway.
  time.addEventListener('click', () => { try { time.showPicker?.(); } catch { /* not allowed here */ } });
  const timeRow = h('label', { class: 'time-row', hidden: state?.kind !== 'custom' }, 'الساعة',
    h('span', { class: 'time-box' }, shown, time));

  const list = choiceList('cue', CUE_PRESETS, state?.kind, (kind) => {
    state = kind === 'custom' ? { kind, time: time.value } : { kind };
    timeRow.hidden = kind !== 'custom';
    onChange(state);
  });
  time.addEventListener('change', () => {
    show();
    if (state?.kind !== 'custom' || !time.value) return;
    state = { kind: 'custom', time: time.value };
    onChange(state);
  });
  return h('div', { class: 'cue-picker' }, list, timeRow);
}
