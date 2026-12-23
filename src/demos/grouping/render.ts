import { CAUSE, HAIRLINE, INK, round, SECONDARY, text, wrap } from '../draw';
import { EQUAL, MAX, MIN, SUM, type FrameState } from './frame';

export const LABELS = ['Collect', 'Renew from', 'Return', 'Late after'];
export const DATES = ['4 March', '8 March', '11 March', '15 March', '18 March'];

// List geometry: a row is 10 for a date, 10 for a label and SUM for the two gaps.
const FIRST_DATE_Y = 89;
const ROW = 44;
const CAP = 10;

// Chart geometry
const x = (gap: number) => round(40 + ((gap - MIN) * 240) / (MAX - MIN));
const y = (distance: number) => round(416 - ((distance - MIN) * 66) / (MAX - MIN));

function app({ gap }: FrameState) {
  return [
    text(160, 14, 'Fictional app', { fill: SECONDARY, anchor: 'middle' }),
    `<rect x="50" y="22" width="220" height="266" rx="22" fill="#ffffff" stroke="${SECONDARY}" stroke-width="1.5"/>`,
    ...DATES.map((date, i) => text(66, FIRST_DATE_Y + ROW * i, date, { size: 15 })),
    ...LABELS.map((label, i) =>
      text(66, round(FIRST_DATE_Y + ROW * (i + 1) - CAP - gap), label, { size: 15 }),
    ),
    // Covers cut the first and last dates in half; ids for a clipPath would repeat across the stills.
    `<rect data-part="cover" x="60" y="66" width="200" height="18" fill="#ffffff"/>`,
    `<rect data-part="cover" x="60" y="260" width="200" height="16" fill="#ffffff"/>`,
    text(66, 45, 'Tool Library', { size: 14, bold: true }),
    `<path d="M51 55h218" stroke="${HAIRLINE}" fill="none"/>`,
    text(66, 75, 'Pickup form', { size: 15, bold: true }),
    `<path d="M51 84h218M51 260h218" stroke="${HAIRLINE}" fill="none"/>`,
    text(160, 279, 'Save', { size: 14, anchor: 'middle', bold: true }),
  ].join('');
}

function trace({ gap }: FrameState) {
  const value = (part: string, ty: number, content: number, fill: string) =>
    `<text data-part="${part}" x="300" y="${ty}" font-size="17" fill="${fill}" text-anchor="end" font-weight="700">${content}</text>`;

  return [
    `<path data-part="own-swatch" d="M10 307h16" stroke="${CAUSE}" stroke-width="3" fill="none"/>`,
    text(34, 311, 'Label to its own date'),
    value('own', 312, gap, CAUSE),
    `<path d="M10 330h16" stroke="${INK}" stroke-width="3" fill="none"/>`,
    text(34, 334, 'Label to the date above'),
    value('above', 335, SUM - gap, INK),
    `<path d="M${x(EQUAL)} 350V416" stroke="${HAIRLINE}" fill="none"/>`,
    `<path d="M40 422H280" stroke="${SECONDARY}" fill="none"/>`,
    `<path d="M40 350L280 416" stroke="${INK}" stroke-width="3" fill="none"/>`,
    `<path data-part="own-line" d="M40 416L280 350" stroke="${CAUSE}" stroke-width="3" fill="none"/>`,
    text(x(MIN), 440, `${MIN} below`, { fill: SECONDARY, anchor: 'middle' }),
    text(x(EQUAL), 440, 'Equal', { fill: SECONDARY, anchor: 'middle' }),
    text(x(MAX), 440, `${MAX} below`, { fill: SECONDARY, anchor: 'middle' }),
    `<circle data-part="above-dot" cx="${x(gap)}" cy="${y(SUM - gap)}" r="8" fill="#ffffff" stroke="${INK}" stroke-width="3"/>`,
    `<circle data-part="own-dot" cx="${x(gap)}" cy="${y(gap)}" r="5" fill="${CAUSE}"/>`,
  ].join('');
}

export function renderSvg(state: FrameState): string {
  return wrap(`<g data-part="app">${app(state)}</g><g data-part="trace">${trace(state)}</g>`);
}
