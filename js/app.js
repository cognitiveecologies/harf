// js/app.js — hash router + app shell wiring

import { loadState, srsStats } from './progress.js';
import { isAudioSupported, hasArabicVoice, isAudioEnabled, setAudioEnabled, onVoiceAvailabilityChange } from './audio.js';

const ROUTES = {
  library: () => import('./views/library.js'),
  pairs: () => import('./views/pairs.js'),
  find: () => import('./views/find.js'),
  words: () => import('./views/words.js'),
};

// Old route names from earlier versions, kept so saved links still work.
const ALIASES = { studio: 'pairs', flashcards: 'pairs', connect: 'find' };

const main = document.getElementById('appMain');
const nav = document.getElementById('appNav');
const statStrip = document.getElementById('statStrip');
const audioToggleBtn = document.getElementById('audioToggleBtn');

let currentCleanup = null;

function parseHash() {
  const raw = (location.hash || '#/library').slice(2); // strip "#/"
  const [name, ...rest] = raw.split('/');
  const route = ALIASES[name] || name || 'library';
  return { route, params: rest };
}

async function renderRoute() {
  const { route, params } = parseHash();
  const loader = ROUTES[route] || ROUTES.library;
  // nav active state
  [...nav.querySelectorAll('button')].forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.route === route);
  });

  if (typeof currentCleanup === 'function') {
    try { currentCleanup(); } catch (e) { console.warn(e); }
    currentCleanup = null;
  }

  main.innerHTML = '<div class="empty-state">Loading…</div>';
  try {
    const mod = await loader();
    main.innerHTML = '';
    currentCleanup = await mod.render(main, params, navigateTo);
  } catch (e) {
    console.error(e);
    main.innerHTML = `<div class="empty-state">Something went wrong loading this screen.<br><code>${e.message}</code></div>`;
  }

  renderStats();
}

export function navigateTo(route, ...params) {
  location.hash = `#/${[route, ...params].join('/')}`;
}

function renderStats() {
  const s = loadState();
  const stats = srsStats();
  statStrip.innerHTML = `
    <span class="stat-pill">${s.knownLetters.length}/28 letters</span>
    <span class="stat-pill">${stats.due} due</span>
  `;
}

function renderAudioToggle() {
  if (!isAudioSupported()) {
    audioToggleBtn.style.display = 'none';
    return;
  }
  const on = isAudioEnabled();
  audioToggleBtn.textContent = on ? '🔊' : '🔇';
  audioToggleBtn.title = on
    ? 'Spoken letter names are on — click to mute'
    : 'Spoken letter names are muted — click to unmute';
  if (on && !hasArabicVoice()) {
    audioToggleBtn.title += '. No Arabic voice found on this device yet — check System Settings › Accessibility › Spoken Content (or Settings › Accessibility › Spoken Content on iPad).';
  }
}

audioToggleBtn.addEventListener('click', () => {
  setAudioEnabled(!isAudioEnabled());
  renderAudioToggle();
});
onVoiceAvailabilityChange(renderAudioToggle);
renderAudioToggle();


nav.addEventListener('click', (e) => {
  const btn = e.target.closest('button[data-route]');
  if (!btn) return;
  navigateTo(btn.dataset.route);
});

window.addEventListener('hashchange', renderRoute);
window.addEventListener('DOMContentLoaded', () => {
  loadState();
  renderRoute();
});

// In case DOMContentLoaded already fired (module loaded late)
if (document.readyState !== 'loading') {
  loadState();
  renderRoute();
}

