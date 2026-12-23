/** By slider value. `selected` is the index of the preselected option, -1 for none. */
export const PRESETS = [
  { name: "Don't remind me", selected: 1, result: 'Reminder off', record: 'Reminder off' },
  { name: 'Neither', selected: -1, result: 'Choose one to save', record: 'Nothing' },
  { name: 'Remind me', selected: 0, result: 'Reminder on', record: 'Reminder on' },
];

export type Preset = (typeof PRESETS)[number];

export const preset = (value: number) =>
  PRESETS[Math.min(PRESETS.length - 1, Math.max(0, Math.round(value)))];
