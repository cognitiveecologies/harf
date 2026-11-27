// js/shaping.js
// The core engine: turn a sequence of letter ids (in normal reading
// order, right-to-left as Arabic is read) into a sequence of
// positional forms, applying the mandatory lam-alif ligature.
//
// Reading order here means index 0 is the FIRST letter read, i.e.
// the rightmost glyph on the page. "next" = the following letter,
// which sits visually to the LEFT. "prev" = the preceding letter,
// visually to the RIGHT.

import { getLetter, LAM_ALIF } from '../data/letters.js';

export const FORMS = ['isolated', 'initial', 'medial', 'final'];

/**
 * @param {string[]} ids - letter ids in reading order, e.g. ['baa','yaa','taa'] for بيت
 * @returns {{id:string, form:string, ligature?:boolean, sourceIds?:string[]}[]}
 */
export function shape(ids) {
  if (!ids || ids.length === 0) return [];

  // Step 1: resolve the mandatory lam-alif ligature. Any run of
  // ['laam','alif'] collapses into a single lamAlif unit before form
  // resolution, because the ligature itself is what participates in
  // joining, not the two letters separately.
  const units = [];
  for (let i = 0; i < ids.length; i++) {
    if (ids[i] === 'laam' && ids[i + 1] === 'alif') {
      units.push({ id: LAM_ALIF.id, joinsNext: false, sourceIds: ['laam', 'alif'] });
      i++; // consume the alif too
    } else {
      const letter = getLetter(ids[i]);
      if (!letter) {
        throw new Error(`shaping.js: unknown letter id "${ids[i]}"`);
      }
      units.push({ id: letter.id, joinsNext: letter.joinsNext });
    }
  }

  // Step 2: resolve each unit's form. A unit receives a connection
  // from its right (from the previous unit) only if that previous
  // unit is itself capable of extending a stroke forward
  // (prev.joinsNext). A unit extends a connection to its left (into
  // the next unit) only if IT is capable of joining next — the next
  // unit's own properties don't matter, every letter can always be
  // joined *into*.
  return units.map((unit, i) => {
    const prev = units[i - 1];
    const next = units[i + 1];
    const hasRight = !!prev && !!prev.joinsNext;
    const hasLeft = !!next && !!unit.joinsNext;

    let form;
    if (hasRight && hasLeft) form = 'medial';
    else if (hasRight && !hasLeft) form = 'final';
    else if (!hasRight && hasLeft) form = 'initial';
    else form = 'isolated';

    const out = { id: unit.id, form };
    if (unit.sourceIds) out.ligature = true, out.sourceIds = unit.sourceIds;
    return out;
  });
}

/**
 * Which forms are even reachable for a given letter id, independent
 * of context. Non-connectors only ever show up as isolated or final;
 * a full connector can appear in all four. Used by the library view
 * so it doesn't render two dead, greyed-out slots for ا د ذ ر ز و —
 * it shows exactly the two real slots, which is itself a small
 * lesson in the join rule.
 */
export function reachableForms(letterId) {
  if (letterId === LAM_ALIF.id) return ['isolated', 'final'];
  const letter = getLetter(letterId);
  if (!letter) return [];
  if (letter.onlyFinalIsolated) return ['isolated', 'final'];
  return letter.joinsNext ? FORMS : ['isolated', 'final'];
}

/**
 * All ordered 2-letter clusters buildable from a set of known letter
 * ids, both directions (A-then-B and B-then-A are different clusters
 * because they produce different forms). Used to grow the practice
 * set every time a new letter is unlocked.
 */
const ZWJ = '‍';

/**
 * A typed Arabic string that renders as the given letter forced into
 * a specific positional form, using the zero-width joiner rather
 * than a hand-transcribed Unicode Presentation-Forms table — ZWJ
 * rides the font's own real shaping engine, so it's correct for
 * every font automatically instead of risking a typo'd codepoint.
 * Non-connectors simply ignore the join request they can't make.
 */
export function positionalGlyph(ar, form) {
  switch (form) {
    case 'initial': return ar + ZWJ;
    case 'final': return ZWJ + ar;
    case 'medial': return ZWJ + ar + ZWJ;
    default: return ar;
  }
}

export function pairClusters(knownIds) {
  const out = [];
  for (const a of knownIds) {
    for (const b of knownIds) {
      if (a === b) continue;
      out.push([a, b]);
    }
  }
  return out;
}
