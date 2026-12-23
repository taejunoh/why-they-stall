import { CAUSE, HAIRLINE, INK, SECONDARY, text, wrap } from '../draw';
import type { Preset } from './frame';

export const HEIGHT = 422;

/** As listed on the screen. */
const OPTIONS = ['Remind me', "Don't remind me"];

function option(name: string, i: number, selected: boolean) {
  const y = 127 + 34 * i;
  const circle = selected
    ? `<circle data-part="option" cx="75" cy="${y}" r="8" fill="#ffffff" stroke="${CAUSE}" stroke-width="2"/>` +
      // The dot means colour is not the only signal.
      `<circle data-part="selected" cx="75" cy="${y}" r="4.5" fill="${CAUSE}"/>`
    : `<circle data-part="option" cx="75" cy="${y}" r="8" fill="#ffffff" stroke="${SECONDARY}" stroke-width="1.5"/>`;
  return circle + text(94, y + 5, name, { size: 15 });
}

function app(preset: Preset) {
  return [
    text(160, 14, 'Fictional app', { fill: SECONDARY, anchor: 'middle' }),
    `<rect x="50" y="22" width="220" height="250" rx="22" fill="#ffffff" stroke="${SECONDARY}" stroke-width="1.5"/>`,
    text(66, 45, 'Tool Library', { size: 14, bold: true }),
    `<path d="M51 55h218" stroke="${HAIRLINE}" fill="none"/>`,
    text(66, 79, 'Return reminder', { size: 15, bold: true }),
    text(66, 99, 'The day before a tool is due', { fill: SECONDARY }),
    ...OPTIONS.map((name, i) => option(name, i, preset.selected === i)),
    `<rect x="66" y="192" width="188" height="40" rx="8" fill="${INK}"/>`,
    text(160, 217, 'Save', { size: 15, fill: '#ffffff', anchor: 'middle', bold: true }),
    text(160, 256, preset.result, { size: 15, anchor: 'middle', bold: true }),
  ].join('');
}

function trace(preset: Preset) {
  const value = (part: string, ty: number, content: string, size: number, fill = INK) =>
    `<text data-part="${part}" x="300" y="${ty}" font-size="${size}" fill="${fill}" text-anchor="end" font-weight="700">${content}</text>`;

  return [
    text(10, 303, 'Preset answer'),
    value('preset', 303, preset.name, 17, CAUSE),
    `<path d="M10 315H300M10 348H300M10 381H300" stroke="${HAIRLINE}" fill="none"/>`,
    text(10, 336, 'Option tapped'),
    value('option-tapped', 336, 'No', 15),
    text(10, 369, 'Save tapped'),
    value('save-tapped', 369, 'Yes', 15),
    text(10, 402, 'Recorded'),
    value('recorded', 402, preset.record, 17),
  ].join('');
}

export function renderSvg(preset: Preset): string {
  return wrap(`<g data-part="app">${app(preset)}</g><g data-part="trace">${trace(preset)}</g>`, HEIGHT);
}
