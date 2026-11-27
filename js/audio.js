// js/audio.js
// Speaks Arabic letter names aloud via the browser's built-in Web
// Speech API (SpeechSynthesis), using whichever Arabic voice is
// already installed on the current device. No bundled audio files,
// no network request at playback time — this stays fully offline,
// it just depends on the OS/browser shipping an Arabic voice (every
// recent macOS/iOS/iPadOS does; quality varies by device).

import { getAudioEnabled, setAudioEnabled as persistAudioEnabled } from './progress.js';

let cachedVoice = null;
let voicesScanned = false;
const availabilityListeners = new Set();

function scanVoices() {
  if (!('speechSynthesis' in window)) return;
  const voices = window.speechSynthesis.getVoices();
  if (voices.length === 0) return; // not loaded yet — 'voiceschanged' will fire later
  const arabicVoices = voices.filter((v) => v.lang && v.lang.toLowerCase().startsWith('ar'));
  const preferred = arabicVoices.find((v) => /enhanced|premium|siri/i.test(v.name));
  const found = preferred || arabicVoices[0] || null;
  const changed = found !== cachedVoice;
  cachedVoice = found;
  voicesScanned = true;
  if (changed) availabilityListeners.forEach((cb) => cb());
}

if ('speechSynthesis' in window) {
  scanVoices();
  window.speechSynthesis.addEventListener('voiceschanged', scanVoices);
}

/** Subscribe to changes in Arabic-voice availability (voices often load async on first page load). Returns an unsubscribe function. */
export function onVoiceAvailabilityChange(cb) {
  availabilityListeners.add(cb);
  return () => availabilityListeners.delete(cb);
}

export function isAudioSupported() {
  return 'speechSynthesis' in window;
}

export function hasArabicVoice() {
  if (!voicesScanned) scanVoices();
  return !!cachedVoice;
}

export function isAudioEnabled() {
  return getAudioEnabled();
}

export function setAudioEnabled(v) {
  persistAudioEnabled(v);
}

/** Speak a snippet of Arabic text aloud, if audio is on and supported. */
export function speakArabic(text) {
  if (!text || !isAudioSupported() || !isAudioEnabled()) return;
  if (!voicesScanned) scanVoices();
  window.speechSynthesis.cancel(); // don't queue — the latest interaction wins
  const utter = new SpeechSynthesisUtterance(text);
  if (cachedVoice) {
    utter.voice = cachedVoice;
    utter.lang = cachedVoice.lang;
  } else {
    utter.lang = 'ar-SA';
  }
  utter.rate = 0.85;
  window.speechSynthesis.speak(utter);
}

/** Speak a letter's name, given a letter object from data/letters.js (or LAM_ALIF). */
export function speakLetterName(letter) {
  if (!letter) return;
  speakArabic(letter.arName || letter.ar);
}
