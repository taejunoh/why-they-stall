import type { Demo } from '../types';
import { differences, DURATION_MS, frame, stepAt } from './frame';
import { renderSvg } from './render';

const DESCRIPTIONS = [
  'Only weight matters. Elm is lightest, so it comes first.',
  'Weight and battery matter. Elm comes first on one, Oak on the other.',
  'Weight, battery, and noise matter. Each puts a different drill first: Elm, Oak, and Ash.',
  'Weight, battery, noise, and wait matter. Each puts a different drill first: Elm, Oak, Ash, and Birch.',
];

export const choice: Demo = {
  durationMs: DURATION_MS,
  imageLabel: "Fictional app list of six drills above a chart of each drill's place in the list",
  note: 'Illustration, not evidence. We invented the drills and chose their numbers so that each difference puts a different drill first. If one drill were best at everything, adding differences would not change first place. Coming first is also a simple stand-in for best: a drill that is second at everything may suit someone better. The demo shows how the list changes, not how people compare drills or when they give up. In the closest study we found, people choosing from six options were not less satisfied when there were more differences.',
  cause: {
    label: 'Differences to weigh',
    min: 1,
    max: 4,
    step: 1,
    initial: 4,
    format: (value) => String(value),
    speak: (value) => `${value} ${value === 1 ? 'difference' : 'differences'}`,
  },
  stills: [
    { t: 5000, value: 1, caption: 'One difference, weight. Elm is lightest, so it comes first.' },
    { t: 5000, value: 2, caption: 'Add battery life. Oak takes first place, and Elm drops to last.' },
    {
      t: 5000,
      value: 4,
      caption: 'Four differences, four drills in first place. It is still the same six drills.',
    },
  ],
  describe: (value) => `${DESCRIPTIONS[differences(value) - 1]} The list has the same six drills.`,
  // Only the newest difference plays.
  onChange(value) {
    const at = stepAt(differences(value));
    return { showAt: at, playFrom: at };
  },
  svg: (t, value) => renderSvg(frame(t, value)),
};
