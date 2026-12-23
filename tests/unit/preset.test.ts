import { describe, expect, it } from 'vitest';
import { preset } from '../../src/demos/preset';

const { svg, describe: explain, stills } = preset;
const CAUSE = '#1746c7';
const values = [0, 1, 2];
const times = [0, 599, 1500, 3000];

describe('purity', () => {
  it('draws the same scene whatever order the values are visited in', () => {
    const inOrder = new Map(values.map((v) => [v, svg(0, v)]));
    for (const v of [2, 0, 1]) expect(svg(0, v)).toBe(inOrder.get(v));
  });
});

describe('no playback', () => {
  it('has no duration and nothing to replay', () => {
    expect(preset.durationMs).toBe(0);
    for (const v of values) expect(preset.onChange(v)).toEqual({ showAt: 0, playFrom: 0 });
  });

  it.each(values)('ignores t and shows every fact at value %i', (v) => {
    const s = svg(0, v);
    for (const fact of ['>No</text>', '>Yes</text>', 'y="256"', 'data-part="recorded"']) {
      expect(s).toContain(fact);
    }
    for (const gone of ['overlay', 'finger', 'ring']) expect(s).not.toContain(`data-part="${gone}"`);
    for (const t of times) expect(svg(t, v)).toBe(s);
  });
});

describe('one cause', () => {
  it('differs only in the circles, the preset value and the results', () => {
    const strip = (s: string) =>
      s
        .replace(/<circle data-part="(option|selected)"[^>]*>/g, '')
        .replace(/(<text data-part="preset"[^>]*>)[^<]*/, '$1P')
        .replace(/(<text x="160" y="256"[^>]*>)[^<]*/, '$1R')
        .replace(/(<text data-part="recorded"[^>]*>)[^<]*/, '$1R');
    expect(new Set(values.map((v) => strip(svg(0, v)))).size).toBe(1);
  });

  it('selects one option at 0 and 2, none at 1', () => {
    expect(values.map((v) => svg(0, v).split('data-part="selected"').length - 1)).toEqual([1, 0, 1]);
  });

  it('uses blue only for the selected circle and the preset value', () => {
    for (const v of values) {
      const blue = svg(0, v).match(new RegExp(`<[^>]*${CAUSE}[^>]*>`, 'g'))!;
      const names = blue.map((tag) => tag.match(/data-part="([^"]*)"/)![1]);
      expect(names).toEqual(v === 1 ? ['preset'] : ['option', 'selected', 'preset']);
    }
  });
});

describe('boundaries', () => {
  it('draws out-of-range values as the nearest end', () => {
    expect(svg(0, -1)).toBe(svg(0, 0));
    expect(svg(0, 3)).toBe(svg(0, 2));
    expect(preset.cause.format(-1)).toBe("Don't remind me");
    expect(preset.cause.speak(3)).toBe('Remind me');
  });
});

describe('copy', () => {
  it('has no digits and never blames anyone', () => {
    for (const line of [...values.map(explain), ...stills.map((still) => still.caption)]) {
      expect(line).not.toMatch(/\d|lazy|most|people|%/i);
    }
  });

  it('matches the stills in the spec', () => {
    expect(stills.map(({ t, value }) => [t, value])).toEqual([
      [0, 2],
      [0, 0],
      [0, 1],
    ]);
  });
});
