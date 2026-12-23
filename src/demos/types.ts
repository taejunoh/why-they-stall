export interface Demo {
  /** 0 means no playback: the slider is the only control and `svg` ignores `t`. */
  durationMs: number;
  /** Accessible name of the drawing, on the stage and on the stills. */
  imageLabel: string;
  note: string;
  cause: {
    label: string;
    min: number;
    max: number;
    step: number;
    initial: number;
    /** The value as shown next to the slider. */
    format(value: number): string;
    /** The value as read by a screen reader. */
    speak(value: number): string;
  };
  stills: { t: number; value: number; caption: string }[];
  describe(value: number): string;
  /** After a slider change: what to show while dragging, and where to replay from. */
  onChange(value: number): { showAt: number; playFrom: number };
  /** Pure: the same `(t, value)` always gives the same drawing. */
  svg(t: number, value: number): string;
}
