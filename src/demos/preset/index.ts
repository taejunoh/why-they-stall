import type { Demo } from '../types';
import { preset as at } from './frame';
import { renderSvg } from './render';

export const preset: Demo = {
  durationMs: 0,
  imageLabel: 'Fictional app reminder setting above a list of what was tapped and what was recorded',
  note: 'Illustration, not evidence. We invented the app and the person who skips the options. This shows what happens if someone taps Save without choosing. It does not show how many people do. Asking for a choice when nothing is preset is how we built this app; another app might save a blank answer.',
  cause: {
    label: 'Preset answer',
    min: 0,
    max: 2,
    step: 1,
    initial: 2,
    format: (value) => at(value).name,
    speak: (value) => at(value).name,
  },
  stills: [
    { t: 0, value: 2, caption: '"Remind me" is preset. One tap on Save records "Reminder on."' },
    { t: 0, value: 0, caption: '"Don\'t remind me" is preset. The same tap records "Reminder off."' },
    {
      t: 0,
      value: 1,
      caption: 'Nothing is preset. The same tap records nothing, and the app asks for a choice.',
    },
  ],
  describe(value) {
    const { name, selected, record } = at(value);
    if (selected < 0) {
      return 'Neither option is selected at the start. Save is tapped and no option is, so the app records nothing and asks for a choice.';
    }
    return `"${name}" is selected at the start. Save is tapped and no option is, so the app records "${record}."`;
  },
  onChange: () => ({ showAt: 0, playFrom: 0 }),
  svg: (_t, value) => renderSvg(at(value)),
};
