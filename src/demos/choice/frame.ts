export const DURATION_MS = 5000;

const FIRST_STEP_AT = 400;
const STEP_MS = 1100;
const MOVE_DELAY = 200;
const MOVE_END = 700;
/** How long after the last step starts the drawing keeps changing. */
const SETTLE_MS = 1300;

/** Invented values, listed from A to Z. */
export const DRILLS = [
  { name: 'Ash', weight: 1.3, battery: 75, noise: 70, wait: 9 },
  { name: 'Birch', weight: 1.8, battery: 40, noise: 80, wait: 2 },
  { name: 'Cedar', weight: 1.6, battery: 50, noise: 77, wait: 5 },
  { name: 'Elm', weight: 1.1, battery: 30, noise: 75, wait: 7 },
  { name: 'Maple', weight: 1.4, battery: 60, noise: 72, wait: 3 },
  { name: 'Oak', weight: 2.1, battery: 90, noise: 84, wait: 4 },
];

/** In the order they are added. `direction` is -1 where more is better. */
export const DIFFERENCES = [
  { key: 'weight', column: 'Weight', header: 'Lightest first', direction: 1, digits: 1, unit: 'kg' },
  { key: 'battery', column: 'Battery', header: 'Longest battery first', direction: -1, digits: 0, unit: 'min' },
  { key: 'noise', column: 'Noise', header: 'Quietest first', direction: 1, digits: 0, unit: 'dB' },
  { key: 'wait', column: 'Wait', header: 'Shortest wait first', direction: 1, digits: 0, unit: 'days' },
] as const;

const alphabetical = DRILLS.map((_, i) => i);

/** `ORDERS[k]` lists drill indexes from first place to last. `ORDERS[0]` is A to Z. */
export const ORDERS = [
  alphabetical,
  ...DIFFERENCES.map(({ key, direction }) =>
    [...alphabetical].sort((a, b) => direction * (DRILLS[a][key] - DRILLS[b][key])),
  ),
];

/** When difference `k` (from 1) appears. */
export const stepAt = (k: number) => FIRST_STEP_AT + STEP_MS * (k - 1);

export const differences = (value: number) =>
  Math.min(DIFFERENCES.length, Math.max(1, Math.round(value)));

export interface FrameState {
  /** The latest difference shown, 0 while the list is still A to Z. */
  k: number;
  /** How many steps have finished moving, so their first drill is marked. */
  settled: number;
  /** Position of each drill in the list, 0 at the top. Fractional while moving. */
  positions: number[];
  /** Time drawn on the trace, in ms. */
  traceMs: number;
}

export function frame(t: number, value: number): FrameState {
  const n = differences(value);
  let k = 0;
  while (k < n && t >= stepAt(k + 1)) k++;

  const p = k ? Math.min(1, Math.max(0, (t - stepAt(k) - MOVE_DELAY) / (MOVE_END - MOVE_DELAY))) : 0;
  const eased = p * p * (3 - 2 * p);
  const positions = DRILLS.map((_, i) => {
    if (!k) return ORDERS[0].indexOf(i);
    const from = ORDERS[k - 1].indexOf(i);
    return from + (ORDERS[k].indexOf(i) - from) * eased;
  });

  return {
    k,
    settled: k && t < stepAt(k) + MOVE_END ? k - 1 : k,
    positions,
    traceMs: Math.min(t, stepAt(n) + SETTLE_MS),
  };
}
