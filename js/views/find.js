// js/views/find.js — the pair, in the wild. Two kinds of round:
//   "Which word contains X then Y?"   pick the one word out of four
//   "Which pair is highlighted here?" name the pair inside a word
// Words may contain letters you haven't learned yet — that's the point:
// you're training your eye to catch a pair among unfamiliar shapes.

import { getClusters, getKnownLetters } from '../progress.js';
import { speakArabic } from '../audio.js';
import { runSession } from '../session.js';
import {
  ALL_WORDS, wordsWithRun, findRun, unknownCount, renderWord, runText, runNames,
  altRuns, shuffle, pick,
} from '../pairs.js';

const SESSION_SIZE = 10;

export async function render(container) {
  const known = getKnownLetters();
  const knownSet = new Set(known);
  const clusters = getClusters();
  const seen = clusters.filter((c) => c.seen);
  const pool = seen.length ? seen : clusters;

  if (pool.length === 0) {
    container.innerHTML = '<div class="empty-state"><span class="arabic">كتاب</span>Add at least two letters in Letters first — then you can hunt for their pairs in real words.</div>';
    return () => {};
  }

  const now = Date.now();
  const due = pool.filter((c) => c.due <= now);
  const usingDue = due.length > 0;
  const withWords = shuffle(usingDue ? due : pool).filter((c) => wordsWithRun(c.data.ids).length > 0);
  const queue = withWords.slice(0, SESSION_SIZE);

  if (queue.length === 0) {
    container.innerHTML = '<div class="empty-state"><span class="arabic">؟</span>None of your pairs turn up in the word list yet. Try adding more letters.</div>';
    return () => {};
  }

  return runSession(container, {
    queue,
    note: usingDue ? '' : 'Nothing due right now — hunting through your known pairs anyway.',
    doneGlyph: '🔍',
    renderRound(item, host, done) {
      const ids = item.data.ids;
      if (Math.random() < 0.6) roundFindWord(item, ids, host, done);
      else roundNamePair(item, ids, host, done);
    },
  });

  function roundFindWord(item, ids, host, done) {
    const targets = wordsWithRun(ids)
      .map((w) => ({ w, score: unknownCount(w, knownSet) + Math.random() * 2 }))
      .sort((a, b) => a.score - b.score);
    const target = targets[0].w;

    // Tricky distractors first: words with the same letters but not this pair
    // (wrong order, or not touching), then words with just one of them.
    const others = ALL_WORDS.filter((w) => findRun(w.tokens.map((t) => t.id), ids) < 0 && w.ar !== target.ar);
    const tier = (w) => {
      const wi = w.tokens.map((t) => t.id);
      const has = ids.filter((id) => wi.includes(id)).length;
      return has === ids.length ? 0 : has > 0 ? 1 : 2;
    };
    const shuffled = shuffle(others);
    const distractors = [];
    for (const t of [0, 1, 2]) {
      for (const w of shuffled) {
        if (distractors.length >= 3) break;
        if (tier(w) === t && !distractors.includes(w)) distractors.push(w);
      }
    }
    const options = shuffle([target, ...distractors.slice(0, 3)]);

    host.innerHTML = `
      <div style="text-align:center; margin-bottom:14px;">
        <div style="font-size:17px; font-weight:700;">Which word contains ${ids.map((id) => runNames([id])).join(' then ')}?</div>
        <div class="pair-big-sm arabic" dir="rtl" style="margin-top:6px;">${runText(ids)}</div>
      </div>`;
    const grid = el('div', 'opt-grid');
    options.forEach((w) => {
      const btn = el('button', 'btn opt-btn');
      btn.appendChild(renderWord(w, null));
      btn.dataset.correct = String(w === target);
      btn.addEventListener('click', () => {
        const right = w === target;
        grid.querySelectorAll('button').forEach((b, i) => {
          b.disabled = true;
          const bw = options[i];
          const isTarget = bw === target;
          b.replaceChildren(renderWord(bw, isTarget ? ids : null), gloss2(bw));
          if (isTarget) { b.style.borderColor = 'var(--accent)'; b.style.background = 'var(--accent-soft)'; }
        });
        if (!right) { btn.style.borderColor = 'var(--danger)'; btn.style.background = 'var(--danger-soft)'; }
        speakArabic(target.ar);
        done(right);
      });
      grid.appendChild(btn);
    });
    host.appendChild(grid);
  }

  function roundNamePair(item, ids, host, done) {
    const target = wordsWithRun(ids)
      .map((w) => ({ w, score: unknownCount(w, knownSet) + Math.random() * 2 }))
      .sort((a, b) => a.score - b.score)[0].w;
    const wordIds = target.tokens.map((t) => t.id);
    const alts = altRuns(ids, known).filter((r) => findRun(wordIds, r) < 0);
    // pad with other adjacent pairs from the same word so it isn't only lookalikes
    const at = findRun(wordIds, ids);
    for (let i = 0; i + ids.length <= wordIds.length; i++) {
      if (i === at) continue;
      alts.push(wordIds.slice(i, i + ids.length));
    }
    const uniq = new Map();
    for (const r of alts) if (r.join('|') !== ids.join('|')) uniq.set(r.join('|'), r);
    const options = shuffle([ids, ...pick([...uniq.values()], 3)]);

    host.innerHTML = `
      <div style="text-align:center; margin-bottom:8px;">
        <div style="font-size:17px; font-weight:700;">Which pair is highlighted?</div>
      </div>
      <div style="text-align:center; margin-bottom:14px;"></div>`;
    host.lastElementChild.appendChild(renderWord(target, ids));
    const grid = el('div', 'opt-grid');
    options.forEach((r) => {
      const right = r.join('|') === ids.join('|');
      const btn = el('button', 'btn opt-btn');
      btn.innerHTML = `<span class="pair-big-sm" dir="rtl">${runText(r)}</span>`;
      btn.dataset.correct = String(right);
      btn.addEventListener('click', () => {
        grid.querySelectorAll('button').forEach((b) => {
          b.disabled = true;
          if (b.dataset.correct === 'true') { b.style.borderColor = 'var(--accent)'; b.style.background = 'var(--accent-soft)'; }
        });
        if (!right) { btn.style.borderColor = 'var(--danger)'; btn.style.background = 'var(--danger-soft)'; }
        const gloss = el('div', 'note-line');
        gloss.style.textAlign = 'center';
        gloss.style.marginTop = '12px';
        gloss.textContent = `${target.translit} — ${target.meaning}`;
        host.appendChild(gloss);
        speakArabic(target.ar);
        done(right);
      });
      grid.appendChild(btn);
    });
    host.appendChild(grid);
  }
}

function gloss2(w) {
  const g = el('span', 'gloss');
  g.textContent = `${w.translit} — ${w.meaning}`;
  return g;
}

function el(tag, className) {
  const e = document.createElement(tag);
  if (className) e.className = className;
  return e;
}
