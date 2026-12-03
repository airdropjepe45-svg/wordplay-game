// The rules of REDACTED, with no DOM in sight: a shift is three documents
// (one per difficulty tier), each with three blacked-out words. Type the word
// a black bar hides: right restores it and banks a bonus, wrong spends ink
// and uncovers one letter. A document's score is the ink left standing plus
// its bonuses; run the ink dry and the document is sealed unfinished.

import { DOCUMENTS_PER_SHIFT, FIRST_TRY_BONUS, INK_START, RESTORE_BONUS, WRONG_COST } from './config.js';
import { DOCUMENTS } from './documents.js';
import { shuffled } from './random.js';

export const PHASE_TITLE = 'title';
export const PHASE_PLAY = 'play';
export const PHASE_ROUND_END = 'round-end';
export const PHASE_SHIFT_END = 'shift-end';

export const EVENT_CORRECT = 'correct';
export const EVENT_WRONG = 'wrong';
export const EVENT_RESTORED = 'restored';
export const EVENT_SEALED = 'sealed';

/** Split a document's text into plain runs and its three hidden words. */
export function parseDocument(doc) {
  const parts = [];
  const words = [];
  const pattern = /\[\[([a-z]+)\]\]/g;
  let last = 0;
  let match;
  while ((match = pattern.exec(doc.text)) !== null) {
    if (match.index > last) parts.push({ kind: 'text', value: doc.text.slice(last, match.index) });
    parts.push({ kind: 'word', index: words.length });
    words.push({ answer: match[1], revealed: new Set(), solved: false, wrongs: 0 });
    last = match.index + match[0].length;
  }
  if (last < doc.text.length) parts.push({ kind: 'text', value: doc.text.slice(last) });
  return { title: doc.title, tier: doc.tier, parts, words };
}

/** One document per tier, easiest first, dealt by the seeded shuffle. */
export function dealShift(random) {
  const shift = [];
  for (let tier = 1; tier <= DOCUMENTS_PER_SHIFT; tier += 1) {
    const pool = shuffled(DOCUMENTS.filter((doc) => doc.tier === tier), random);
    shift.push(parseDocument(pool[0]));
  }
  return shift;
}

export function createGame(random) {
  return {
    random,
    phase: PHASE_TITLE,
    shift: [],
    docIndex: 0,
    doc: null,
    ink: INK_START,
    bonuses: 0,
    totalScore: 0,
    selected: 0,
    feedback: '',
    feedbackKind: '',
    lastDocScore: 0,
    lastDocRestored: false,
  };
}

function startDocument(state) {
  state.doc = state.shift[state.docIndex];
  state.ink = INK_START;
  state.bonuses = 0;
  state.selected = 0;
  state.feedback = 'Three words are blacked out. Restore them before the ink runs dry.';
  state.feedbackKind = 'info';
  state.phase = PHASE_PLAY;
}

export function startShift(state) {
  state.shift = dealShift(state.random);
  state.docIndex = 0;
  state.totalScore = 0;
  startDocument(state);
}

/** The first redaction still hidden, or -1 when the document is whole. */
function firstUnsolved(state) {
  return state.doc.words.findIndex((word) => !word.solved);
}

function endRound(state, restored) {
  state.lastDocRestored = restored;
  state.lastDocScore = state.ink + state.bonuses;
  state.totalScore += state.lastDocScore;
  state.phase = PHASE_ROUND_END;
  return restored ? EVENT_RESTORED : EVENT_SEALED;
}

/**
 * One guess at the selected redaction. Returns an EVENT_* string, or null
 * when the guess changes nothing (empty, or that word is already restored).
 */
export function guess(state, raw) {
  if (state.phase !== PHASE_PLAY) return null;
  const word = state.doc.words[state.selected];
  if (!word || word.solved) return null;
  const attempt = String(raw ?? '').trim().toLowerCase();
  if (attempt === '') return null;

  if (attempt === word.answer) {
    word.solved = true;
    const bonus = word.wrongs === 0 ? FIRST_TRY_BONUS : RESTORE_BONUS;
    state.bonuses += bonus;
    state.feedback = word.wrongs === 0
      ? `Restored first try: “${word.answer}” (+${bonus}).`
      : `Restored: “${word.answer}” (+${bonus}).`;
    state.feedbackKind = 'good';
    const next = firstUnsolved(state);
    if (next === -1) return endRound(state, true);
    state.selected = next;
    return EVENT_CORRECT;
  }

  word.wrongs += 1;
  state.ink = Math.max(0, state.ink - WRONG_COST);
  // A wrong guess always uncovers the leftmost still-hidden letter.
  let revealedLetter = '';
  for (let i = 0; i < word.answer.length; i += 1) {
    if (!word.revealed.has(i)) {
      word.revealed.add(i);
      revealedLetter = word.answer[i];
      break;
    }
  }
  state.feedback = revealedLetter
    ? `Not “${attempt}”. Ink −${WRONG_COST}; one letter shows: ${revealedLetter.toUpperCase()}.`
    : `Not “${attempt}”. Ink −${WRONG_COST}.`;
  state.feedbackKind = 'bad';
  if (state.ink <= 0) return endRound(state, false);
  return EVENT_WRONG;
}

/** Move to the next document, or close the shift after the last one. */
export function nextDocument(state) {
  if (state.phase !== PHASE_ROUND_END) return;
  state.docIndex += 1;
  if (state.docIndex >= state.shift.length) state.phase = PHASE_SHIFT_END;
  else startDocument(state);
}

/** The archivist rank a shift total earns, shown on the closing screen. */
export function rankFor(totalScore) {
  if (totalScore >= 330) return 'Chief Archivist';
  if (totalScore >= 270) return 'Senior Restorer';
  if (totalScore >= 200) return 'Archivist';
  if (totalScore >= 120) return 'Junior Archivist';
  return 'Ink Clerk';
}
