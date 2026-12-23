export const DURATION_MS = 5000;
export const FIRST_MS = 400;
export const SHOWN_MS = 800;
const GAP_MS = 400;
const MAX_PLAYED = 3;

/** Same-looking dialogs before the changed one, by slider position. */
export const COUNTS = [1, 3, 20];

/** Invented values. */
export const ROUTINE = ['Tool returned', 'Late fee: None', 'Repair needed: No'];
export const LAST = ['Tool returned', 'Late fee: None', 'Repair needed: Yes'];

export const position = (value: number) => Math.min(COUNTS.length - 1, Math.max(0, Math.round(value)));

/** When dialog i arrives, counted from 0 among those played. The last one played is the changed dialog. */
export const arrival = (i: number) => FIRST_MS + i * (SHOWN_MS + GAP_MS);

export interface FrameState {
  /** Dialogs before the changed one. */
  before: number;
  /** The dialog on screen, if any. */
  dialog: 'routine' | 'changed' | null;
  /** Tiles drawn in, in order. */
  drawn: number;
}

export function frame(t: number, value: number): FrameState {
  const before = COUNTS[position(value)];
  const played = Math.min(before, MAX_PLAYED);
  let dialog: FrameState['dialog'] = null;
  let drawn = before - played;
  for (let i = 0; i <= played; i++) {
    if (t < arrival(i)) break;
    drawn++;
    // The changed dialog never leaves.
    if (i === played) dialog = 'changed';
    else if (t < arrival(i) + SHOWN_MS) dialog = 'routine';
  }
  return { before, dialog, drawn };
}
