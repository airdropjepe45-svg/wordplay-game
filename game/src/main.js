// Boot and screen flow: the title screen with the rules, the document under
// restoration, the stamped round end, and the shift's closing rank. Every
// state change re-renders from game.js state; the best shift score is kept
// in this browser only.
//
// ?seed=N fixes which documents are dealt. ?shot=start|play|end|shift (with
// &seed=N) stages that scene through the real rules instead of waiting for
// input, paints it twice and sets window.__shotReady for a screenshot.

import { BEST_KEY } from './config.js';
import { createGame, guess, nextDocument, startShift } from './game.js';
import { createInput } from './input.js';
import { createRandom } from './random.js';
import { fillRules, render } from './render.js';
import { stageShot } from './shots.js';

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seedParam = Number.parseInt(params.get('seed') ?? '', 10);
const seed = Number.isInteger(seedParam) ? seedParam : Math.floor(Math.random() * 4294967296);

const state = createGame(createRandom(seed));
const status = document.getElementById('status');

function readBest() {
  try {
    return Number.parseInt(window.localStorage.getItem(BEST_KEY) ?? '0', 10) || 0;
  } catch {
    return 0;
  }
}

function saveBest(value) {
  try {
    window.localStorage.setItem(BEST_KEY, String(value));
  } catch {
    // Storage can be off (private windows): the best score then lasts this visit only.
  }
}

let best = readBest();

function announce(message) {
  status.textContent = message;
}

function paint() {
  render(state, best);
}

function runShot(name) {
  stageShot(name, state);
  if (name === 'play') {
    // Leave a half-typed guess in the box, as a player mid-thought would.
    document.getElementById('guess-input').value = 'do';
  }
  let painted = 0;
  function frame() {
    paint();
    painted += 1;
    if (painted < 2) requestAnimationFrame(frame);
    else window.__shotReady = true;
  }
  requestAnimationFrame(frame);
}

function runGame() {
  createInput(state, {
    onSelect(index) {
      if (state.phase !== 'play') return;
      const word = state.doc.words[index];
      if (word && !word.solved) {
        state.selected = index;
        paint();
      }
    },
    onGuess(text) {
      const event = guess(state, text);
      if (event) announce(state.feedback);
      paint();
    },
    onStart() {
      startShift(state);
      announce('Shift started. Document 1 of 3.');
      paint();
    },
    onNext() {
      nextDocument(state);
      if (state.phase === 'shift-end' && state.totalScore > best) {
        best = state.totalScore;
        saveBest(best);
      }
      announce(state.phase === 'shift-end' ? `Shift complete. Score ${state.totalScore}.` : `Document ${state.docIndex + 1} of 3.`);
      paint();
    },
    onAgain() {
      startShift(state);
      announce('New shift. Document 1 of 3.');
      paint();
    },
  });
  announce('REDACTED. Read the rules, then start your shift.');
  paint();
}

fillRules();
if (shot) runShot(shot);
else runGame();
