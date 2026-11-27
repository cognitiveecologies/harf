// js/pairs.js
// Pair/run index over the word list. A "run" is 2 or 3 letter ids in
// reading order (e.g. ['alif','baa']). This module answers: which words
// contain a run, where, and how do I draw a word with that run
// highlighted — using the browser's own Arabic shaping so joins stay real.

import { getLetter, ALL_LETTERS } from '../data/letters.js';
import { WORDS } from '../data/words.js';
import { EXTRA_WORDS } from '../data/words-extra.js';
import { MORE_WORDS } from '../data/words-more.js';
import { VOWELLED } from '../data/vowels.js';

const BASE_CHAR = new Map();
for (const l of ALL_LETTERS) BASE_CHAR.set(l.ar, { id: l.id });
// Hamza seats and madda are alif/waaw/yaa plus a mark.
BASE_CHAR.set('أ', { id: 'alif', mark: 'hamzaAlif' });
BASE_CHAR.set('إ', { id: 'alif', mark: 'hamzaBelowAlif' });
BASE_CHAR.set('آ', { id: 'alif', mark: 'madda' });
BASE_CHAR.set('ٱ', { id: 'alif' });
BASE_CHAR.set('ؤ', { id: 'waaw', mark: 'hamzaWaw' });
BASE_CHAR.set('ئ', { id: 'yaa', mark: 'hamzaYaa' });

/** Split a word into letter tokens; diacritics and bare hamza ride along with the letter before them. */
export function tokenize(ar) {
  const tokens = [];
  for (const ch of ar) {
    const base = BASE_CHAR.get(ch);
    if (base) tokens.push({ id: base.id, text: ch, mark: base.mark });
    else if (tokens.length) {
      tokens[tokens.length - 1].text += ch;
      if (ch === 'ء') tokens[tokens.length - 1].mark = tokens[tokens.length - 1].mark || 'hamza';
    }
  }
  return tokens;
}

/** Remove short vowels, sukun, shadda, tanwin, dagger alif and tatweel. */
export function stripMarks(s) {
  return s.replace(/[\u064B-\u0652\u0670\u0640]/g, '');
}

const VOWELLED_BY_BARE = new Map();
for (const v of VOWELLED) {
  const bare = stripMarks(v);
  if (!VOWELLED_BY_BARE.has(bare)) VOWELLED_BY_BARE.set(bare, v);
}

function build() {
  const seen = new Set();
  const out = [];
  for (const w0 of [...WORDS, ...EXTRA_WORDS, ...MORE_WORDS]) {
    if (seen.has(w0.ar)) continue;
    seen.add(w0.ar);
    // `ar` is what the learner sees: fully vowelled when we have it; `bare` is the unmarked spelling.
    const w = { ...w0, bare: w0.ar, ar: VOWELLED_BY_BARE.get(w0.ar) || w0.ar };
    const tokens = tokenize(w.ar);
    const letters = w.letters || tokens.map((t) => t.id);
    let marks = w.marks;
    if (!marks) {
      const m = [...new Set(tokens.map((t) => t.mark).filter(Boolean))];
      marks = m.length ? m : undefined;
    }
    out.push({ ...w, letters, marks, tokens });
  }
  return out;
}

export const ALL_WORDS = build();

/** Index in `letters` where `run` occurs contiguously, or -1. */
export function findRun(letters, run) {
  outer: for (let i = 0; i + run.length <= letters.length; i++) {
    for (let j = 0; j < run.length; j++) if (letters[i + j] !== run[j]) continue outer;
    return i;
  }
  return -1;
}

export function wordsWithRun(run) {
  return ALL_WORDS.filter((w) => findRun(w.tokens.map((t) => t.id), run) >= 0);
}

/** Words that have every letter of the run, but never as that contiguous run. */
export function wordsWithoutRun(run) {
  return ALL_WORDS.filter((w) => findRun(w.tokens.map((t) => t.id), run) < 0);
}

/** How many of a word's letters aren't in the curriculum yet. */
export function unknownCount(word, knownSet) {
  return word.tokens.filter((t) => !knownSet.has(t.id)).length;
}

/** Typed (font-shaped) text for a run of letters, e.g. ['alif','baa'] → 'اب'. */
export function runText(run) {
  return run.map((id) => getLetter(id).ar).join('');
}

/**
 * A word as a DOM node, with `run` (if found) wrapped in a highlight span.
 * The span covers the run's tokens contiguously, so the font still joins
 * across the span edges (only color changes, nothing that breaks shaping).
 */
export function renderWord(word, run, { className = '' } = {}) {
  const el = document.createElement('span');
  el.className = `arabic word-text ${className}`.trim();
  el.setAttribute('dir', 'rtl');
  const ids = word.tokens.map((t) => t.id);
  const at = run ? findRun(ids, run) : -1;
  if (at < 0) {
    el.textContent = word.ar;
    return el;
  }
  const before = word.tokens.slice(0, at).map((t) => t.text).join('');
  const hit = word.tokens.slice(at, at + run.length).map((t) => t.text).join('');
  const after = word.tokens.slice(at + run.length).map((t) => t.text).join('');
  if (before) el.append(document.createTextNode(before));
  const mark = document.createElement('span');
  mark.className = 'run-hl';
  mark.textContent = hit;
  el.append(mark);
  if (after) el.append(document.createTextNode(after));
  return el;
}

export function runNames(run) {
  return run.map((id) => getLetter(id).name).join(' + ');
}

export function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function pick(arr, n) {
  return shuffle(arr).slice(0, n);
}

// ---------- distractors ----------

const ZWNJ = '‌';

/** Other runs that look like `ids` but aren't it: reversed, or one letter swapped (same-family lookalikes first). */
export function altRuns(ids, knownIds = []) {
  const seen = new Set([ids.join('|')]);
  const out = [];
  const add = (r) => {
    const k = r.join('|');
    if (seen.has(k)) return;
    seen.add(k);
    out.push(r);
  };
  add([...ids].reverse());
  const letterIds = ALL_LETTERS.map((l) => l.id).filter((id) => !['taaMarbuta', 'alifMaqsura'].includes(id));
  for (const pos of shuffle(ids.map((_, i) => i))) {
    const fam = getLetter(ids[pos]).family;
    const lookalikes = letterIds.filter((id) => id !== ids[pos] && getLetter(id).family === fam);
    const known = knownIds.filter((id) => id !== ids[pos] && letterIds.includes(id));
    const pool = lookalikes.length ? lookalikes : known.length ? known : letterIds.filter((id) => id !== ids[pos]);
    for (const sub of pick(pool, 2)) add(ids.map((id, i) => (i === pos ? sub : id)));
  }
  return out;
}

/** Text for a run with joins deliberately broken (only meaningful if the run really joins). */
export function unjoinedText(run) {
  return run.map((id) => getLetter(id).ar).join(ZWNJ);
}

/** True when at least one letter in the run connects to the next — so an "unjoined" version looks different. */
export function runJoins(run) {
  return run.slice(0, -1).some((id) => getLetter(id).joinsNext);
}
