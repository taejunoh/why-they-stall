export const TAP_MS = 1000;
export const DURATION_MS = 4500;

const MOVE_START = 600;
const RING_END = 1120;
const REST_AT = 1300;

export const TOUCH = { x: 224, y: 250 };
const START = { x: 286, y: 300 };
const REST = { x: 278, y: 248 };

export interface FrameState {
  /** Delay between the tap and the result, in ms. */
  d: number;
  fingertip: { x: number; y: number } | null;
  ring: boolean;
  tapped: boolean;
  result: boolean;
  /** Time shown on the trace line, in ms. */
  lineMs: number;
}

function between(
  from: { x: number; y: number },
  to: { x: number; y: number },
  p: number,
) {
  const eased = p * p * (3 - 2 * p);
  const mix = (a: number, b: number) => Math.round((a + (b - a) * eased) * 100) / 100;
  return { x: mix(from.x, to.x), y: mix(from.y, to.y) };
}

function fingertipAt(t: number) {
  if (t < MOVE_START) return null;
  if (t < TAP_MS) return between(START, TOUCH, (t - MOVE_START) / (TAP_MS - MOVE_START));
  if (t < RING_END) return { ...TOUCH };
  if (t < REST_AT) return between(TOUCH, REST, (t - RING_END) / (REST_AT - RING_END));
  return { ...REST };
}

export function frame(t: number, value: number): FrameState {
  const d = Math.round(value * 1000);
  const tapped = t >= TAP_MS;
  return {
    d,
    fingertip: fingertipAt(t),
    ring: tapped && t < RING_END,
    tapped,
    result: t >= TAP_MS + d,
    lineMs: tapped ? Math.min(t - TAP_MS, d) : 0,
  };
}
