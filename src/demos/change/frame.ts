export const DURATION_MS = 5000;
/** When the pickup time changes. */
export const CHANGE_MS = 2000;
/** How long the screen is blank, by slider position. */
export const BLANKS_MS = [0, 100, 500];

/** Invented values. */
export const ROWS = [
  { name: 'Tool', before: 'Cordless drill', after: 'Cordless drill' },
  { name: 'Pickup day', before: 'Thursday', after: 'Thursday' },
  { name: 'Pickup time', before: '5 pm', after: '3 pm' },
  { name: 'Shelf', before: 'B4', after: 'B4' },
  { name: 'Deposit', before: '$35', after: '$35' },
  { name: 'Return by', before: 'Monday', after: 'Monday' },
];

export const position = (value: number) => Math.min(BLANKS_MS.length - 1, Math.max(0, Math.round(value)));

export interface FrameState {
  t: number;
  /** Length of the blank in ms. */
  blank: number;
  /** True while the frame is empty. */
  gone: boolean;
  /** True once the new version is up. */
  updated: boolean;
}

export function frame(t: number, value: number): FrameState {
  const blank = BLANKS_MS[position(value)];
  return {
    t,
    blank,
    gone: t >= CHANGE_MS && t < CHANGE_MS + blank,
    updated: t >= CHANGE_MS + blank,
  };
}
