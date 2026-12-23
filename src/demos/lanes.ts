import { INK, round, SECONDARY, text } from './draw';

export const LANES_END_MS = 4000;
export const laneX = (ms: number) => round(100 + Math.min(ms, LANES_END_MS) / 20);

const LANE_Y = 336;
const LANE_GAP = 17;

export interface Lane {
  name: string;
  /** Default INK. */
  nameFill?: string;
  /** In ms. `to` may be Infinity. */
  spans: { from: number; to: number; kind: 'shown' | 'held' }[];
  /** In ms, drawn once t reaches them. */
  marks?: number[];
}

/** Lanes, names, marks and the "0 s", "2 s", "4 s" labels, drawn up to time t. */
export function lanes(list: Lane[], t: number): string {
  const rows = list.map(({ name, nameFill = INK, spans, marks = [] }, i) => {
    const y = LANE_Y + i * LANE_GAP;
    const lines = spans.map(({ from, to, kind }) => {
      const start = laneX(from);
      const end = laneX(Math.min(to, t));
      if (end <= start) return '';
      const held = kind === 'held';
      return `<path data-span="${kind}" d="M${start} ${y}H${end}" stroke="${held ? INK : SECONDARY}" stroke-width="${held ? 4 : 1.5}" fill="none"/>`;
    });
    // A mark ends at its moment, so a gap that starts there stays fully visible.
    const ticks = marks
      .filter((ms) => t >= ms)
      .map((ms) => `<rect data-part="mark" x="${laneX(ms) - 4}" y="${y - 6}" width="4" height="12" fill="${INK}"/>`);
    return (
      `<g data-lane="${name}">` +
      text(10, y + 4.5, name, { fill: nameFill }) +
      lines.join('') +
      ticks.join('') +
      `</g>`
    );
  });

  return [
    ...rows,
    text(laneX(0), 444, '0 s', { fill: SECONDARY }),
    text(laneX(2000), 444, '2 s', { fill: SECONDARY, anchor: 'middle' }),
    text(laneX(4000), 444, '4 s', { fill: SECONDARY, anchor: 'end' }),
  ].join('');
}
