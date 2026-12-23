import type { Demo } from '../types';
import { DURATION_MS, frame, position } from './frame';
import { renderSvg } from './render';

const LABELS = ['1', '3', '20'];
const SPOKEN = ['1 dialog', '3 dialogs', '20 dialogs'];

const described = (opening: string, next: string) =>
  `${opening} "Repair needed: No." The next one looks the same, but ${next} "Repair needed: Yes." One line is different.`;

const DESCRIPTIONS = [
  described('One dialog says', 'says'),
  described('Three dialogs in a row say', 'says'),
  described('Twenty dialogs in a row say', 'says'),
];

export const warning: Demo = {
  durationMs: DURATION_MS,
  imageLabel: 'Fictional tool return screen with a dialog on it, above a row of small tiles, one for each dialog in order',
  note: 'Illustration, not evidence. We invented the app, the wording, and the pace, and we show every dialog in the same place. In the main study below, the dialogs appeared at random places, and their status line switched between two routine messages. The drawing takes each dialog away on a timer. It does not show anyone answering one or missing the change. At 20, the drawing starts with 17 dialogs already counted and plays only the last three before the change. The slider has only the three numbers that the study tested. It did not test zero.',
  cause: {
    label: 'Same-looking dialogs before this one',
    min: 0,
    max: 2,
    step: 1,
    initial: 2,
    format: (value) => LABELS[position(value)],
    speak: (value) => SPOKEN[position(value)],
  },
  stills: [
    { t: 3000, value: 2, caption: 'The 20th dialog in a row says "Repair needed: No."' },
    { t: DURATION_MS, value: 2, caption: 'The next dialog looks the same, but now it says "Repair needed: Yes." One line is different.' },
    { t: DURATION_MS, value: 0, caption: 'Here only one dialog came before. The same single line is different.' },
  ],
  describe: (value) => DESCRIPTIONS[position(value)],
  // The app looks the same at the end of every position, so dragging never makes the dialog blink.
  onChange: () => ({ showAt: DURATION_MS, playFrom: 0 }),
  svg: (t, value) => renderSvg(frame(t, value)),
};
