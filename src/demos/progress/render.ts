import { QUESTIONS, shown, type FrameState } from './frame';

const INK = '#17201c';
const SECONDARY = '#55605a';
const HAIRLINE = '#d5dad7';
const CAUSE = '#1746c7';

export const WIDTH = 320;
export const HEIGHT = 440;

const TRACK = 136;

// Chart geometry
const X0 = 56;
const PLOT_WIDTH = 240;
const Y0 = 404;
const PLOT_HEIGHT = 100;

const round = (n: number) => Math.round(n * 100) / 100;
const x = (n: number) => round(X0 + (PLOT_WIDTH * n) / QUESTIONS.length);
const y = (share: number) => round(Y0 - PLOT_HEIGHT * share);

function text(
  tx: number,
  ty: number,
  content: string,
  { size = 13, fill = INK, anchor = 'start', bold = false } = {},
) {
  return `<text x="${round(tx)}" y="${round(ty)}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" font-weight="${bold ? 700 : 400}">${content}</text>`;
}

function app({ n, value }: FrameState) {
  const share = shown(n / QUESTIONS.length, value);
  const bar = (fill: string, at = 'x="66" y="92" ') =>
    `<rect ${at}width="${TRACK}" height="12" rx="6" fill="${fill}"/>`;

  return [
    text(160, 14, 'Fictional app', { fill: SECONDARY, anchor: 'middle' }),
    `<rect x="50" y="22" width="220" height="222" rx="22" fill="#ffffff" stroke="${SECONDARY}" stroke-width="1.5"/>`,
    text(66, 45, 'Tool Library', { size: 14, bold: true }),
    `<path d="M51 55h218" stroke="${HAIRLINE}" fill="none"/>`,
    text(66, 79, 'Borrower card', { size: 15, bold: true }),
    bar(HAIRLINE),
    // A nested `<svg>` crops the fill; ids for a clipPath would repeat across the stills.
    share > 0
      ? `<svg data-part="fill" x="66" y="92" width="${round(TRACK * share)}" height="12">${bar(CAUSE, '')}</svg>`
      : '',
    `<text data-part="percent" x="254" y="103" font-size="15" fill="${CAUSE}" text-anchor="end" font-weight="700">${Math.round(share * 100)}%</text>`,
    n < QUESTIONS.length
      ? text(66, 138, QUESTIONS[n], { size: 15 }) +
        `<rect x="66.75" y="146.75" width="186.5" height="34.5" rx="5" fill="#ffffff" stroke="${SECONDARY}" stroke-width="1.5"/>` +
        `<rect x="66" y="194" width="188" height="36" rx="8" fill="${INK}"/>` +
        text(160, 217, n === QUESTIONS.length - 1 ? 'Finish' : 'Next', {
          size: 15,
          fill: '#ffffff',
          anchor: 'middle',
          bold: true,
        })
      : text(160, 170, 'Your card is ready', { size: 15, anchor: 'middle', bold: true }),
  ].join('');
}

/** The gap, both lines, their dots, and the value at halfway. Nothing before the first answer. */
function lines({ n, value }: FrameState) {
  if (!n) return '';
  const count = QUESTIONS.length;
  const half = count / 2;
  const bar = Array.from({ length: n + 1 }, (_, i) => `${x(i)} ${y(shown(i / count, value))}`).join('L');
  const work = `${x(n)} ${y(n / count)}`;
  const dot = (at: number) =>
    `<circle data-part="dot" cx="${x(at)}" cy="${y(shown(at / count, value))}" r="4" fill="${CAUSE}"/>`;

  let parts =
    `<path data-part="gap" d="M${bar}L${work}Z" fill="${INK}" fill-opacity="0.14"/>` +
    `<path data-part="work" d="M${x(0)} ${y(0)}L${work}" stroke="${INK}" stroke-width="2" fill="none"/>` +
    `<path data-part="bar" d="M${bar}" stroke="${CAUSE}" stroke-width="3" fill="none"/>` +
    dot(n);
  if (n >= half) {
    const dotY = y(shown(0.5, value));
    // Below a low dot, the label would sit on the axis, so it goes above.
    const above = value <= 20;
    parts +=
      dot(half) +
      text(above ? x(half) : x(half) + 8, above ? dotY - 8 : dotY + 16, `${value}%`, {
        fill: CAUSE,
        anchor: above ? 'middle' : 'start',
        bold: true,
      });
  }
  return parts;
}

function chart(state: FrameState) {
  const count = QUESTIONS.length;
  return [
    text(10, 272, 'Questions done'),
    `<text data-part="value" x="${x(count)}" y="272" font-size="17" fill="${INK}" text-anchor="end" font-weight="700">${state.n} of ${count}</text>`,
    text(48, y(1) + 4, '100%', { fill: SECONDARY, anchor: 'end' }),
    text(48, y(0) + 4, '0%', { fill: SECONDARY, anchor: 'end' }),
    `<path d="M${X0} ${y(1)}V${Y0}H${x(count)}" stroke="${SECONDARY}" fill="none"/>`,
    `<path d="M${x(count / 2)} ${Y0}v5" stroke="${SECONDARY}" fill="none"/>`,
    text(x(0), Y0 + 20, 'Start', { fill: SECONDARY, anchor: 'middle' }),
    text(x(count / 2), Y0 + 20, 'Halfway', { fill: SECONDARY, anchor: 'middle' }),
    text(x(count), Y0 + 20, 'End', { fill: SECONDARY, anchor: 'middle' }),
    lines(state),
    text(66, 304, 'Work done', { bold: true }),
    text(66, 322, 'Bar shows', { fill: CAUSE, bold: true }),
  ].join('');
}

export function renderSvg(state: FrameState): string {
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" font-family="'Atkinson Hyperlegible Next', sans-serif">` +
    `<g data-part="app">${app(state)}</g>` +
    `<g data-part="trace">${chart(state)}</g>` +
    `</svg>`
  );
}
