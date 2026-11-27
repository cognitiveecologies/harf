// data/marks.js
// Diacritics and special marks: short vowels, sukun, shadda, tanwin,
// hamza + its seats, madda, and dagger alif. These unlock the same
// way letters do, independent of the letter curriculum, since your
// book will introduce them on its own schedule.
//
// Marks render as an overlay glyph positioned relative to a host
// letter rather than as a standalone stroke sequence in the library
// grid, except hamza-on-its-own-seat forms which behave like mini
// letters with their own isolated stroke.

export const MARKS = [
  { id: 'fatha',  ar: 'َ',  name: 'Fatḥa',  translit: 'a', sound: 'a short "a", like the u in "cup"', kind: 'shortVowel', pos: 'above' },
  { id: 'kasra',  ar: 'ِ',  name: 'Kasra',  translit: 'i', sound: 'a short "i", like the i in "sit"', kind: 'shortVowel', pos: 'below' },
  { id: 'damma',  ar: 'ُ',  name: 'Ḍamma',  translit: 'u', sound: 'a short "u", like the oo in "book"', kind: 'shortVowel', pos: 'above' },
  { id: 'sukun',  ar: 'ْ',  name: 'Sukūn',  translit: '(none)', sound: 'marks "no vowel" — the consonant is closed off, not followed by any vowel sound', kind: 'mark', pos: 'above' },
  { id: 'shadda', ar: 'ّ',  name: 'Shadda', translit: '(doubled)', sound: 'doubles the consonant — hold it twice as long', kind: 'mark', pos: 'above' },
  { id: 'tanwinFath', ar: 'ً', name: 'Tanwīn Fatḥ', translit: 'an', sound: 'adds an "an" sound, usually at the end of an indefinite noun', kind: 'tanwin', pos: 'above' },
  { id: 'tanwinKasr', ar: 'ٍ', name: 'Tanwīn Kasr', translit: 'in', sound: 'adds an "in" sound, indefinite genitive', kind: 'tanwin', pos: 'below' },
  { id: 'tanwinDamm', ar: 'ٌ', name: 'Tanwīn Ḍamm', translit: 'un', sound: 'adds an "un" sound, indefinite nominative', kind: 'tanwin', pos: 'above' },
  { id: 'madda', ar: 'آ', name: 'Madda', translit: 'ā', sound: 'a long "aa" — an alif that would otherwise be written twice, compressed into one with a wave on top', kind: 'combining', pos: 'above' },
  { id: 'daggerAlif', ar: 'ٰ', name: 'Dagger Alif', translit: 'ā', sound: 'a tiny vertical stroke standing in for a long "aa" that isn’t written out — seen in words like haadhaa (هذا)', kind: 'combining', pos: 'above' },
  { id: 'hamza', ar: 'ء', name: 'Hamza', translit: 'ʾ', sound: 'a glottal stop — the catch in your throat in "uh-oh"', kind: 'glottal', pos: 'standalone' },
  { id: 'hamzaAlif', ar: 'أ', name: 'Hamza on Alif', translit: 'ʾa', sound: 'a glottal stop seated on an alif', kind: 'glottal', pos: 'seat' },
  { id: 'hamzaWaw', ar: 'ؤ', name: 'Hamza on Waaw', translit: 'ʾu', sound: 'a glottal stop seated on a waaw', kind: 'glottal', pos: 'seat' },
  { id: 'hamzaYaa', ar: 'ئ', name: 'Hamza on Yaa', translit: 'ʾi', sound: 'a glottal stop seated on a dotless yaa', kind: 'glottal', pos: 'seat' },
  { id: 'hamzaBelowAlif', ar: 'إ', name: 'Hamza below Alif', translit: 'ʾi', sound: 'a glottal stop under an alif, at the start of a word', kind: 'glottal', pos: 'seat' },
];

export function getMark(id) {
  return MARKS.find((m) => m.id === id) || null;
}
