// js/progress.js
// Owns the curriculum (which letters/marks you've added, and in what
// order), and a Leitner-box spaced-repetition schedule over the
// items that come out of it (joined letter pairs/triples, marks). Everything is persisted to localStorage as one JSON blob,
// with export/import so a browser reset can't wipe your progress.

import { getLetter, ALL_LETTERS, NON_CONNECTORS } from '../data/letters.js';
import { getMark, MARKS } from '../data/marks.js';
import { shape } from './shaping.js';

const STORAGE_KEY = 'arabicGame.v1';

// Leitner box intervals, in days. Box index 0 = just missed / brand
// new, reviewed again almost immediately; box 5 = comfortably known.
const BOX_INTERVALS_DAYS = [0, 1, 3, 7, 14, 30];
const MAX_BOX = BOX_INTERVALS_DAYS.length - 1;

// Cap on how many fresh 3-letter clusters get generated per
// letter-add, so the practice set grows steadily instead of
// exploding combinatorially once you know 15+ letters.
const TRIPLE_SAMPLE_CAP = 12;

function defaultState() {
  return {
    version: 2,
    knownLetters: [],   // letter ids, in the order you added them — this IS your curriculum
    knownMarks: [],
    audioEnabled: true, // spoken letter names via the Web Speech API
    srs: {},            // itemId -> { box, due (epoch ms), reps, lapses, kind, data }
    createdAt: Date.now(),
  };
}

let state = null;

export function loadState() {
  if (state) return state;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    state = raw ? JSON.parse(raw) : defaultState();
    if (!state.version) state = defaultState();
    migrate(state);
  } catch (e) {
    console.warn('progress.js: failed to load saved state, starting fresh', e);
    state = defaultState();
  }
  return state;
}

// v1 → v2: single-letter "form" items and the hand-style preference are
// gone (the app now teaches letters as pairs, in typed text). Clusters
// you'd already practiced count as introduced.
function migrate(s) {
  if (s.version >= 2) return;
  for (const [id, item] of Object.entries(s.srs || {})) {
    if (item.kind === 'form') delete s.srs[id];
    else if (item.kind === 'cluster' && item.reps > 0) item.seen = true;
  }
  delete s.handStyle;
  s.version = 2;
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(s)); } catch (e) { /* ignore */ }
}

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function exportJSON() {
  return JSON.stringify(loadState(), null, 2);
}

export function importJSON(json) {
  const parsed = JSON.parse(json);
  if (!parsed || typeof parsed !== 'object' || !('knownLetters' in parsed)) {
    throw new Error('That file doesn’t look like Arabic-game progress data.');
  }
  state = parsed;
  save();
  return state;
}

export function resetAll() {
  state = defaultState();
  save();
}

// ---------- curriculum ----------

export function getKnownLetters() {
  return [...loadState().knownLetters];
}

export function getKnownMarks() {
  return [...loadState().knownMarks];
}

export function isLetterKnown(id) {
  return loadState().knownLetters.includes(id);
}

export function isMarkKnown(id) {
  return loadState().knownMarks.includes(id);
}

function upsertSrsItem(itemId, kind, data) {
  const s = loadState();
  if (s.srs[itemId]) return; // already exists, don't reset progress on it
  s.srs[itemId] = { box: 0, due: Date.now(), reps: 0, lapses: 0, kind, data, seen: false };
}

/** Add a letter to the curriculum and grow the pair (and sampled
 * triple) practice set against every letter already known. */
export function addLetter(id) {
  const s = loadState();
  const letter = getLetter(id);
  if (!letter) throw new Error(`progress.js: unknown letter "${id}"`);
  if (s.knownLetters.includes(id)) return s;

  const priorKnown = [...s.knownLetters];
  s.knownLetters.push(id);

  // Grow 2-letter clusters: every ordered pair between the new
  // letter and each already-known letter, both directions.
  for (const other of priorKnown) {
    for (const pair of [[other, id], [id, other]]) {
      const itemId = `cluster:${pair.join('-')}`;
      upsertSrsItem(itemId, 'cluster', { ids: pair, shaped: shape(pair) });
    }
  }

  // Sample 3-letter clusters once there's enough known, weighted
  // toward including a non-connector (the letters that actually
  // trip people up) and always including the newly added letter.
  if (priorKnown.length >= 2) {
    const pool = priorKnown;
    const samples = sampleTriples(pool, id, TRIPLE_SAMPLE_CAP);
    for (const triple of samples) {
      const itemId = `cluster:${triple.join('-')}`;
      upsertSrsItem(itemId, 'cluster', { ids: triple, shaped: shape(triple) });
    }
  }

  save();
  return s;
}

function sampleTriples(knownOthers, newId, cap) {
  const out = [];
  const seen = new Set();
  const candidates = [];
  for (const a of knownOthers) {
    for (const b of knownOthers) {
      if (a === b) continue;
      // three positions the new letter can sit in
      candidates.push([newId, a, b]);
      candidates.push([a, newId, b]);
      candidates.push([a, b, newId]);
    }
  }
  // Weight toward triples containing a non-connector — shuffle then
  // stable-sort non-connector-containing triples first.
  shuffleInPlace(candidates);
  candidates.sort((a, b) => score(b) - score(a));
  function score(triple) {
    return triple.some((x) => NON_CONNECTORS.includes(x)) ? 1 : 0;
  }
  for (const t of candidates) {
    const key = t.join('-');
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(t);
    if (out.length >= cap) break;
  }
  return out;
}

function shuffleInPlace(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
}

export function addMark(id) {
  const s = loadState();
  const mark = getMark(id);
  if (!mark) throw new Error(`progress.js: unknown mark "${id}"`);
  if (s.knownMarks.includes(id)) return s;
  s.knownMarks.push(id);
  upsertSrsItem(`mark:${id}`, 'mark', { markId: id });
  save();
  return s;
}

export function setAudioEnabled(v) {
  const s = loadState();
  s.audioEnabled = !!v;
  save();
}

export function getAudioEnabled() {
  return loadState().audioEnabled !== false;
}

// ---------- clusters / words ----------

/** All clusters (2- and 3-letter) currently unlocked in the SRS set. */
export function getClusters() {
  const s = loadState();
  return Object.entries(s.srs)
    .filter(([, item]) => item.kind === 'cluster')
    .map(([itemId, item]) => ({ itemId, ...item }));
}

/** Mark a pair/triple as introduced (its intro card has been shown). */
export function markSeen(itemId) {
  const s = loadState();
  if (s.srs[itemId] && !s.srs[itemId].seen) {
    s.srs[itemId].seen = true;
    save();
  }
}

/** Filter a word list (see data/words.js) down to words whose every
 * letter (and, if present, every mark) you've unlocked. */
export function unlockedWords(wordList) {
  const s = loadState();
  const known = new Set(s.knownLetters);
  const knownMarks = new Set(s.knownMarks);
  return wordList.filter((w) => {
    const lettersOk = w.letters.every((id) => known.has(id));
    const marksOk = !w.marks || w.marks.every((id) => knownMarks.has(id));
    return lettersOk && marksOk;
  });
}

// ---------- Leitner SRS ----------

export function allSrsItems() {
  const s = loadState();
  return Object.entries(s.srs).map(([itemId, item]) => ({ itemId, ...item }));
}

export function dueItems(kind, now = Date.now()) {
  return allSrsItems()
    .filter((item) => (!kind || item.kind === kind) && item.due <= now)
    .sort((a, b) => a.due - b.due);
}

export function reviewItem(itemId, correct) {
  const s = loadState();
  const item = s.srs[itemId];
  if (!item) return;
  item.reps += 1;
  if (correct) {
    item.box = Math.min(MAX_BOX, item.box + 1);
  } else {
    item.lapses += 1;
    item.box = 0;
  }
  const days = BOX_INTERVALS_DAYS[item.box];
  item.due = Date.now() + days * 24 * 60 * 60 * 1000;
  save();
}

export function srsStats() {
  const items = allSrsItems();
  const dueNow = items.filter((i) => i.due <= Date.now()).length;
  const mastered = items.filter((i) => i.box === MAX_BOX).length;
  return { total: items.length, due: dueNow, mastered };
}
