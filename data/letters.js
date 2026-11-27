// data/letters.js
// The 28 base Arabic letters, plus the mandatory lam-alif ligature.
// This is the single source of truth for join behaviour, names, and
// which "skeleton family" a letter belongs to (letters in a family look
// alike apart from their dots — used to pick lookalike distractors).
//
// joinsNext: can this letter extend a connecting stroke to the letter
// that follows it (reading right-to-left, i.e. the next letter is
// visually to its LEFT)? The six classic non-connectors (and taa
// marbuta / alif maksura) are false here. Every letter can always be
// *joined into* from the previous letter, so there is no separate
// "joinsPrev" flag — see shaping.js for why.

export const LETTERS = [
  { id: 'alif',   ar: 'ا', arName: 'أَلِف',  name: 'Alif',   translit: 'ā / ʾ',  sound: 'a long "ah", or a glottal stop when it carries hamza', joinsNext: false, dots: 0, family: 'alif' },
  { id: 'baa',    ar: 'ب', arName: 'باء',    name: 'Baa',    translit: 'b',       sound: 'b as in "book"',            joinsNext: true,  dots: 1, dotPos: 'below', family: 'tooth' },
  { id: 'taa',    ar: 'ت', arName: 'تاء',    name: 'Taa',    translit: 't',       sound: 't as in "top"',              joinsNext: true,  dots: 2, dotPos: 'above', family: 'tooth' },
  { id: 'thaa',   ar: 'ث', arName: 'ثاء',    name: 'Thaa',   translit: 'th',      sound: 'th as in "think"',           joinsNext: true,  dots: 3, dotPos: 'above', family: 'tooth' },
  { id: 'jiim',   ar: 'ج', arName: 'جيم',    name: 'Jiim',   translit: 'j',       sound: 'j as in "jam" (or "g" regionally)', joinsNext: true, dots: 1, dotPos: 'inside', family: 'haaGroup' },
  { id: 'haa8',   ar: 'ح', arName: 'حاء',    name: 'Ḥaa',    translit: 'ḥ',       sound: 'a breathy h, from deep in the throat', joinsNext: true, dots: 0, family: 'haaGroup' },
  { id: 'khaa',   ar: 'خ', arName: 'خاء',    name: 'Khaa',   translit: 'kh',      sound: 'kh as in Scottish "loch"',   joinsNext: true,  dots: 1, dotPos: 'above', family: 'haaGroup' },
  { id: 'daal',   ar: 'د', arName: 'دال',    name: 'Daal',   translit: 'd',       sound: 'd as in "door"',             joinsNext: false, dots: 0, family: 'daal' },
  { id: 'dhaal',  ar: 'ذ', arName: 'ذال',    name: 'Dhaal',  translit: 'dh',      sound: 'th as in "this"',            joinsNext: false, dots: 1, dotPos: 'above', family: 'daal' },
  { id: 'raa',    ar: 'ر', arName: 'راء',    name: 'Raa',    translit: 'r',       sound: 'a rolled r',                 joinsNext: false, dots: 0, family: 'raa' },
  { id: 'zaay',   ar: 'ز', arName: 'زاي',    name: 'Zaay',   translit: 'z',       sound: 'z as in "zoo"',              joinsNext: false, dots: 1, dotPos: 'above', family: 'raa' },
  { id: 'siin',   ar: 'س', arName: 'سين',    name: 'Siin',   translit: 's',       sound: 's as in "sun"',              joinsNext: true,  dots: 0, family: 'siin' },
  { id: 'shiin',  ar: 'ش', arName: 'شين',    name: 'Shiin',  translit: 'sh',      sound: 'sh as in "shoe"',            joinsNext: true,  dots: 3, dotPos: 'above', family: 'siin' },
  { id: 'saad',   ar: 'ص', arName: 'صاد',    name: 'Ṣaad',   translit: 'ṣ',       sound: 'an emphatic, heavy s',        joinsNext: true,  dots: 0, family: 'saad' },
  { id: 'daad',   ar: 'ض', arName: 'ضاد',    name: 'Ḍaad',   translit: 'ḍ',       sound: 'an emphatic, heavy d',        joinsNext: true,  dots: 1, dotPos: 'above', family: 'saad' },
  { id: 'taa8',   ar: 'ط', arName: 'طاء',    name: 'Ṭaa',    translit: 'ṭ',       sound: 'an emphatic, heavy t',        joinsNext: true,  dots: 0, family: 'taaGroup' },
  { id: 'dhaa8',  ar: 'ظ', arName: 'ظاء',    name: 'Ẓaa',    translit: 'ẓ',       sound: 'an emphatic "th" as in "this"', joinsNext: true, dots: 1, dotPos: 'above', family: 'taaGroup' },
  { id: 'ayn',    ar: 'ع', arName: 'عين',    name: 'ʿAyn',   translit: 'ʿ',       sound: 'a tight throat squeeze, no English equivalent', joinsNext: true, dots: 0, family: 'ayn' },
  { id: 'ghayn',  ar: 'غ', arName: 'غين',    name: 'Ghayn',  translit: 'gh',      sound: 'like a French/Parisian r, gargled', joinsNext: true, dots: 1, dotPos: 'above', family: 'ayn' },
  { id: 'faa',    ar: 'ف', arName: 'فاء',    name: 'Faa',    translit: 'f',       sound: 'f as in "far"',              joinsNext: true,  dots: 1, dotPos: 'above', family: 'faaGroup' },
  { id: 'qaaf',   ar: 'ق', arName: 'قاف',    name: 'Qaaf',   translit: 'q',       sound: 'a deep k, from the back of the throat', joinsNext: true, dots: 2, dotPos: 'above', family: 'faaGroup' },
  { id: 'kaaf',   ar: 'ك', arName: 'كاف',    name: 'Kaaf',   translit: 'k',       sound: 'k as in "kite"',             joinsNext: true,  dots: 0, family: 'kaaf' },
  { id: 'laam',   ar: 'ل', arName: 'لام',    name: 'Laam',   translit: 'l',       sound: 'l as in "look"',             joinsNext: true,  dots: 0, family: 'laam' },
  { id: 'miim',   ar: 'م', arName: 'ميم',    name: 'Miim',   translit: 'm',       sound: 'm as in "moon"',             joinsNext: true,  dots: 0, family: 'miim' },
  { id: 'nuun',   ar: 'ن', arName: 'نون',    name: 'Nuun',   translit: 'n',       sound: 'n as in "noon"',             joinsNext: true,  dots: 1, dotPos: 'above', family: 'tooth' },
  { id: 'haa7',   ar: 'ه', arName: 'هاء',    name: 'Haa',    translit: 'h',       sound: 'h as in "hat"',              joinsNext: true,  dots: 0, family: 'haaLoop' },
  { id: 'waaw',   ar: 'و', arName: 'واو',    name: 'Waaw',   translit: 'w / ū',   sound: 'w as in "wow", or a long "oo"', joinsNext: false, dots: 0, family: 'waaw' },
  { id: 'yaa',    ar: 'ي', arName: 'ياء',    name: 'Yaa',    translit: 'y / ī',   sound: 'y as in "yes", or a long "ee"', joinsNext: true, dots: 2, dotPos: 'below', family: 'tooth' },
];

// Extra letter-like glyphs that aren't part of the base 28 but behave
// like non-connecting letters and need their own forms + strokes.
export const SPECIALS = [
  { id: 'taaMarbuta', ar: 'ة', arName: 'تاء مربوطة', name: 'Taa Marbuta', translit: 'a / at', sound: 'a silent "ah" at the end of a feminine word — becomes "t" before a vowel', joinsNext: false, dots: 2, dotPos: 'above', family: 'taaMarbuta', onlyFinalIsolated: true },
  { id: 'alifMaqsura', ar: 'ى', arName: 'ألف مقصورة', name: 'Alif Maqsura', translit: 'ā', sound: 'a long "ah" that only ever appears at the end of a word', joinsNext: false, dots: 0, family: 'alifMaqsura', onlyFinalIsolated: true },
];

// The mandatory lam-alif ligature: whenever laam is immediately
// followed by alif in reading order, they must be drawn as one glyph.
export const LAM_ALIF = { id: 'lamAlif', ar: 'لا', arName: 'لام ألف', name: 'Lam-Alif', translit: 'lā', sound: 'laam and alif fused into a single stroke — always written this way, never as two separate letters', joinsNext: false, dots: 0, family: 'lamAlif' };

export const ALL_LETTERS = [...LETTERS, ...SPECIALS];

export function getLetter(id) {
  if (id === LAM_ALIF.id) return LAM_ALIF;
  return ALL_LETTERS.find((l) => l.id === id) || null;
}

// The six "flying" non-connectors everyone trips over, by their
// commonly taught nickname — used to weight the connection-builder
// game toward the letters that actually cause mistakes.
export const NON_CONNECTORS = ['alif', 'daal', 'dhaal', 'raa', 'zaay', 'waaw', 'taaMarbuta', 'alifMaqsura'];
