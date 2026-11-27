// js/views/library.js — pick your next letter, see your curriculum order

import { ALL_LETTERS, getLetter } from '../../data/letters.js';
import { MARKS } from '../../data/marks.js';
import {
  getKnownLetters, getKnownMarks, addLetter, addMark, loadState,
} from '../progress.js';
import { speakLetterName } from '../audio.js';

export async function render(container, params, navigateTo) {
  draw();

  function draw() {
    const known = getKnownLetters();
    const knownMarks = getKnownMarks();
    const knownSet = new Set(known);
    const locked = ALL_LETTERS.filter((l) => !knownSet.has(l.id));

    container.innerHTML = '';

    // ---- your curriculum, in the order you added it ----
    const curriculumSection = section('Your Curriculum (in the order you added it)');
    if (known.length === 0) {
      curriculumSection.append(emptyState(
        'ا',
        'Nothing added yet. Pick whatever letter your book is on below — the app builds around your order, not a fixed one.'
      ));
    } else {
      const grid = el('div', 'letter-grid');
      known.forEach((id, i) => {
        const letter = getLetter(id);
        grid.appendChild(letterTile(letter, { known: true, index: i + 1, onClick: () => { speakLetterName(letter); navigateTo('pairs', id); } }));
      });
      curriculumSection.appendChild(grid);
    }
    container.appendChild(curriculumSection);

    // ---- forms unlocked for the most recently added letter ----
    if (known.length > 0) {
      const lastId = known[known.length - 1];
      const last = getLetter(lastId);
      const recent = section(`Newest: ${last.name} (${last.translit})`);
      const combos = known.length > 1
        ? note(`+ ${(known.length - 1) * 2} new pairs unlocked with your other known letters — tap a letter above to meet its pairs.`)
        : note('Add one more letter to start building joined pairs.');
      recent.appendChild(combos);
      container.appendChild(recent);
    }

    // ---- add a letter ----
    const addSection = section('Add a Letter');
    addSection.appendChild(note('Tap whichever letter your book introduces next — there is no required order.'));
    if (locked.length === 0) {
      addSection.appendChild(emptyState('✓', 'All 28 letters unlocked. Onward to the marks below.'));
    } else {
      const grid = el('div', 'letter-grid');
      locked.forEach((letter) => {
        grid.appendChild(letterTile(letter, {
          known: false,
          onClick: () => { speakLetterName(letter); addLetter(letter.id); draw(); navigateTo(loadState().knownLetters.length > 1 ? 'pairs' : 'library', letter.id); },
        }));
      });
      addSection.appendChild(grid);
    }
    container.appendChild(addSection);

    // ---- marks / diacritics ----
    const marksSection = section('Vowels & Marks');
    marksSection.appendChild(note('Add these as your book covers them — short vowels, sukūn, shadda, tanwīn, hamza and its seats.'));
    const marksGrid = el('div', 'letter-grid');
    MARKS.forEach((mark) => {
      const isKnown = knownMarks.includes(mark.id);
      const tile = el('button', `letter-tile ${isKnown ? 'known' : 'locked'}`);
      tile.innerHTML = `<div class="ar">${mark.ar || ' '}</div><div class="name">${mark.name}</div>`;
      tile.title = mark.sound;
      if (!isKnown) {
        tile.addEventListener('click', () => { addMark(mark.id); draw(); });
      }
      marksGrid.appendChild(tile);
    });
    marksSection.appendChild(marksGrid);
    container.appendChild(marksSection);
  }

  return () => {}; // no cleanup needed
}

function letterTile(letter, { known, index, onClick }) {
  const tile = el('button', `letter-tile ${known ? 'known' : ''}`);
  tile.innerHTML = `
    ${index ? `<div class="badge">${index}</div>` : ''}
    <div class="ar">${letter.ar}</div>
    <div class="name">${letter.name}</div>
  `;
  tile.title = `${letter.name} — ${letter.translit}\n${letter.sound}`;
  tile.addEventListener('click', onClick);
  return tile;
}

function section(title) {
  const wrap = el('div');
  const heading = el('div', 'section-title');
  heading.textContent = title;
  wrap.appendChild(heading);
  return wrap;
}

function emptyState(glyph, text) {
  const div = el('div', 'empty-state');
  div.innerHTML = `<span class="arabic">${glyph}</span>${text}`;
  return div;
}

function note(text) {
  const p = el('div');
  p.style.fontSize = '13px';
  p.style.color = 'var(--ink-soft)';
  p.style.margin = '6px 0 10px';
  p.textContent = text;
  return p;
}

function el(tag, className) {
  const e = document.createElement(tag);
  if (className) e.className = className;
  return e;
}
