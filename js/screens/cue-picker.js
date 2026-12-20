// Fixed study-time picker (habit cue), used by onboarding and settings.

import { h, choiceList } from '../ui.js';
import { CUE_PRESETS } from '../profile.js';

/** onChange({ kind, time? }) fires on every valid change. */
export function cuePicker(cue, onChange) {
  let state = cue ? { ...cue } : null;
  const time = h('input', { type: 'time', class: 'time-input', dir: 'ltr', value: cue?.time ?? '21:00' });
  const timeRow = h('label', { class: 'time-row', hidden: state?.kind !== 'custom' }, 'الساعة', time);

  const list = choiceList('cue', CUE_PRESETS, state?.kind, (kind) => {
    state = kind === 'custom' ? { kind, time: time.value } : { kind };
    timeRow.hidden = kind !== 'custom';
    onChange(state);
  });
  time.addEventListener('change', () => {
    if (state?.kind !== 'custom' || !time.value) return;
    state = { kind: 'custom', time: time.value };
    onChange(state);
  });
  return h('div', { class: 'cue-picker' }, list, timeRow);
}
