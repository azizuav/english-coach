// Offers shown on Home: Ramadan/travel mode, week-1 calibration, resized plan. Pure.
// Each offer: { id, text, yesLabel, noLabel, yes, no, unitShift? } where yes/no are profile patches.
// Nothing changes unless the learner says yes; "no" is remembered so the question never repeats.

import { modeOffer } from './modes.js';
import { calibrationOffer, planOffer } from './calibration.js';

const remember = (offers, key, value) => ({ offers: { ...offers, [key]: value } });

function modeCard(profile, today) {
  const offers = profile.offers ?? {};
  const offer = modeOffer({ mode: profile.mode, today, offers });
  if (!offer || (!offer.offerKey && offers.modeEnd === today)) return null;
  const seen = offer.offerKey ? remember(offers, 'mode', offer.offerKey) : remember(offers, 'modeEnd', today);
  return { id: 'mode', text: offer.text, yesLabel: 'إي', noLabel: 'لا، خلّه',
    yes: { mode: offer.mode, ...seen }, no: seen };
}

function calibrationCard(profile, attempts, today) {
  const offers = profile.offers ?? {};
  const offer = calibrationOffer(attempts, Boolean(offers.calibration));
  if (!offer) return null;
  const seen = remember(offers, 'calibration', today);
  return { id: 'calibration', text: offer.text, yesLabel: 'إي', noLabel: 'لا، كمّل',
    yes: seen, no: seen, unitShift: offer.kind === 'advance' ? 1 : -1 };
}

function planCard(profile, logs, today) {
  const offers = profile.offers ?? {};
  const offer = planOffer(logs, profile.dailyMinutes, Boolean(offers.plan));
  if (!offer) return null;
  const seen = remember(offers, 'plan', today);
  return { id: 'plan', text: offer.text, yesLabel: 'عدّل', noLabel: 'خلّها',
    yes: { dailyMinutes: offer.minutes, ...seen }, no: seen };
}

export function collectOffers({ profile, attempts, logs, today }) {
  return [modeCard(profile, today), calibrationCard(profile, attempts, today), planCard(profile, logs, today)]
    .filter(Boolean);
}
