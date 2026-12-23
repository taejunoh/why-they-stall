import { HEIGHTS, missShare, pdf, percent, sigma, type FrameState } from './frame';

const INK = '#17201c';
const SECONDARY = '#55605a';
const HAIRLINE = '#d5dad7';
const MIDDLE = '#dfe5e1';
const CAUSE = '#1746c7';

export const WIDTH = 320;
export const HEIGHT = 440;

// Button and curve geometry
export const PX_PER_MM = 13;
export const CENTER_Y = 172;
const BASE_X = 212;
const PX_PER_DENSITY = 250;
/** The curve is drawn this far either side of the center, in mm. */
const RANGE = 6.5;
const SAMPLE = 0.25;

// Bar geometry
const AXIS_Y = 412;
const BAR_SCALE = 230;

const round = (n: number) => Math.round(n * 100) / 100;
const y = (mm: number) => round(CENTER_Y + mm * PX_PER_MM);

function text(
  tx: number,
  ty: number,
  content: string,
  { size = 13, fill = INK, anchor = 'start', bold = false } = {},
) {
  return `<text x="${round(tx)}" y="${round(ty)}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" font-weight="${bold ? 700 : 400}">${content}</text>`;
}

/** The curve for a button `h` mm high, from `a` to `b` mm off its center. */
function curve(h: number, a: number, b: number) {
  const s = sigma(h);
  const n = Math.max(1, Math.ceil((b - a) / SAMPLE));
  let d = '';
  for (let i = 0; i <= n; i++) {
    const mm = a + ((b - a) * i) / n;
    d += `${i ? 'L' : 'M'}${round(BASE_X + pdf(mm, s) * PX_PER_DENSITY)} ${y(mm)}`;
  }
  return d;
}

const area = (part: string, h: number, a: number, b: number, fill: string) =>
  `<path data-area="${part}" d="${curve(h, a, b)}L${BASE_X} ${y(b)}L${BASE_X} ${y(a)}Z" fill="${fill}"/>`;

function app({ h }: FrameState) {
  return [
    text(82, 14, 'Fictional app, enlarged', { fill: SECONDARY, anchor: 'middle' }),
    `<path d="M8 266V44a22 22 0 0 1 22-22h104a22 22 0 0 1 22 22V266" fill="#ffffff" stroke="${SECONDARY}" stroke-width="1.5"/>`,
    text(20, 45, 'Tool Library', { size: 14, bold: true }),
    `<path d="M9 55h146" stroke="${HAIRLINE}" fill="none"/>`,
    text(20, 82, 'Cordless drill', { size: 15, bold: true }),
    `<rect data-part="button" x="20" y="${y(-h / 2)}" width="124" height="${round(h * PX_PER_MM)}" rx="5" fill="#ffffff" stroke="${CAUSE}" stroke-width="2"/>`,
    text(82, CENTER_Y + 5, 'Reserve', { size: 15, anchor: 'middle', bold: true }),
  ].join('');
}

function taps({ h, from }: FrameState) {
  return [
    text(312, 45, 'Where taps land', { anchor: 'end' }),
    text(312, 61, 'in the model', { anchor: 'end', fill: SECONDARY }),
    area('middle', h, -h / 2, h / 2, MIDDLE),
    area('tail', h, -RANGE, -h / 2, INK),
    area('tail', h, h / 2, RANGE, INK),
    `<path d="${curve(h, -RANGE, RANGE)}" stroke="${INK}" stroke-width="1.5" fill="none"/>`,
    h === from
      ? ''
      : `<path data-part="start" d="${curve(from, -RANGE, RANGE)}" stroke="${SECONDARY}" stroke-width="1.5" stroke-dasharray="3 3" fill="none"/>` +
        text(312, 272, `Dashed: at ${from} mm`, { fill: SECONDARY, anchor: 'end' }),
    `<path d="M${BASE_X} ${y(-RANGE)}V${y(RANGE)}" stroke="${SECONDARY}" fill="none"/>`,
  ].join('');
}

function marks({ h, rest }: FrameState) {
  const top = y(-h / 2);
  const bottom = y(h / 2);
  return [
    `<path data-part="guides" d="M145 ${top}H312M145 ${bottom}H312" stroke="${CAUSE}" stroke-dasharray="2 3" fill="none"/>`,
    `<path data-part="bracket" d="M184 ${top}V${rest ? CENTER_Y - 10 : CENTER_Y}M184 ${bottom}V${rest ? CENTER_Y + 10 : CENTER_Y}" stroke="${CAUSE}" stroke-width="2" fill="none"/>`,
    rest ? text(184, CENTER_Y + 4.5, `${h} mm`, { fill: CAUSE, anchor: 'middle', bold: true }) : '',
  ].join('');
}

function bars({ h, rest, recorded }: FrameState) {
  const columns = HEIGHTS.map((tested, i) => {
    const x = 40 + 60 * i;
    const current = rest && tested === h;
    let column = text(x, 431, `${tested} mm`, {
      anchor: 'middle',
      fill: current ? CAUSE : SECONDARY,
      bold: current,
    });
    if (recorded.includes(tested)) {
      const share = missShare(tested);
      const bar = share * BAR_SCALE;
      column +=
        `<rect data-bar="${tested}" x="${x - 20}" y="${round(AXIS_Y - bar)}" width="40" height="${round(bar)}" fill="${INK}"/>` +
        text(x, AXIS_Y - bar - 7, percent(share), { anchor: 'middle', bold: true });
    }
    return column;
  });

  return [
    text(10, 298, 'Taps that miss the button, in the model'),
    `<path d="M10 ${AXIS_Y}H310" stroke="${SECONDARY}" fill="none"/>`,
    ...columns,
  ].join('');
}

export function renderSvg(state: FrameState): string {
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" font-family="'Atkinson Hyperlegible Next', sans-serif">` +
    `<g data-part="app">${app(state)}</g>` +
    `<g data-part="trace">${taps(state)}${marks(state)}${bars(state)}</g>` +
    `</svg>`
  );
}
