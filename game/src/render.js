// Painting REDACTED: the paper document with its black bars, the ink meter,
// the letter slots for the redaction under the cursor, and the four screens
// (title with the rules, play, round end with its stamp, shift end). Pure
// DOM — the game logic in game.js never touches an element.

import { DOCUMENTS_PER_SHIFT, FIRST_TRY_BONUS, INK_START, RESTORE_BONUS, WRONG_COST } from './config.js';
import { PHASE_PLAY, PHASE_ROUND_END, PHASE_SHIFT_END, PHASE_TITLE, rankFor } from './game.js';

const TIER_NAMES = { 1: 'Routine file', 2: 'Restricted file', 3: 'Sealed file' };

function el(id) {
  return document.getElementById(id);
}

/** One black bar: a cell per letter, uncovered letters showing through. */
function barElement(state, word, index) {
  const bar = document.createElement('button');
  bar.type = 'button';
  bar.className = 'bar';
  bar.dataset.index = String(index);
  bar.setAttribute('aria-label', `Redaction ${index + 1}, ${word.answer.length} letters${word.solved ? ', restored' : ''}`);
  if (index === state.selected && !word.solved) bar.classList.add('selected');
  if (word.solved) bar.classList.add('solved');
  for (let i = 0; i < word.answer.length; i += 1) {
    const cell = document.createElement('span');
    cell.className = 'cell';
    cell.textContent = word.solved || word.revealed.has(i) ? word.answer[i] : '';
    bar.appendChild(cell);
  }
  return bar;
}

/** The document as the archivist sees it: typewritten text, bars in place. */
function renderDocument(state, container, interactive) {
  container.textContent = '';
  for (const part of state.doc.parts) {
    if (part.kind === 'text') {
      container.appendChild(document.createTextNode(part.value));
    } else {
      const word = state.doc.words[part.index];
      if (interactive) {
        container.appendChild(barElement(state, word, part.index));
      } else {
        const span = document.createElement('span');
        span.className = word.solved ? 'restored-word' : 'sealed-word';
        span.textContent = word.answer;
        container.appendChild(span);
      }
    }
  }
}

/** Big letter slots for the selected redaction, under the document. */
function renderSlots(state) {
  const slots = el('slots');
  slots.textContent = '';
  const word = state.doc.words[state.selected];
  if (!word) return;
  const label = document.createElement('span');
  label.className = 'slots-label';
  label.textContent = word.solved ? 'Restored:' : `Redaction ${state.selected + 1} · ${word.answer.length} letters:`;
  slots.appendChild(label);
  for (let i = 0; i < word.answer.length; i += 1) {
    const slot = document.createElement('span');
    slot.className = 'slot';
    if (word.solved || word.revealed.has(i)) {
      slot.textContent = word.answer[i];
      slot.classList.add('shown');
    }
    slots.appendChild(slot);
  }
}

function renderPlay(state) {
  el('doc-meta').textContent =
    `Document ${state.docIndex + 1} of ${DOCUMENTS_PER_SHIFT} · ${TIER_NAMES[state.doc.tier]} · ${state.doc.title}`;
  renderDocument(state, el('doc-text'), true);
  renderSlots(state);
  el('ink-fill').style.width = `${(state.ink / INK_START) * 100}%`;
  el('ink-fill').classList.toggle('low', state.ink <= WRONG_COST * 3);
  el('ink-value').textContent = String(state.ink);
  el('score-value').textContent = String(state.totalScore + state.ink + state.bonuses);
  const feedback = el('feedback');
  feedback.textContent = state.feedback;
  feedback.className = `feedback ${state.feedbackKind}`;
}

function renderRoundEnd(state) {
  const restored = state.lastDocRestored;
  const stamp = el('stamp');
  stamp.textContent = restored ? 'RESTORED' : 'SEALED';
  stamp.className = `stamp ${restored ? 'ok' : 'bad'}`;
  el('round-title').textContent = restored
    ? `Document ${state.docIndex + 1} restored in full`
    : `The ink ran dry on document ${state.docIndex + 1}`;
  renderDocument(state, el('round-doc-text'), false);
  const firstTries = state.doc.words.filter((word) => word.solved && word.wrongs === 0).length;
  const lines = [
    `Ink left standing: ${state.ink}`,
    `Word bonuses: ${state.bonuses} (${firstTries} first-try × ${FIRST_TRY_BONUS}, rest × ${RESTORE_BONUS})`,
    `Document score: ${state.lastDocScore}`,
    `Shift total so far: ${state.totalScore}`,
  ];
  el('round-lines').innerHTML = lines.map((line) => `<div>${line}</div>`).join('');
  el('next-button').textContent =
    state.docIndex + 1 >= DOCUMENTS_PER_SHIFT ? 'Close the shift' : 'Next document';
}

function renderShiftEnd(state, best) {
  el('final-score').textContent = String(state.totalScore);
  el('final-rank').textContent = rankFor(state.totalScore);
  el('final-best').textContent = best > 0 ? `Best shift so far: ${best}` : '';
}

/** Show exactly one screen and paint it from the state. */
export function render(state, best) {
  el('screen-title').hidden = state.phase !== PHASE_TITLE;
  el('screen-play').hidden = state.phase !== PHASE_PLAY;
  el('screen-round-end').hidden = state.phase !== PHASE_ROUND_END;
  el('screen-shift-end').hidden = state.phase !== PHASE_SHIFT_END;
  if (state.phase === PHASE_TITLE) {
    el('best-line').textContent = best > 0 ? `Best shift so far: ${best}` : 'No shift on record yet. The archive awaits.';
  } else if (state.phase === PHASE_PLAY) {
    renderPlay(state);
  } else if (state.phase === PHASE_ROUND_END) {
    renderRoundEnd(state);
  } else if (state.phase === PHASE_SHIFT_END) {
    renderShiftEnd(state, best);
  }
}

/** The rules, printed on the title screen from the same numbers the game enforces. */
export function fillRules() {
  el('rules-list').innerHTML = [
    `Each document hides <strong>3 words</strong> behind black bars. The bar shows how many letters the word has.`,
    `Click a bar (or press 1–3), type the word you think the context demands, and press <strong>Enter</strong> to restore it.`,
    `A right word un-blacks and banks <strong>+${FIRST_TRY_BONUS}</strong> first try, <strong>+${RESTORE_BONUS}</strong> after a miss.`,
    `A wrong word costs <strong>${WRONG_COST} ink</strong> and uncovers one letter of that word.`,
    `Your score for a document is the <strong>ink left</strong> plus bonuses. Run the ink dry and the document is sealed.`,
    `A shift is <strong>${DOCUMENTS_PER_SHIFT} documents</strong>, easiest first. Restore all three for the rank of Chief Archivist.`,
  ].map((line) => `<li>${line}</li>`).join('');
}
