import { CAUSE, heading, phone, screen, SECONDARY, text, wrap } from '../draw';
import { lanes, laneX } from '../lanes';
import { DETAILS, SWITCH_MS, type FrameState } from './frame';

const FIELD = `<rect data-part="field" x="164.5" y="3.5" width="89" height="20" rx="3" fill="#ffffff" stroke="${SECONDARY}"/>`;

function app({ n, switched }: FrameState) {
  const rows = DETAILS.slice(0, n).map(({ name, value }) => ({
    name,
    right: switched ? FIELD : text(254, 18.5, value, { size: 14, fill: CAUSE, anchor: 'end', bold: true }),
  }));
  return phone(
    switched ? screen('Pickup form', 'Step 2 of 2', rows) : screen('Reservation', 'Step 1 of 2', rows),
  );
}

/** Names only: a value here would let the reader look back. */
function trace({ t, n, switched }: FrameState) {
  return [
    heading('Held only in memory', String(switched ? n : 0)),
    text(laneX(0), 314, 'On screen', { fill: SECONDARY }),
    switched ? text(laneX(SWITCH_MS), 314, 'On no screen') : '',
    lanes(
      DETAILS.slice(0, n).map(({ name }) => ({
        name,
        nameFill: CAUSE,
        spans: [
          { from: 0, to: SWITCH_MS, kind: 'shown' as const },
          { from: SWITCH_MS, to: Infinity, kind: 'held' as const },
        ],
      })),
      t,
    ),
  ].join('');
}

export function renderSvg(state: FrameState): string {
  return wrap(`<g data-part="app">${app(state)}</g><g data-part="trace">${trace(state)}</g>`);
}
