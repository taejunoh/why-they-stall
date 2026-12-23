import type { Demo } from '../types';
import { DURATION_MS, frame } from './frame';
import { renderSvg } from './render';

export const responseTime: Demo = {
  durationMs: DURATION_MS,
  imageLabel: 'Fictional app screen above a timeline of the time after the tap',
  note: "Illustration, not evidence. The line shows time, not how people feel. Some people may tap again while they wait; we don't show when, because that would be a guess. The 3-second maximum only keeps the demo short.",
  cause: {
    label: 'Time until the screen responds',
    min: 0,
    max: 3,
    step: 0.1,
    initial: 2,
    format: (value) => `${value.toFixed(1)} s`,
    speak: (value) => `${value.toFixed(1)} seconds`,
  },
  stills: [
    { t: 1300, value: 0.1, caption: 'The result appears 0.1 seconds after the tap.' },
    {
      t: 2300,
      value: 2,
      caption: 'Same tap, longer delay. After 1.3 seconds, the screen still looks the same.',
    },
    {
      t: 4500,
      value: 2,
      caption: 'The result appears 2.0 seconds after the tap. Only the delay changed.',
    },
  ],
  describe(value) {
    if (Math.round(value * 1000) === 0) return 'The reservation appears at the moment of the tap.';
    return `The reservation appears ${value.toFixed(1)} seconds after the tap. Until then, the screen looks the same as before.`;
  },
  onChange: () => ({ showAt: DURATION_MS, playFrom: 800 }),
  svg: (t, value) => renderSvg(frame(t, value)),
};
