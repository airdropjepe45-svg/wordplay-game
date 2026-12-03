# REDACTED — restore the blacked-out documents

![make.fun bounty](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)
![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/airdropjepe45-svg/wordplay-game/rank.svg)
![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/airdropjepe45-svg/wordplay-game/reward.svg)

An entry for the make.fun bounty [Build a Word Game People Want to Play](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01).

You are an archivist. Each document in the archive has three words blacked
out; restore them from context before your ink runs dry.

## Rules

- A shift is 3 documents, one per difficulty tier (Routine, Restricted,
  Sealed), each hiding exactly 3 words behind black bars that show the
  word's letter count.
- Click a bar (or press 1–3), type the word the context demands, and press
  Enter to restore it.
- A right word un-blacks and banks +25 first try, +10 after a miss.
- A wrong word costs 10 ink and uncovers one letter of that word.
- A document scores the ink left standing plus its bonuses. Run the ink
  dry and the document is sealed unfinished.
- The archive holds 40 hand-written documents (lighthouse logs, recipe
  cards, glacier surveys, seed-vault charters…), all embedded in the game;
  no dictionary, no network.

## Controls

Keyboard and mouse: click a bar or press 1–3 to select it, type, Enter to
restore. Serve `game/` with any static server (`node serve.ts`) and open
`index.html` in desktop Chrome — fully offline.

## The wordplay

There is no word list and no letter-position feedback: the document itself
is the clue. Every guess is a reading-comprehension bet, and the ink meter
makes each bet cost something — guess early on a hunch, or read again and
spend nothing.

`main.ts` (Node 22, standard library only) copies `game/` and
`screenshots/` to `/output` and writes `dossier.json` with the vendored
make.fun library.

## How it was built

The game is plain static files with no build step and no library: ES
modules under `game/src/`, one job each — `config.js` (every tuning number
and colour), `documents.js` (the 40-document archive), `game.js` (the
rules: dealing a shift, guesses, ink, scoring), `render.js` (the paper,
bars, ink meter and screens), `input.js` (clicks and keys), `random.js`
(seeded shuffle so a seed always deals the same shift), `shots.js` (the
`?shot=` scenes that play the real rules forward for screenshots), and
`main.js` (boot and screen flow). The screenshots are real headless-Chrome
renders of those scenes, unedited. Everything runs offline: serve `game/`
and open `index.html`.
