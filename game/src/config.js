// Every tuning number and colour for REDACTED in one place, so the rules the
// how-to-play panel prints and the rules the game enforces can never drift apart.

/** Ink each document starts with. A wrong guess spends it; what is left becomes score. */
export const INK_START = 100;

/** Ink one wrong guess costs. */
export const WRONG_COST = 10;

/** Points for restoring a word with no wrong guess on it first. */
export const FIRST_TRY_BONUS = 25;

/** Points for restoring a word after at least one wrong guess on it. */
export const RESTORE_BONUS = 10;

/** Documents in one shift: one from each difficulty tier, easiest first. */
export const DOCUMENTS_PER_SHIFT = 3;

/** Where the best shift score is kept between visits (this browser only). */
export const BEST_KEY = 'redacted.best-shift';

/** The archive palette: aged paper, typewriter ink, stamp red, restored green. */
export const PALETTE = {
  desk: '#2e2a24',
  paper: '#f4ecd9',
  paperEdge: '#e3d5b8',
  ink: '#23201b',
  muted: '#7a6f5c',
  bar: '#14120f',
  stamp: '#b3352c',
  restored: '#2e7d46',
  selected: '#b98a1d',
  panel: '#efe4cb',
};

/** Typewriter for the documents, a serif for headings, a clean sans for controls. */
export const FONT_DOC = '"Courier New", Courier, monospace';
export const FONT_HEAD = 'Georgia, "Times New Roman", serif';
export const FONT_UI = 'system-ui, -apple-system, "Segoe UI", sans-serif';
