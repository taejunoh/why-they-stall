import type { Demo } from '../types';
import { DURATION_MS, frame, halfway, HALFWAY_AT } from './frame';
import { renderSvg } from './render';

export const progress: Demo = {
  durationMs: DURATION_MS,
  imageLabel: 'Fictional app sign-up form with a progress bar, above a chart of work done and what the bar shows',
  note: "Illustration, not evidence. We invented the form, its ten equal questions, and the way the bar moves. The studies compared a few set patterns, not these five positions. Nobody is shown quitting, because we can't say who would quit, or when. The evidence comes from long web surveys, not sign-up forms.",
  cause: {
    label: 'What the bar shows at halfway',
    min: 10,
    max: 50,
    step: 10,
    initial: 20,
    format: (value) => `${value}%`,
    speak: (value) => `${value} percent`,
  },
  stills: [
    { t: HALFWAY_AT, value: 20, caption: 'Five of ten questions are done. The bar shows 20%.' },
    { t: DURATION_MS, value: 20, caption: 'The last five questions move the bar the other 80%.' },
    {
      t: HALFWAY_AT,
      value: 50,
      caption: 'Here the bar counts the questions. Five of ten are done, and it shows 50%.',
    },
  ],
  describe(value) {
    const v = halfway(value);
    const rest = v === 50 ? 'It matches the work all the way.' : `The second half moves it the other ${100 - v}%.`;
    return `Halfway through the questions, the bar shows ${v}%. ${rest}`;
  },
  // The end of the form looks the same at every value, so show halfway.
  onChange: () => ({ showAt: HALFWAY_AT, playFrom: 0 }),
  svg: (t, value) => renderSvg(frame(t, value)),
};
