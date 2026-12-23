import type { Demo } from '../types';
import { EQUAL, frame, MAX, MIN, ownGap, SUM } from './frame';
import { renderSvg } from './render';

export const grouping: Demo = {
  durationMs: 0,
  imageLabel:
    "Fictional app form with labels between dates, above a chart of each label's distance to the date below and the date above",
  note: 'Illustration, not evidence. We invented the form, the dates, and the gap sizes. The two gaps always add up to 24, so moving a label toward one date moves it away from the other. We mark only the point where the gaps are equal, because we found no tested size that is clear enough for everyone. The list is cut off at both ends, because its first or last line would give the pairing away. In this form, each label belongs to the date below it. The demo does not show how people read a form. Judge the spacing after you stop dragging.',
  cause: {
    label: "Label's gap to its own date",
    min: MIN,
    max: MAX,
    step: 1,
    initial: MIN,
    format: (value) => `${ownGap(value)} below, ${SUM - ownGap(value)} above`,
    speak: (value) => `${ownGap(value)} units below, ${SUM - ownGap(value)} units above`,
  },
  stills: [
    { t: 0, value: 5, caption: '5 below, 19 above. Each label is nearer its own date.' },
    {
      t: 0,
      value: 12,
      caption: '12 below, 12 above. The spacing no longer says which date a label belongs to.',
    },
    {
      t: 0,
      value: 19,
      caption: '19 below, 5 above. Each label is nearer the date above. The dates have not moved.',
    },
  ],
  describe(value) {
    const v = ownGap(value);
    if (v === EQUAL) {
      return 'Each label is 12 units from the date below and 12 from the date above. The spacing does not say which one it belongs to.';
    }
    const nearer = v < EQUAL ? 'its own date.' : 'the date above, which is not its own.';
    return `Each label is ${v} units from its own date, below it, and ${SUM - v} from the date above. It is nearer ${nearer}`;
  },
  onChange: () => ({ showAt: 0, playFrom: 0 }),
  svg: (_t, value) => renderSvg(frame(value)),
};
