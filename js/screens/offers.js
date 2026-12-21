// Offer cards on Home (mode, calibration, resized plan) and the mode switch used by Settings.

import { h, card, toast } from '../ui.js';
import { getMain, put } from '../db.js';
import { saveProfile } from '../profile.js';
import { emptyStats } from '../stats.js';
import { protectWeek } from '../modes.js';
import { unitAfter } from '../catalog.js';

/** Changes the mode and protects this week's streak when the mode protects it. */
export async function setMode(mode, today) {
  await saveProfile({ mode });
  const stats = await getMain('stats', emptyStats());
  await put('stats', { ...stats, protectedWeeks: protectWeek(stats.protectedWeeks, mode, today) });
}

async function shiftUnit(catalog, profile, delta) {
  const target = catalog && unitAfter(catalog, profile.currentUnit ?? catalog.units[0].id, delta);
  if (target) await saveProfile({ currentUnit: target.id, unitDay: 0, unitDayDate: null, contentPhase: target.phaseKey });
}

export function offerCard(offer, { catalog, profile, today, onDone }) {
  const answer = async (yes) => {
    const patch = yes ? offer.yes : offer.no;
    const { mode, ...rest } = patch;
    await saveProfile(rest);
    if (yes && mode) await setMode(mode, today);
    if (yes && offer.unitShift) await shiftUnit(catalog, profile, offer.unitShift);
    toast('تمام');
    onDone();
  };
  return card(h('p', {}, offer.text), h('div', { class: 'row' },
    h('button', { class: 'btn primary', onclick: () => answer(true) }, offer.yesLabel),
    h('button', { class: 'btn', onclick: () => answer(false) }, offer.noLabel)));
}
