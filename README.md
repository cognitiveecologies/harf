# Ḥarf (حرف)

An Arabic script trainer that teaches letters **as joined pairs, in context**, the way
you actually meet them on a page. You meet a pair (alif then baa, say), pick it out from
lookalikes, then hunt for it inside real words: "which word contains alif then baa?"

Everything is real typed text, shaped by the browser's own Arabic font. There are no
images of letters, so what you practise on is exactly what you will read.

**Live:** https://cognitiveecologies.github.io/harf/

## What's in it

- **Letters.** Add letters in whatever order your textbook teaches them. The app builds
  around *your* curriculum order rather than a fixed one, and that order is saved.
- **Pairs.** Intro cards for each new pair with example words, then "which of these is
  the pair, joined correctly?" Distractors are the pair reversed, one letter swapped for
  a same-skeleton lookalike (ب ت ث ن), or the joins broken.
- **In Words.** Find the word that contains a pair, or name the pair that's highlighted.
- **Words.** Browse the word list, fully vowelled in beginner-textbook style.
- **Spaced repetition.** A Leitner-box scheduler decides what comes back and when.
- **Spoken letter names** through the device's own Arabic voice, where one is installed.

## How it works

Vanilla HTML, CSS and ES modules. **No dependencies, no build step, no server code.**
Progress is kept in your browser's localStorage, so nothing you do leaves your device.

- `js/shaping.js` is the foundation. `shape(letterIds)` turns a sequence of letters into
  their positional forms (initial, medial, final, isolated). It encodes the one rule that
  matters: a letter only connects to what follows it if it joins forward. Six letters
  (ا د ذ ر ز و), plus taa marbuta and alif maqsura, never do.
- `data/letters.js` holds the 28 letters, the specials and the lam-alif ligature. Each
  letter has a `family`: the stroke skeleton it shares with its lookalikes, which is
  what the distractors are built from.
- `data/words*.js` hold 1,454 words with transliteration, meaning and
  category. `data/vowels.js` has the fully vowelled spelling of each.
- `js/pairs.js` finds pairs inside words and highlights them by changing colour only,
  so the font still joins across the highlight.
- `js/app.js` is a small hash router that loads one view module per screen from
  `js/views/`.

## Run it locally

ES modules need to be served over HTTP, not opened as a file. From this folder:

```bash
python3 -m http.server 8420
```

Then open http://localhost:8420. To use it from a phone or tablet on the same Wi-Fi,
add `--bind 0.0.0.0` and open `http://<your-computer's-IP>:8420`.

## Tests

The tests are two standalone pages that run assertions in the browser and print
pass/fail. With the server running, open:

- http://localhost:8420/tests/shaping-test.html checks the shaping engine against known
  words and edge cases (non-connectors, the lam-alif ligature, every non-connector
  followed by every connector).
- http://localhost:8420/tests/pairs-test.html checks that letters derived from the
  Arabic agree with the hand-written word data, that every word is vowelled and strips
  back to its plain spelling, that highlighting never breaks a join, and reports pair
  coverage across the word list.

ES modules are cached per URL, so after editing a `data/*.js` file do a full reload
before re-testing.

## Deploying

It's a static site, so GitHub Pages serves it as is: **Settings → Pages → Deploy from
a branch → `main` / root**.

## License

MIT. See [LICENSE](LICENSE).
