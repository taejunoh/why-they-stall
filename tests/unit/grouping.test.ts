import { describe, expect, it } from 'vitest';
import { grouping } from '../../src/demos/grouping';
import { DATES, LABELS } from '../../src/demos/grouping/render';

const { svg, cause, describe: explain, stills } = grouping;
const CAUSE = '#1746c7';
const values = Array.from({ length: 15 }, (_, i) => i + 5);
const times = [0, 1400, 2100, 4500];

const appGroup = (s: string) =>
  s.slice(s.indexOf('<g data-part="app">'), s.indexOf('<g data-part="trace">'));
const traceGroup = (s: string) => s.slice(s.indexOf('<g data-part="trace">'));
const element = (s: string, content: string) => s.match(new RegExp(`<text [^>]*>${content}<`))![0];
const attr = (tag: string, name: string) => tag.match(new RegExp(` ${name}="([^"]*)"`))![1];
const textY = (s: string, content: string) => Number(attr(element(appGroup(s), content), 'y'));
/** The gap below the first label, as drawn. 89 + 44 - 10 is its y with no gap. */
const gap = (s: string) => Math.round((123 - textY(s, LABELS[0])) * 100) / 100;
const dates = (s: string) => DATES.map((date) => element(appGroup(s), date));

describe('purity', () => {
  it('draws the same scene whatever order the values are visited in', () => {
    const inOrder = new Map(values.map((v) => [v, svg(0, v)]));
    // Fixed permutation: 7 is coprime with the number of values.
    const shuffled = values.map((_, i) => values[(i * 7 + 3) % values.length]);
    expect(new Set(shuffled).size).toBe(values.length);
    for (const v of shuffled) expect(svg(0, v)).toBe(inOrder.get(v));
  });
});

describe('no playback', () => {
  it('has no duration and nothing to replay', () => {
    expect(grouping.durationMs).toBe(0);
    for (const v of values) expect(grouping.onChange(v)).toEqual({ showAt: 0, playFrom: 0 });
  });

  it.each(values)('ignores t and draws the gap %i', (v) => {
    expect(gap(svg(0, v))).toBe(v);
    for (const t of times) expect(svg(t, v)).toBe(svg(0, v));
  });
});

describe('geometry', () => {
  it('keeps the gap below plus the gap above at 24, at every value', () => {
    for (const v of values) {
      for (const t of times) {
        const s = svg(t, v);
        LABELS.forEach((label, i) => {
          const above = textY(s, label) - 10 - textY(s, DATES[i]);
          const below = textY(s, DATES[i + 1]) - 10 - textY(s, label);
          expect(above + below).toBeCloseTo(24, 5);
        });
      }
    }
  });

  it('never moves a date', () => {
    const first = dates(svg(0, 5));
    for (const v of values) for (const t of times) expect(dates(svg(t, v))).toEqual(first);
  });

  it('draws the chart from the same gap as the labels', () => {
    for (const v of values) {
      for (const t of times) {
        const s = svg(t, v);
        const cx = Number(attr(s.match(/<circle data-part="own-dot"[^>]*>/)![0], 'cx'));
        expect(((cx - 40) * 14) / 240 + 5).toBeCloseTo(gap(s), 2);
        const own = Number(s.match(/data-part="own" [^>]*>(\d+)</)![1]);
        const above = Number(s.match(/data-part="above" [^>]*>(\d+)</)![1]);
        expect(own).toBe(Math.round(gap(s)));
        expect(own + above).toBe(24);
      }
    }
  });

  it('draws out-of-range values as the nearest end', () => {
    for (const t of times) {
      expect(svg(t, 4)).toBe(svg(t, 5));
      expect(svg(t, 20)).toBe(svg(t, 19));
    }
  });
});

describe('no extra cues', () => {
  it('draws labels and dates alike', () => {
    const app = appGroup(svg(0, 5));
    const looks = [...LABELS, ...DATES].map((content) =>
      ['x', 'font-size', 'fill', 'font-weight'].map((name) => attr(element(app, content), name)).join(),
    );
    expect(new Set(looks).size).toBe(1);
  });

  it('has no letter that drops below the line', () => {
    for (const content of [...LABELS, ...DATES]) expect(content).not.toMatch(/[gjpqy]/);
  });

  it('uses blue only for the own-date gap in the chart', () => {
    const s = svg(0, 7);
    expect(appGroup(s)).not.toContain(CAUSE);
    const blue = traceGroup(s).match(new RegExp(`<[^>]*${CAUSE}[^>]*>`, 'g'))!;
    expect(blue.map((tag) => attr(tag, 'data-part'))).toEqual(['own-swatch', 'own', 'own-line', 'own-dot']);
  });
});

describe('copy', () => {
  it('never judges the reader or gives a percentage', () => {
    const copy = [
      ...values.flatMap((v) => [explain(v), cause.speak(v)]),
      ...stills.map((still) => still.caption),
    ];
    for (const line of copy) expect(line).not.toMatch(/wrong|mistake|confus|clear|%/i);
  });

  it('matches the stills in the spec', () => {
    expect(stills.map(({ t, value }) => [t, value])).toEqual([
      [0, 5],
      [0, 12],
      [0, 19],
    ]);
  });
});
