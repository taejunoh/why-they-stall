export const DURATION_MS = 4500;

const FIRST_STEP_AT = 500;
const STEP_MS = 900;
const MOVE_MS = 600;

/** The tested heights, in mm. The only heights with numbers. */
export const HEIGHTS = [2, 4, 6, 8, 10];

/** Misses measured in the study (Figure 3), one for each height. */
export const STUDY_MISSES = ['28%', '7%', '3%', '2%', '0.2%'];

/** Spread of taps in mm for a button `h` mm high (Yamanaka & Usuba 2020, Experiment 1). */
export const sigma = (h: number) => Math.sqrt(0.0154 * h * h + 1.0123);

export const pdf = (y: number, s: number) =>
  Math.exp((-y * y) / (2 * s * s)) / (s * Math.sqrt(2 * Math.PI));

/** Share of taps outside the button: 1 minus Simpson's rule over [-h/2, h/2]. */
export function missShare(h: number) {
  const s = sigma(h),
    n = 200,
    d = h / n;
  let sum = pdf(-h / 2, s) + pdf(h / 2, s);
  for (let i = 1; i < n; i++) sum += (i % 2 ? 4 : 2) * pdf(-h / 2 + i * d, s);
  return 1 - (sum * d) / 3;
}

/** Whole percent from 1% up, one decimal below. */
export function percent(share: number) {
  const p = share * 100;
  return `${p < 1 ? p.toFixed(1) : Math.round(p)}%`;
}

export const height = (value: number) => Math.min(10, Math.max(2, Math.round(value / 2) * 2));

/** Heights visited, starting from the far end of the range. */
export const pathTo = (v: number) =>
  v <= 6 ? HEIGHTS.filter((h) => h >= v).reverse() : HEIGHTS.filter((h) => h <= v);

/** When step `i` (from 1) starts. */
export const stepAt = (i: number) => FIRST_STEP_AT + STEP_MS * (i - 1);

export interface FrameState {
  /** Button height now, in mm. Between tested heights while moving. */
  h: number;
  /** The height the path started from. */
  from: number;
  /** False while the button moves. */
  rest: boolean;
  /** Heights the button has rested at, in order. */
  recorded: number[];
}

export function frame(t: number, value: number): FrameState {
  const path = pathTo(height(value));
  let h = path[0];
  let rest = true;
  let steps = 0;
  for (let i = 1; i < path.length && t >= stepAt(i); i++) {
    const p = Math.min(1, (t - stepAt(i)) / MOVE_MS);
    h = path[i - 1] + (path[i] - path[i - 1]) * p * p * (3 - 2 * p);
    rest = p === 1;
    if (rest) steps = i;
  }
  return { h, from: path[0], rest, recorded: path.slice(0, steps + 1) };
}
