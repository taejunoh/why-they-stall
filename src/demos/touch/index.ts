import type { Demo } from '../types';
import { DURATION_MS, frame, height, HEIGHTS, missShare, percent, STUDY_MISSES } from './frame';
import { renderSvg } from './render';

export const touch: Demo = {
  durationMs: DURATION_MS,
  imageLabel: 'Fictional app button beside a curve of where taps land, above bars of the misses at each height',
  note: 'Illustration, not evidence. We invented the app. The curve is a model fitted to one 2020 study, in which 12 seated students tapped bars with an index finger. We center it on the button and give it a perfectly regular shape. The study tested 2, 4, 6, 8, and 10 mm; other heights appear only while the button moves. Other conditions give other numbers. In a 2006 study of standing people using a thumb, errors stopped falling reliably only from about 9.6 mm.',
  cause: {
    label: 'Button height',
    min: 2,
    max: 10,
    step: 2,
    initial: 4,
    format: (value) => `${value} mm`,
    speak: (value) => `${value} millimeters`,
  },
  stills: [
    { t: 0, value: 4, caption: 'At 10 mm high, almost all of the curve lies on the button.' },
    {
      t: DURATION_MS,
      value: 4,
      caption: 'At 4 mm, the curve is only a little narrower. The ink shows the misses: 7% in the model.',
    },
    { t: DURATION_MS, value: 2, caption: "At 2 mm, a third of the model's taps miss the button." },
  ],
  describe(value) {
    const h = height(value);
    return `At ${h} mm, the model puts ${percent(missShare(h))} of taps outside the button. In the study behind it, ${STUDY_MISSES[HEIGHTS.indexOf(h)]} missed.`;
  },
  onChange: () => ({ showAt: DURATION_MS, playFrom: 0 }),
  svg: (t, value) => renderSvg(frame(t, value)),
};
