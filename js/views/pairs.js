// js/views/pairs.js — meet a joined pair (or triple) in real words, then
// pick it out from lookalikes. Typed text only: the browser's own Arabic
// shaping draws the joins, so what you learn is what you'll read.
//   #/pairs          due pairs
//   #/pairs/<letter> just the pairs that include a letter you just added

import { getLetter } from '../../data/letters.js';
import { getClusters, getKnownLetters, markSeen } from '../progress.js';
import { speakArabic } from '../audio.js';
import { runSession } from '../session.js';
import {
  ALL_WORDS, wordsWithRun, unknownCount, renderWord, runText, runNames,
  altRuns, unjoinedText, runJoins, shuffle, pick,
} from '../pairs.js';

const SESSION_SIZE = 12;
const MAX_INTROS = 4;

export async function render(container, params) {
  const focus = params[0] ? decodeURIComponent(params[0]) : '';
  const known = getKnownLetters();
  const knownSet = new Set(known);
  const all = getClusters().filter((c) => !focus || c.data.ids.includes(focus));

  if (all.length === 0) {
    container.innerHTML = `<div class="empty-state"><span class="arabic">اب</span>${
      known.length < 2
        ? 'Add at least two letters in Letters, and their joined pairs will show up here.'
        : 'No pairs for that letter yet.'
    }</div>`;
    return () => {};
  }

  const unseen = all.filter((c) => !c.seen);
  const due = all.filter((c) => c.due <= Date.now());
  const intros = shuffle(unseen.filter((c) => c.data.ids.length === 2)).slice(0, MAX_INTROS);
  const introIds = new Set(intros.map((c) => c.itemId));
  const rest = shuffle(due.filter((c) => !introIds.has(c.itemId)));
  let quiz = shuffle([...intros, ...rest]).slice(0, SESSION_SIZE);
  if (quiz.length === 0) quiz = shuffle(all).slice(0, SESSION_SIZE);
  const usingDue = intros.length + rest.length > 0;

  if (intros.length > 0) {
    let i = 0;
    showIntro();
    function showIntro() {
      container.innerHTML = '';
      const item = intros[i];
      const ids = item.data.ids;
      const wrap = el('div', 'card');
      wrap.innerHTML = `
        <div class="section-title">New pair ${i + 1} of ${intros.length}</div>
        <div class="pair-big arabic" dir="rtl">${runText(ids)}</div>
        <div style="text-align:center; font-weight:700; margin-bottom:4px;">${runNames(ids)}</div>
        <div style="text-align:center; margin-bottom:14px;"><button class="btn btn-ghost" id="say">🔊 Hear the names</button></div>
      `;
      wrap.querySelector('#say').addEventListener('click', () => speakArabic(ids.map((id) => getLetter(id).arName || getLetter(id).ar).join(' ')));
      wrap.appendChild(examplesBlock(ids, knownSet));
      const next = el('button', 'btn btn-primary');
      next.style.marginTop = '12px';
      next.textContent = i + 1 < intros.length ? 'Next pair →' : 'Test me on these →';
      next.addEventListener('click', () => {
        markSeen(item.itemId);
        i++;
        if (i < intros.length) showIntro();
        else startQuiz();
      });
      wrap.appendChild(next);
      container.appendChild(wrap);
    }
  } else {
    startQuiz();
  }

  function startQuiz() {
    runSession(container, {
      queue: quiz,
      note: usingDue ? '' : 'Nothing due right now — practicing your known pairs anyway.',
      renderRound(item, host, done) {
        const ids = item.data.ids;
        const correctText = runText(ids);
        const alts = altRuns(ids, known).map((r) => ({ text: runText(r), correct: false }));
        if (runJoins(ids)) alts.push({ text: unjoinedText(ids), correct: false });
        const seen = new Set([correctText]);
        const distractors = shuffle(alts).filter((o) => !seen.has(o.text) && seen.add(o.text)).slice(0, 3);
        const options = shuffle([{ text: correctText, correct: true }, ...distractors]);

        host.innerHTML = `
          <div style="text-align:center; margin-bottom:18px;">
            <div style="font-size:18px; font-weight:700;">${runNames(ids)}</div>
            <div class="note-line" style="margin:4px 0 0;">Which one is this pair, joined the way it's written?</div>
          </div>`;
        const grid = el('div', 'opt-grid');
        options.forEach((opt) => {
          const btn = el('button', 'btn opt-btn');
          btn.innerHTML = `<span class="pair-big-sm" dir="rtl">${opt.text}</span>`;
          btn.dataset.correct = String(opt.correct);
          btn.addEventListener('click', () => {
            grid.querySelectorAll('button').forEach((b) => {
              b.disabled = true;
              if (b.dataset.correct === 'true') { b.style.borderColor = 'var(--accent)'; b.style.background = 'var(--accent-soft)'; }
            });
            if (!opt.correct) { btn.style.borderColor = 'var(--danger)'; btn.style.background = 'var(--danger-soft)'; }
            host.appendChild(examplesBlock(ids, knownSet, 2));
            done(opt.correct);
          });
          grid.appendChild(btn);
        });
        host.appendChild(grid);
      },
    });
  }

  return () => {};
}

/** A few real words containing the run, run highlighted, easiest (fewest unknown letters) first. */
function examplesBlock(ids, knownSet, max = 4) {
  const box = el('div');
  const words = wordsWithRun(ids);
  if (words.length === 0) {
    box.innerHTML = '<div class="note-line">No example words with this exact pair yet.</div>';
    return box;
  }
  const chosen = words
    .map((w) => ({ w, score: unknownCount(w, knownSet) + Math.random() * 1.5 }))
    .sort((a, b) => a.score - b.score)
    .slice(0, max)
    .map((x) => x.w);
  const title = el('div', 'note-line');
  title.style.marginTop = '14px';
  title.textContent = 'Seen in words:';
  box.appendChild(title);
  chosen.forEach((w) => {
    const row = el('div', 'example-row');
    const word = renderWord(w, ids);
    row.appendChild(word);
    const gloss = el('div', 'gloss');
    gloss.textContent = `${w.translit} — ${w.meaning}`;
    row.appendChild(gloss);
    box.appendChild(row);
  });
  return box;
}

function el(tag, className) {
  const e = document.createElement(tag);
  if (className) e.className = className;
  return e;
}
