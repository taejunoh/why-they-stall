import { CAUSE, heading, phone, round, screen, text, wrap } from '../draw';
import { lanes, laneX, type Lane } from '../lanes';
import { CHANGE_MS, ROWS, type FrameState } from './frame';

/** The blank is the frame's own white: nothing else is drawn inside it. */
function app({ gone, updated }: FrameState) {
  if (gone) return phone('');
  const rows = ROWS.map(({ name, before, after }) => ({
    name,
    right: text(254, 18.5, updated ? after : before, { size: 14, anchor: 'end' }),
  }));
  return phone(screen('Pickup details', '', rows));
}

/** The label under the heading, and a bar as long as the blank. */
function cause({ t, blank }: FrameState) {
  if (t < CHANGE_MS) return '';
  const center = round((laneX(CHANGE_MS) + laneX(CHANGE_MS + blank)) / 2);
  const label = blank ? `${blank / 1000} s blank` : 'No blank';
  const end = laneX(Math.min(t, CHANGE_MS + blank));
  return (
    text(center, 314, label, { fill: CAUSE, anchor: 'middle', bold: true }) +
    (end > laneX(CHANGE_MS)
      ? `<path data-part="blank" d="M${laneX(CHANGE_MS)} 321.5H${end}" stroke="${CAUSE}" stroke-width="4" fill="none"/>`
      : '')
  );
}

/** A row is marked if it vanished or changed. */
function lane({ name, before, after }: (typeof ROWS)[number], blank: number): Lane {
  return {
    name,
    spans: blank
      ? [
          { from: 0, to: CHANGE_MS, kind: 'shown' },
          { from: CHANGE_MS + blank, to: Infinity, kind: 'shown' },
        ]
      : [{ from: 0, to: Infinity, kind: 'shown' }],
    marks: blank || before !== after ? [CHANGE_MS] : [],
  };
}

function trace(state: FrameState) {
  const { t, blank } = state;
  const list = ROWS.map((row) => lane(row, blank));
  const count = t >= CHANGE_MS ? list.filter(({ marks }) => marks!.length).length : 0;
  return [
    heading('Rows that vanished or changed', `${count} of ${ROWS.length}`),
    cause(state),
    lanes(list, t),
  ].join('');
}

export function renderSvg(state: FrameState): string {
  return wrap(`<g data-part="app">${app(state)}</g><g data-part="trace">${trace(state)}</g>`);
}
