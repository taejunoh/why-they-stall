import { CAUSE, HAIRLINE, INK, phone, SECONDARY, screen, text, wrap } from '../draw';
import { LAST, ROUTINE, type FrameState } from './frame';

export const HEIGHT = 428;

/** No dark layer and a white button, so that a dialog arriving stays under the flash-area limit. */
function dialog([title, fee, repair]: string[]) {
  return (
    `<g data-part="dialog">` +
    `<rect x="62" y="106" width="196" height="130" rx="12" fill="#ffffff" stroke="${INK}" stroke-width="1.5"/>` +
    text(78, 131, title, { size: 15, bold: true }) +
    text(78, 156, fee, { size: 14 }) +
    text(78, 178, repair, { size: 14 }) +
    `<rect x="78" y="193" width="164" height="30" rx="8" fill="#ffffff" stroke="${SECONDARY}" stroke-width="1.5"/>` +
    text(160, 213, 'OK', { size: 14, anchor: 'middle', bold: true }) +
    `</g>`
  );
}

function app({ dialog: shown }: FrameState) {
  return phone(
    screen('Returns', '', []) +
      `<rect x="66" y="96" width="188" height="150" rx="8" fill="#ffffff" stroke="${HAIRLINE}"/>` +
      text(160, 175, 'Scan the next tool', { fill: SECONDARY, anchor: 'middle' }) +
      (shown ? dialog(shown === 'changed' ? LAST : ROUTINE) : ''),
  );
}

/** Three lines for the heading and two lines of text. The third is thick when it differs. */
function tile(i: number, kind: 'waiting' | 'routine' | 'changed') {
  const x = 10 + 42 * (i % 7);
  const y = 300 + 32 * Math.floor(i / 7);
  const color = { waiting: HAIRLINE, routine: CAUSE, changed: INK }[kind];
  const line = (dy: number, length: number, width: number) =>
    `<path d="M${x + 6} ${y + dy}h${length}" stroke="${color}" stroke-width="${width}" fill="none"/>`;
  const lines =
    kind === 'waiting'
      ? ''
      : line(7, 16, 1.5) + line(13, 20, 1.5) + (kind === 'changed' ? line(20, 26, 5) : line(19, 26, 1.5));
  return (
    `<g data-tile="${kind}">` +
    `<rect x="${x}" y="${y}" width="38" height="26" rx="4" fill="#ffffff" stroke="${color}" stroke-width="1.5"/>` +
    lines +
    `</g>`
  );
}

function trace({ before, drawn }: FrameState) {
  const value = (part: string, ty: number, content: number, fill: string) =>
    `<text data-part="${part}" x="300" y="${ty}" font-size="17" fill="${fill}" text-anchor="end" font-weight="700">${content}</text>`;
  const differing = LAST.filter((line, i) => line !== ROUTINE[i]).length;

  return [
    text(10, 288, 'Same-looking dialogs before'),
    value('before', 288, before, CAUSE),
    ...Array.from({ length: before + 1 }, (_, i) =>
      tile(i, i >= drawn ? 'waiting' : i < before ? 'routine' : 'changed'),
    ),
    text(10, 415, 'Lines that differ in the last one'),
    value('differing', 415, differing, INK),
  ].join('');
}

export function renderSvg(state: FrameState): string {
  return wrap(`<g data-part="app">${app(state)}</g><g data-part="trace">${trace(state)}</g>`, HEIGHT);
}
