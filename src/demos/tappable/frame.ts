export type Edge = 'none' | 'outline' | 'fill';

/** By slider value. */
export const EDGES: { name: string; spoken: string; edge: Edge }[] = [
  { name: 'None', spoken: 'No edge', edge: 'none' },
  { name: 'Outline', spoken: 'Outline', edge: 'outline' },
  { name: 'Fill', spoken: 'Fill', edge: 'fill' },
];

/** Invented values. */
export const LINES = [
  { name: 'Cordless drill', control: false },
  { name: 'Spare battery', control: false },
  { name: 'Front desk', control: false },
  { name: 'Renewal', control: true },
  { name: 'Late fees', control: false },
];

export const position = (value: number) => Math.min(EDGES.length - 1, Math.max(0, Math.round(value)));

export interface FrameState {
  /** The edge's name, as shown. */
  name: string;
  lines: { name: string; control: boolean; edge: Edge }[];
}

/** Only the control ever gets an edge. */
export function frame(value: number): FrameState {
  const { name, edge } = EDGES[position(value)];
  return { name, lines: LINES.map((line) => ({ ...line, edge: line.control ? edge : 'none' })) };
}
