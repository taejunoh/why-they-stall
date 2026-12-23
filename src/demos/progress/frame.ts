export const DURATION_MS = 5000;

const FIRST_AT = 400;
/** The same steady pace for every question and every value. */
export const STEP_MS = 400;

/** An invented form, in the order asked. */
export const QUESTIONS = [
  'First name',
  'Last name',
  'Street',
  'House number',
  'City',
  'Postal code',
  'Phone number',
  'Email',
  'Nearest branch',
  'Contact by',
];

/** When question `n` (from 1) is finished. */
export const doneAt = (n: number) => FIRST_AT + STEP_MS * n;

export const HALFWAY_AT = doneAt(QUESTIONS.length / 2);

/** What the bar shows at halfway, in percent. */
export const halfway = (value: number) => Math.min(50, Math.max(10, Math.round(value / 10) * 10));

/** The share the bar shows when the share `w` of the work is done. */
export function shown(w: number, value: number) {
  if (w <= 0) return 0;
  if (w >= 1) return 1;
  return w ** (Math.log(halfway(value) / 100) / Math.log(0.5));
}

export interface FrameState {
  /** Questions done. */
  n: number;
  value: number;
}

export function frame(t: number, value: number): FrameState {
  const n = Math.min(QUESTIONS.length, Math.max(0, Math.floor((t - FIRST_AT) / STEP_MS)));
  return { n, value: halfway(value) };
}
