import { DIFFERENCES, DRILLS, ORDERS, type FrameState } from './frame';

const INK = '#17201c';
const SECONDARY = '#55605a';
const HAIRLINE = '#d5dad7';
const CAUSE = '#1746c7';

export const WIDTH = 320;
export const HEIGHT = 452;

// List geometry
const ROW_Y = 85;
export const ROW_HEIGHT = 28;

// Trace geometry: a column is flat for FLAT px, then moves to the next order over MOVE px.
const X0 = 40;
const X1 = 300;
const TRACE_Y = 340;
export const PLACE_HEIGHT = 15;
const TRACE_FROM_MS = 1100;
const MS_PER_PX = 15;
const COLUMN = 1100 / MS_PER_PX;
const FLAT = 40;
const MOVE = COLUMN - FLAT;

const round = (n: number) => Math.round(n * 100) / 100;
const columnX = (k: number) => X0 + (k - 1) * COLUMN;

function text(
  tx: number,
  ty: number,
  content: string,
  { size = 13, fill = INK, anchor = 'start', bold = false } = {},
) {
  return `<text x="${tx}" y="${ty}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" font-weight="${bold ? 700 : 400}">${content}</text>`;
}

const firstDrills = (steps: number) => ORDERS.slice(1, steps + 1).map((order) => order[0]);

/** Drill indexes, bottom layer first: the drill leaving first place goes on top. */
function layers(k: number) {
  const next = k ? ORDERS[k][0] : -1;
  const previous = k > 1 ? ORDERS[k - 1][0] : -1;
  const rank = (i: number) => (i === previous ? 2 : i === next ? 1 : 0);
  return [...ORDERS[0]].sort((a, b) => rank(a) - rank(b));
}

function app({ k, settled, positions }: FrameState) {
  const difference = k ? DIFFERENCES[k - 1] : null;
  const marked = firstDrills(settled);

  const rows = layers(k).map((i) => {
    const drill = DRILLS[i];
    const first = marked.includes(i);
    return (
      `<g data-drill="${drill.name}" transform="translate(0 ${round(ROW_Y + positions[i] * ROW_HEIGHT)})">` +
      `<rect x="66" y="0" width="188" height="${ROW_HEIGHT - 1}" fill="#ffffff"/>` +
      `<path d="M66 ${ROW_HEIGHT - 0.5}h188" stroke="${HAIRLINE}" fill="none"/>` +
      (first ? `<circle cx="73" cy="14" r="4.5" fill="${INK}"/>` : '') +
      text(86, 18.5, drill.name, { size: 15, bold: first }) +
      (difference
        ? text(254, 18.5, `${drill[difference.key].toFixed(difference.digits)} ${difference.unit}`, {
            fill: SECONDARY,
            anchor: 'end',
          })
        : '') +
      `</g>`
    );
  });

  return [
    text(160, 14, 'Fictional app', { fill: SECONDARY, anchor: 'middle' }),
    `<rect x="50" y="22" width="220" height="252" rx="22" fill="#ffffff" stroke="${SECONDARY}" stroke-width="1.5"/>`,
    text(66, 45, 'Tool Library', { size: 14, bold: true }),
    `<path d="M51 55h218" stroke="${HAIRLINE}" fill="none"/>`,
    text(66, 75, 'Drills', { size: 15, bold: true }),
    text(254, 75, difference ? difference.header : 'A to Z', {
      fill: difference ? CAUSE : SECONDARY,
      anchor: 'end',
      bold: !!difference,
    }),
    `<path d="M66 84h188" stroke="${HAIRLINE}" fill="none"/>`,
    ...rows,
  ].join('');
}

/** A drill's place from column `from` to column `to`, with the same easing as the rows. */
function path(drill: number, from: number, to: number) {
  const y = (k: number) => TRACE_Y + ORDERS[k].indexOf(drill) * PLACE_HEIGHT;
  let d = '';
  for (let k = from; k <= to; k++) {
    const x = columnX(k);
    d += `${d ? 'L' : 'M'}${round(x)} ${y(k)}H${round(x + FLAT)}`;
    if (k < to) {
      // Control points at 1/3 and 2/3 of the width make this curve exactly p*p*(3-2*p).
      d += `C${round(x + FLAT + MOVE / 3)} ${y(k)} ${round(x + FLAT + (MOVE * 2) / 3)} ${y(k + 1)} ${round(x + COLUMN)} ${y(k + 1)}`;
    }
  }
  return d;
}

/** The lines, revealed by a nested `<svg>` that grows with time. */
function lines({ k, settled, traceMs }: FrameState) {
  if (!k || traceMs < TRACE_FROM_MS) return '';
  const marked = firstDrills(settled);
  const thin: string[] = [];
  const thick: string[] = [];
  for (const i of layers(k)) {
    const name = DRILLS[i].name;
    thin.push(
      `<path data-line="${name}" d="${path(i, 1, k)}" stroke="${SECONDARY}" stroke-opacity="0.6" fill="none"/>`,
    );
    const since = marked.indexOf(i);
    if (since >= 0) {
      thick.push(
        `<path data-first="${name}" d="${path(i, since + 1, k)}" stroke="${INK}" stroke-width="3" fill="none"/>`,
      );
    }
  }
  const width = round(X0 + (traceMs - TRACE_FROM_MS) / MS_PER_PX);
  const top = TRACE_Y - 10;
  const height = 5 * PLACE_HEIGHT + 20;
  return (
    `<svg data-part="lines" x="0" y="${top}" width="${width}" height="${height}" viewBox="0 ${top} ${width} ${height}">` +
    thin.join('') +
    thick.join('') +
    `</svg>`
  );
}

function trace(state: FrameState) {
  const { k, settled } = state;
  const last = TRACE_Y + 5 * PLACE_HEIGHT;
  const parts = [
    text(10, 297, 'Drills that came first'),
    `<text data-part="value" x="${X1}" y="297" font-size="17" fill="${INK}" text-anchor="end" font-weight="700">${new Set(firstDrills(settled)).size} of 6</text>`,
    text(30, TRACE_Y + 4, '1st', { fill: SECONDARY, anchor: 'end' }),
    text(30, last + 4, '6th', { fill: SECONDARY, anchor: 'end' }),
    `<path d="M${X0} ${TRACE_Y}H${X1}" stroke="${HAIRLINE}" fill="none"/>`,
    lines(state),
  ];
  for (let step = 1; step <= k; step++) {
    const center = round(columnX(step) + FLAT / 2);
    parts.push(
      text(center, last + 27, DIFFERENCES[step - 1].column, {
        fill: CAUSE,
        anchor: 'middle',
        bold: true,
      }),
    );
    if (step <= settled) {
      parts.push(
        `<circle data-part="dot" cx="${round(columnX(step))}" cy="${TRACE_Y}" r="4.5" fill="${INK}"/>`,
        text(center, TRACE_Y - 11, DRILLS[ORDERS[step][0]].name, { anchor: 'middle', bold: true }),
      );
    }
  }
  return parts.join('');
}

export function renderSvg(state: FrameState): string {
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" font-family="'Atkinson Hyperlegible Next', sans-serif">` +
    `<g data-part="app">${app(state)}</g>` +
    `<g data-part="trace">${trace(state)}</g>` +
    `</svg>`
  );
}
