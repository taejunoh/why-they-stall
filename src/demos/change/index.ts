import type { Demo } from '../types';
import { DURATION_MS, frame, position } from './frame';
import { renderSvg } from './render';

const LABELS = ['None', '0.1 s', '0.5 s'];
const SPOKEN = ['No blank', '0.1 seconds', '0.5 seconds'];

const blanked = (seconds: string) =>
  `The screen goes blank for ${seconds} seconds, then returns with the pickup time changed from 5 pm to 3 pm. All six rows vanish, and only that one comes back different.`;

const DESCRIPTIONS = [
  'The pickup time changes from 5 pm to 3 pm while the other five rows stay still. One row of six changes.',
  blanked('0.1'),
  blanked('0.5'),
];

export const change: Demo = {
  durationMs: DURATION_MS,
  imageLabel: 'Fictional pickup screen above a chart of when each of its six rows vanishes or changes',
  note: 'Illustration, not evidence. We invented the screen and the change. You may see it easily, because we told you where to look. The marks show what the drawing does, not what people notice. The settings with no blank and with 0.5 seconds are like two conditions in the web study below. The 0.1-second setting falls between them, and we found no interface test of it. The blank is white and happens once each time the demo plays.',
  cause: {
    label: 'Blank before the new screen',
    min: 0,
    max: 2,
    step: 1,
    initial: 2,
    format: (value) => LABELS[position(value)],
    speak: (value) => SPOKEN[position(value)],
  },
  stills: [
    { t: DURATION_MS, value: 0, caption: 'No blank. The pickup time changes from 5 pm to 3 pm, and the other five rows stay still.' },
    { t: 2300, value: 2, caption: 'A 0.5-second blank. All six rows vanish at the same moment.' },
    { t: DURATION_MS, value: 2, caption: 'All six rows are back, and pickup is now 3 pm. Nothing on the screen says which row is different.' },
  ],
  describe: (value) => DESCRIPTIONS[position(value)],
  // The end looks the same at every position, so dragging never blanks the screen.
  onChange: () => ({ showAt: DURATION_MS, playFrom: 0 }),
  svg: (t, value) => renderSvg(frame(t, value)),
};
