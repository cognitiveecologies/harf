// js/views/words.js — the curated word list, filtered live to words
// whose every letter (and required mark) you've unlocked, plus a
// motivating "almost there" teaser for words one letter away.

import { ALL_WORDS as WORDS } from '../pairs.js';
import { speakArabic, hasArabicVoice } from '../audio.js';
import { getKnownLetters, getKnownMarks, unlockedWords } from '../progress.js';

export async function render(container) {
  draw();

  function draw() {
    const known = getKnownLetters();
    const knownSet = new Set(known);
    const knownMarks = new Set(getKnownMarks());
    const unlocked = unlockedWords(WORDS);
    const almostThere = findAlmostThere(knownSet, knownMarks);

    container.innerHTML = '';

    const summary = el('div', 'section-title');
    summary.textContent = `${unlocked.length} / ${WORDS.length} words unlocked`;
    container.appendChild(summary);

    if (unlocked.length === 0) {
      container.appendChild(emptyState('كتاب', 'Add a few letters in Letters and real words will start unlocking here.'));
    } else {
      const byCategory = groupBy(unlocked, (w) => w.category);
      for (const [category, words] of byCategory) {
        const section = el('div');
        const heading = el('div', 'section-title');
        heading.textContent = category;
        heading.style.marginTop = '20px';
        section.appendChild(heading);
        const grid = el('div');
        grid.style.display = 'grid';
        grid.style.gridTemplateColumns = 'repeat(auto-fill, minmax(220px, 1fr))';
        grid.style.gap = '8px';
        words.forEach((w) => grid.appendChild(wordCard(w)));
        section.appendChild(grid);
        container.appendChild(section);
      }
    }

    if (almostThere.length > 0) {
      const heading = el('div', 'section-title');
      heading.textContent = 'Almost there — one letter away';
      heading.style.marginTop = '24px';
      container.appendChild(heading);
      const grid = el('div');
      grid.style.display = 'grid';
      grid.style.gridTemplateColumns = 'repeat(auto-fill, minmax(220px, 1fr))';
      grid.style.gap = '8px';
      almostThere.forEach((item) => grid.appendChild(almostCard(item)));
      container.appendChild(grid);
    }
  }

  function wordCard(w) {
    const card = el('div', 'card');
    card.style.padding = '10px 14px';
    const row = el('div', 'spread');
    const ar = el('div', 'ar arabic');
    ar.style.fontSize = '26px';
    ar.textContent = w.ar;
    row.appendChild(ar);
    if (hasArabicVoice()) {
      const btn = el('button', 'btn btn-ghost');
      btn.style.padding = '4px 8px';
      btn.textContent = '🔊';
      btn.title = 'Hear it';
      btn.addEventListener('click', () => speakArabic(w.ar));
      row.appendChild(btn);
    }
    card.appendChild(row);
    const meaning = el('div');
    meaning.style.fontSize = '13px';
    meaning.style.color = 'var(--ink-soft)';
    meaning.textContent = `${w.translit} — ${w.meaning}`;
    card.appendChild(meaning);
    return card;
  }

  function almostCard(item) {
    const card = el('div', 'card');
    card.style.padding = '10px 14px';
    card.style.opacity = '0.85';
    const ar = el('div', 'ar arabic');
    ar.style.fontSize = '24px';
    ar.textContent = item.word.ar;
    card.appendChild(ar);
    const meaning = el('div');
    meaning.style.fontSize = '13px';
    meaning.style.color = 'var(--ink-soft)';
    meaning.textContent = `${item.word.translit} — ${item.word.meaning}`;
    card.appendChild(meaning);
    const missing = el('div');
    missing.style.fontSize = '12px';
    missing.style.color = 'var(--gold)';
    missing.style.marginTop = '4px';
    missing.textContent = `Needs: ${item.missingNames.join(', ')}`;
    card.appendChild(missing);
    return card;
  }

  return () => {};
}

function findAlmostThere(knownSet, knownMarks) {
  const out = [];
  for (const w of WORDS) {
    const missingLetters = w.letters.filter((id) => !knownSet.has(id));
    const missingMarks = (w.marks || []).filter((id) => !knownMarks.has(id));
    const missingCount = missingLetters.length + missingMarks.length;
    if (missingCount === 0 || missingCount > 1) continue;
    out.push({ word: w, missingNames: [...new Set([...missingLetters, ...missingMarks])] });
  }
  return out.slice(0, 8);
}

function groupBy(items, keyFn) {
  const map = new Map();
  for (const item of items) {
    const key = keyFn(item);
    if (!map.has(key)) map.set(key, []);
    map.get(key).push(item);
  }
  return map;
}

function emptyState(glyph, text) {
  const div = el('div', 'empty-state');
  div.innerHTML = `<span class="arabic">${glyph}</span>${text}`;
  return div;
}

function el(tag, className) {
  const e = document.createElement(tag);
  if (className) e.className = className;
  return e;
}
