import type { Demo } from '../types';
import { DETAILS, details, DURATION_MS, frame } from './frame';
import { renderSvg } from './render';

const WORDS = ['one', 'two', 'three', 'four', 'five', 'six'];
const HELD = ['the detail is', 'both are', 'all three are', 'all four are', 'all five are', 'all six are'];

const list = new Intl.ListFormat('en-US', { type: 'conjunction' });

export const carryOver: Demo = {
  durationMs: DURATION_MS,
  imageLabel:
    'Fictional app that moves from one screen to the next, above a chart of how long each detail is on no screen',
  note: "Illustration, not evidence. We invented the details, the two screens, and the moment they switch. The first screen can't be opened again here. The fields stay blank. We leave them blank because we can't say which details someone would lose, or when. The lines show how long no screen has shown each detail. They do not measure forgetting. Someone could also write the details down, which the demo leaves out.",
  cause: {
    label: 'Details to carry over',
    min: 1,
    max: 6,
    step: 1,
    initial: 5,
    format: (value) => String(value),
    speak: (value) => `${value} ${value === 1 ? 'detail' : 'details'}`,
  },
  stills: [
    { t: 1000, value: 5, caption: 'The first screen shows five details. Nothing has to be remembered yet.' },
    { t: DURATION_MS, value: 5, caption: 'The next screen asks for all five. In the app, no screen shows them now.' },
    { t: DURATION_MS, value: 1, caption: 'The same two screens with one detail. Only one has to be carried over.' },
  ],
  describe(value) {
    const n = details(value);
    const names = list.format(DETAILS.slice(0, n).map(({ name }) => name.toLowerCase()));
    return `The pickup form asks for ${WORDS[n - 1]} ${n === 1 ? 'detail' : 'details'} from the reservation: ${names}. That screen is gone, so ${HELD[n - 1]} held only in memory.`;
  },
  // Show every field at once while dragging, then replay from 1 s before the switch.
  onChange: () => ({ showAt: DURATION_MS, playFrom: 1000 }),
  svg: (t, value) => renderSvg(frame(t, value)),
};
