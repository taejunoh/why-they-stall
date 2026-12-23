import type { Demo } from '../types';
import { EDGES, frame, position } from './frame';
import { renderSvg } from './render';

const DESCRIPTIONS = [
  'Renewal is the control. It has no edge, so all four plain lines look the same as it does.',
  'Renewal is the control. It has an outline, and none of the four plain lines looks the same.',
  'Renewal is the control. It has a light fill, and none of the four plain lines looks the same.',
];

export const tappable: Demo = {
  durationMs: 0,
  imageLabel: 'Fictional loan screen with five short lines, above a list naming the control and counting the plain lines that look the same',
  note: 'Illustration, not evidence. We invented the screen, its five lines, and which one is the control. The count describes the screen, not what anyone notices or does. In the main study below, people used a mouse on mock shop pages with two buttons on each. This is one phone screen with one control. We use blue to point out the edge. The study used a black outline and a gray fill.',
  cause: {
    label: 'Edge around the control',
    min: 0,
    max: 2,
    step: 1,
    initial: 0,
    format: (value) => EDGES[position(value)].name,
    speak: (value) => EDGES[position(value)].spoken,
  },
  stills: [
    { t: 0, value: 0, caption: 'No edge. Renewal is the control, and four plain lines look the same.' },
    { t: 0, value: 1, caption: 'An outline. The words have not changed, and no plain line looks the same.' },
    { t: 0, value: 2, caption: 'A light fill, with no outline. Again, no plain line looks the same.' },
  ],
  describe: (value) => DESCRIPTIONS[position(value)],
  onChange: () => ({ showAt: 0, playFrom: 0 }),
  svg: (_t, value) => renderSvg(frame(value)),
};
