import { CAUSE, HAIRLINE, INK, phone, screen, text, wrap } from '../draw';
import type { Edge, FrameState } from './frame';

export const HEIGHT = 366;

const lineY = (i: number) => 112 + 33 * i;

/** A box around the line whose baseline is y. */
function box(edge: Edge, y: number) {
  if (edge === 'none') return '';
  const paint =
    edge === 'outline'
      ? `fill="#ffffff" stroke="${CAUSE}" stroke-width="2"`
      : `fill="${CAUSE}" fill-opacity="0.3"`;
  return `<rect data-part="edge" x="66" y="${y - 20}" width="82" height="30" rx="8" ${paint}/>`;
}

function app({ lines }: FrameState) {
  return phone(
    screen('Your loan', '', []) +
      lines
        .map(
          ({ name, edge }, i) =>
            `<g data-line="${name}">` + box(edge, lineY(i)) + text(80, lineY(i), name, { size: 15 }) + `</g>`,
        )
        .join(''),
  );
}

function trace({ name, lines }: FrameState) {
  const control = lines.find((line) => line.control)!;
  const alike = lines.filter((line) => !line.control && line.edge === control.edge).length;
  const value = (part: string, ty: number, content: string | number, fill = INK) =>
    `<text data-part="${part}" x="300" y="${ty}" font-size="17" fill="${fill}" text-anchor="end" font-weight="700">${content}</text>`;

  return [
    text(10, 288, 'Edge around the control'),
    value('edge-name', 288, name, CAUSE),
    `<path d="M10 300H300M10 333H300" stroke="${HAIRLINE}" fill="none"/>`,
    text(10, 321, 'The control'),
    value('control', 321, control.name),
    text(10, 354, 'Plain lines that look the same as the control'),
    value('alike', 354, alike),
  ].join('');
}

export function renderSvg(state: FrameState): string {
  return wrap(`<g data-part="app">${app(state)}</g><g data-part="trace">${trace(state)}</g>`, HEIGHT);
}
