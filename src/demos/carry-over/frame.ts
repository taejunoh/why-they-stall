export const DURATION_MS = 4500;
/** When the second screen replaces the first. */
export const SWITCH_MS = 2000;

/** Invented values, in the order the slider adds them. */
export const DETAILS = [
  { name: 'Shelf', value: 'B4' },
  { name: 'Locker', value: '18' },
  { name: 'Gate code', value: '2958' },
  { name: 'Deposit', value: '$35' },
  { name: 'Closing time', value: '6:30 pm' },
  { name: 'Tool tag', value: 'K-316' },
];

export const details = (value: number) => Math.min(DETAILS.length, Math.max(1, Math.round(value)));

export interface FrameState {
  t: number;
  /** How many details the next screen asks for. */
  n: number;
  /** True once the second screen is up. */
  switched: boolean;
}

export function frame(t: number, value: number): FrameState {
  return { t, n: details(value), switched: t >= SWITCH_MS };
}
