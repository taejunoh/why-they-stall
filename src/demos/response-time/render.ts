import { TOUCH, type FrameState } from './frame';

const INK = '#17201c';
const SECONDARY = '#55605a';
const HAIRLINE = '#d5dad7';
const TINT = '#f0f3f1';
const CAUSE = '#1746c7';

export const WIDTH = 320;
export const HEIGHT = 452;

// Trace geometry
const X0 = 30;
const X1 = 290;
const MAX_MS = 3000;
const AXIS_Y = 378;

const x = (ms: number) => Math.round((X0 + (ms / MAX_MS) * (X1 - X0)) * 100) / 100;

function text(
  tx: number,
  ty: number,
  content: string,
  { size = 13, fill = INK, anchor = 'start', bold = false } = {},
) {
  return `<text x="${tx}" y="${ty}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" font-weight="${bold ? 700 : 400}">${content}</text>`;
}

function drill() {
  return [
    `<rect x="76" y="66" width="168" height="104" rx="6" fill="${TINT}"/>`,
    // bit and chuck
    `<path d="M96 101h24" stroke="${INK}" stroke-width="3" fill="none"/>`,
    `<path d="M120 94l16-5v24l-16-5z" fill="${SECONDARY}"/>`,
    // motor body
    `<path d="M136 84h62a14 14 0 0 1 14 14v6a14 14 0 0 1-14 14h-62z" fill="${INK}"/>`,
    `<path d="M186 92v18M194 92v18" stroke="${TINT}" stroke-width="3" fill="none"/>`,
    // trigger, grip, battery
    `<path d="M172 118l-9 11h10z" fill="${SECONDARY}"/>`,
    `<path d="M176 118h24l-7 30h-24z" fill="${INK}"/>`,
    `<rect x="159" y="146" width="44" height="17" rx="3" fill="${SECONDARY}"/>`,
  ].join('');
}

function app(result: boolean) {
  const button = result
    ? `<rect x="76.75" y="228.75" width="166.5" height="38.5" rx="7" fill="#ffffff" stroke="${INK}" stroke-width="1.5"/>` +
      text(160, 253, 'Reserved', { size: 15, anchor: 'middle', bold: true }) +
      text(160, 292, 'Pick up Thursday, 5 pm', { anchor: 'middle' })
    : `<rect x="76" y="228" width="168" height="40" rx="8" fill="${INK}"/>` +
      text(160, 253, 'Reserve', { size: 15, fill: '#ffffff', anchor: 'middle', bold: true });

  return [
    text(160, 14, 'Fictional app', { fill: SECONDARY, anchor: 'middle' }),
    `<rect x="60" y="22" width="200" height="290" rx="22" fill="#ffffff" stroke="${SECONDARY}" stroke-width="1.5"/>`,
    text(76, 46, 'Tool Library', { size: 14, bold: true }),
    `<path d="M61 58h198" stroke="${HAIRLINE}" fill="none"/>`,
    drill(),
    text(76, 193, 'Cordless drill', { size: 18, bold: true }),
    text(76, 213, 'Shelf B4', { fill: SECONDARY }),
    button,
  ].join('');
}

function overlay({ fingertip, ring }: FrameState) {
  const circle = ring
    ? `<circle cx="${TOUCH.x}" cy="${TOUCH.y}" r="21" fill="none" stroke="${SECONDARY}" stroke-width="2.5"/>`
    : '';
  const finger = fingertip
    ? `<circle cx="${fingertip.x}" cy="${fingertip.y}" r="13" fill="#8b948f" fill-opacity="0.55" stroke="${INK}" stroke-width="1.5"/>`
    : '';
  return circle + finger;
}

function trace({ d, tapped, result, lineMs }: FrameState) {
  const parts = [
    `<path d="M${X0} ${AXIS_Y}H${X1}" stroke="${SECONDARY}" fill="none"/>`,
  ];
  for (let s = 0; s <= 3; s++) {
    parts.push(
      `<path d="M${x(s * 1000)} ${AXIS_Y - 4}v8" stroke="${SECONDARY}" fill="none"/>`,
      text(x(s * 1000), AXIS_Y + 48, `${s} s`, { fill: SECONDARY, anchor: 'middle' }),
    );
  }
  parts.push(
    text((X0 + X1) / 2, AXIS_Y + 68, 'Time after the tap', {
      fill: SECONDARY,
      anchor: 'middle',
    }),
  );
  if (tapped) {
    parts.push(
      `<line data-part="line" x1="${X0}" y1="${AXIS_Y}" x2="${x(lineMs)}" y2="${AXIS_Y}" stroke="${CAUSE}" stroke-width="6"/>`,
      text(X0, AXIS_Y - 36, 'No visible response'),
      `<text data-part="value" x="${X1}" y="${AXIS_Y - 36}" font-size="17" fill="${CAUSE}" text-anchor="end" font-weight="700">${(lineMs / 1000).toFixed(1)} s</text>`,
      `<path d="M${X0} ${AXIS_Y - 12}V${AXIS_Y}" stroke="${INK}" stroke-width="2" fill="none"/>`,
      text(X0, AXIS_Y - 16, 'Tap', { anchor: 'middle', bold: true }),
    );
  }
  if (result) {
    parts.push(
      `<g data-part="result" transform="translate(${x(d)} ${AXIS_Y})"><path d="M0 0v13" stroke="${INK}" stroke-width="2" fill="none"/>` +
        text(0, 28, 'Result', { anchor: 'middle', bold: true }) +
        `</g>`,
    );
  }
  return parts.join('');
}

export function renderSvg(state: FrameState): string {
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" font-family="'Atkinson Hyperlegible Next', sans-serif">` +
    `<g data-part="app">${app(state.result)}</g>` +
    `<g data-part="overlay">${overlay(state)}</g>` +
    `<g data-part="trace">${trace(state)}</g>` +
    `</svg>`
  );
}
