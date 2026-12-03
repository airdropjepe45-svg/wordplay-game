// The screenshot scenes behind ?shot=start|play|end|shift. Each one plays
// the real rules forward from a fresh shift — real guesses through game.js,
// right and wrong — so the frame is what a short game really looks like and
// the same seed always deals the same documents.

import { guess, nextDocument, startShift } from './game.js';

/** A plausible wrong word for a redaction: the first decoy that is not the answer. */
const DECOYS = ['table', 'river', 'house', 'stone', 'paper', 'light'];

function wrongGuess(state) {
  const answer = state.doc.words[state.selected].answer;
  return DECOYS.find((word) => word !== answer) ?? 'zzzz';
}

/** Restore the selected word by typing its answer, as a perfect archivist would. */
function solveSelected(state) {
  guess(state, state.doc.words[state.selected].answer);
}

/**
 * Set `state` to the named scene (start, play, end, shift; any other name is
 * start). The caller renders it and marks the frame ready for a screenshot.
 */
export function stageShot(name, state) {
  if (name === 'play') {
    startShift(state);
    solveSelected(state); // first word restored, first try
    state.selected = 1;
    guess(state, wrongGuess(state)); // one miss: ink spent, one letter showing
    return;
  }
  if (name === 'end') {
    startShift(state);
    solveSelected(state);
    guess(state, wrongGuess(state)); // a miss on the second word, then restore it
    solveSelected(state);
    solveSelected(state);
    return;
  }
  if (name === 'shift') {
    startShift(state);
    for (let doc = 0; doc < 3; doc += 1) {
      solveSelected(state);
      solveSelected(state);
      solveSelected(state);
      nextDocument(state);
    }
    return;
  }
  // start: a fresh state already sits on the title screen.
}
