/** The phone, rows and lanes shared by the entries about one screen following another. */
export const INK = '#17201c';
export const SECONDARY = '#55605a';
export const HAIRLINE = '#d5dad7';
export const CAUSE = '#1746c7';

export const WIDTH = 320;
export const HEIGHT = 452;

const ROW_Y = 85;
const ROW_HEIGHT = 28;
/** The most rows the frame holds. */
const ROWS = 6;

export const round = (n: number) => Math.round(n * 100) / 100;

export function text(
  tx: number,
  ty: number,
  content: string,
  { size = 13, fill = INK, anchor = 'start', bold = false } = {},
) {
  return `<text x="${tx}" y="${ty}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" font-weight="${bold ? 700 : 400}">${content}</text>`;
}

export function wrap(body: string, height = HEIGHT): string {
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${height}" font-family="'Atkinson Hyperlegible Next', sans-serif">` +
    body +
    `</svg>`
  );
}

/** `right` is SVG for the value or field. */
export interface Row {
  name: string;
  right: string;
}

/** Header, title, rules and rows. Each row is `<g data-row="name">`. */
export function screen(title: string, step: string, rows: Row[]): string {
  return [
    text(66, 45, 'Tool Library', { size: 14, bold: true }),
    `<path d="M51 55h218" stroke="${HAIRLINE}" fill="none"/>`,
    text(66, 75, title, { size: 15, bold: true }),
    step ? text(254, 75, step, { fill: SECONDARY, anchor: 'end' }) : '',
    `<path d="M66 84h188" stroke="${HAIRLINE}" fill="none"/>`,
    ...rows.map(
      ({ name, right }, i) =>
        `<g data-row="${name}" transform="translate(0 ${ROW_Y + i * ROW_HEIGHT})">` +
        text(66, 18.5, name, { size: 14 }) +
        right +
        // Under the last row the hairline would touch the frame.
        (i < ROWS - 1 ? `<path d="M66 ${ROW_HEIGHT - 0.5}h188" stroke="${HAIRLINE}" fill="none"/>` : '') +
        `</g>`,
    ),
  ].join('');
}

/** "Fictional app", the frame, and `<g data-part="screen">`. Empty content leaves a white frame. */
export function phone(content: string): string {
  return (
    text(160, 14, 'Fictional app', { fill: SECONDARY, anchor: 'middle' }) +
    `<rect x="50" y="22" width="220" height="240" rx="22" fill="#ffffff" stroke="${SECONDARY}" stroke-width="1.5"/>` +
    (content ? `<g data-part="screen">${content}</g>` : '')
  );
}

/** The label at (10, 288) and the bold value ending at (300, 288). */
export function heading(label: string, value: string): string {
  return (
    text(10, 288, label) +
    `<text data-part="value" x="300" y="288" font-size="17" fill="${INK}" text-anchor="end" font-weight="700">${value}</text>`
  );
}
