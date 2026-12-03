// Hands and keys: clicking a black bar selects it, 1–3 select by number,
// Enter (or the Restore button) submits the typed guess, and the screen
// buttons start, advance, and restart the shift. Input only reports what
// happened; game.js decides what it means.

import { PHASE_PLAY } from './game.js';

/**
 * Wire every control to the handlers main.js supplies:
 * onSelect(index), onGuess(text), onStart(), onNext(), onAgain().
 */
export function createInput(state, handlers) {
  const input = document.getElementById('guess-input');

  document.getElementById('doc-text').addEventListener('click', (event) => {
    const bar = event.target.closest('.bar');
    if (!bar) return;
    handlers.onSelect(Number(bar.dataset.index));
    input.focus();
  });

  document.getElementById('guess-form').addEventListener('submit', (event) => {
    event.preventDefault();
    handlers.onGuess(input.value);
    input.value = '';
    input.focus();
  });

  document.getElementById('start-button').addEventListener('click', () => {
    handlers.onStart();
    input.focus();
  });
  document.getElementById('next-button').addEventListener('click', () => {
    handlers.onNext();
    input.focus();
  });
  document.getElementById('again-button').addEventListener('click', () => {
    handlers.onAgain();
    input.focus();
  });

  document.addEventListener('keydown', (event) => {
    if (state.phase !== PHASE_PLAY) return;
    if (event.key >= '1' && event.key <= '3' && document.activeElement !== input) {
      handlers.onSelect(Number(event.key) - 1);
      input.focus();
    }
  });
}
