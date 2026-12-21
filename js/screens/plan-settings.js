// Settings sections for the study plan: week goal, mode (Ramadan / travel / pause), and the
// offline content download with its "ready until unit X" label.

import { h, card, choiceList, toast } from '../ui.js';
import { saveProfile, GOAL_OPTIONS, GOAL_NOTE, MODE_OPTIONS } from '../profile.js';
import { studyDay } from '../queue.js';
import { setMode } from './offers.js';
import { loadManifest, cachedContentFiles, downloadPhases, phasesToDownload, readyUntil, readyLabel, findUnit } from '../content.js';
import { progressBar } from './widgets.js';

export function goalModeSection(profile, saved) {
  return card(
    h('h2', {}, 'هدف الأسبوع'),
    choiceList('goal', GOAL_OPTIONS, profile.weekGoal, async (v) => { await saveProfile({ weekGoal: v }); saved(); }),
    h('p', { class: 'muted small' }, GOAL_NOTE),
    h('h2', {}, 'وضع الدراسة'),
    choiceList('mode', MODE_OPTIONS, profile.mode, async (v) => { await setMode(v, studyDay()); saved(); }));
}

/** The manifest cut to the phases we keep offline (current + next), so the label ignores finished phases. */
const kept = (manifest, phase) => ({ ...manifest, phases: phasesToDownload(manifest, phase) });

export async function contentSection(profile) {
  const manifest = await loadManifest().catch(() => null);
  if (!manifest?.phases?.length) return card(h('h2', {}, 'المحتوى بدون نت'), h('p', { class: 'muted' }, 'المحتوى ما نزل بعد. افتح التطبيق مع إنترنت.'));
  const phase = profile.contentPhase ?? manifest.phases[0];
  const label = h('p', { role: 'status' });
  const bar = h('div', { hidden: true });
  const refresh = async () => {
    const last = readyUntil(kept(manifest, phase), await cachedContentFiles());
    label.textContent = readyLabel(last && await findUnit(manifest, last));
  };
  const button = h('button', { class: 'btn block', onclick: async () => {
    button.disabled = true;
    bar.hidden = false;
    try {
      await downloadPhases(manifest, kept(manifest, phase).phases, (done, total) => bar.replaceChildren(progressBar(done, total)));
      toast('تم تنزيل المحتوى');
    } catch {
      toast('تعذّر التنزيل. جرّب مع إنترنت أقوى.');
    }
    bar.hidden = true;
    button.disabled = false;
    refresh();
  } }, 'نزّل المحتوى للمرحلة الحالية والجاية');
  await refresh();
  return card(h('h2', {}, 'المحتوى بدون نت'), label, bar, button);
}
