/** The gap below a label and the gap above it always add up to this. */
export const SUM = 24;
export const EQUAL = SUM / 2;
export const MIN = 5;
export const MAX = 19;

export const ownGap = (value: number) => Math.min(MAX, Math.max(MIN, Math.round(value)));

export interface FrameState {
  /** The gap below each label, to its own date. */
  gap: number;
}

export function frame(value: number): FrameState {
  return { gap: ownGap(value) };
}
