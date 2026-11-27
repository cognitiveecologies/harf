// js/session.js — the shared shell for the drill views: a round counter,
// a running score, "Next →" between rounds, and a summary at the end.
// A round is `renderRound(item, host, done)`; call `done(correct)` once
// the learner answers (that scores it in the SRS and shows Next).

import { reviewItem } from './progress.js';

export function runSession(container, { queue, renderRound, note = '', doneGlyph = '✓' }) {
  let index = 0;
  let correctCount = 0;
  let total = 0;

  container.innerHTML = `
    <div class="spread">
      <div class="section-title" id="progressLabel"></div>
      <span class="stat-pill" id="scoreLabel"></span>
    </div>
    ${note ? `<div class="note-line">${note}</div>` : ''}
    <div class="card" id="cardHost" style="min-height:280px;"></div>
  `;
  const cardHost = container.querySelector('#cardHost');
  const progressLabel = container.querySelector('#progressLabel');
  const scoreLabel = container.querySelector('#scoreLabel');

  showRound();

  function header() {
    progressLabel.textContent = `Round ${index + 1} of ${queue.length}`;
    scoreLabel.textContent = `${correctCount}/${total} correct`;
  }

  function showRound() {
    header();
    cardHost.innerHTML = '';
    const item = queue[index];
    let answered = false;
    renderRound(item, cardHost, (correct) => {
      if (answered) return;
      answered = true;
      reviewItem(item.itemId, correct);
      total++;
      if (correct) correctCount++;
      header();
      const next = document.createElement('button');
      next.className = 'btn btn-primary';
      next.style.marginTop = '16px';
      next.textContent = index + 1 < queue.length ? 'Next →' : 'Finish session';
      next.addEventListener('click', () => {
        index++;
        if (index >= queue.length) showSummary();
        else showRound();
      });
      cardHost.appendChild(next);
      next.focus();
    });
  }

  function showSummary() {
    cardHost.innerHTML = '';
    const wrap = document.createElement('div');
    wrap.className = 'empty-state';
    wrap.innerHTML = `
      <span class="arabic">${doneGlyph}</span>
      Session done — ${correctCount}/${total} correct.
      <div style="margin-top:14px;"><button class="btn btn-primary" id="restartBtn">Practice more</button></div>
    `;
    cardHost.appendChild(wrap);
    wrap.querySelector('#restartBtn').addEventListener('click', () => location.reload());
  }

  return () => {};
}
