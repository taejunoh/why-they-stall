import { describe, expect, it } from 'vitest';
import { responseTime } from '../../src/demos/response-time';
import { frame } from '../../src/demos/response-time/frame';
import { renderSvg } from '../../src/demos/response-time/render';

const values = Array.from({ length: 31 }, (_, i) => Number((i * 0.1).toFixed(1)));
const svg = (t: number, value: number) => renderSvg(frame(t, value));
const appGroup = (s: string) =>
  s.slice(s.indexOf('<g data-part="app">'), s.indexOf('<g data-part="overlay">'));
const hasResult = (s: string) => s.includes('Pick up Thursday, 5 pm');

describe('purity', () => {
  it('draws the same scene whatever order (t, value) is visited in', () => {
    const pairs = [0, 599, 600, 800, 999, 1000, 1119, 1120, 1300, 2999, 3000, 4500].flatMap((t) =>
      [0, 0.1, 1.5, 2, 3].map((v) => [t, v] as const),
    );
    const inOrder = new Map(pairs.map(([t, v]) => [`${t}:${v}`, svg(t, v)]));
    // Fixed permutation: 37 is coprime with the number of pairs.
    const shuffled = pairs.map((_, i) => pairs[(i * 37 + 11) % pairs.length]);
    expect(new Set(shuffled).size).toBe(pairs.length);
    for (const [t, v] of shuffled) expect(svg(t, v)).toBe(inOrder.get(`${t}:${v}`));
  });
});

describe('boundary', () => {
  it.each([0, 100, 2000, 3000])('result at d = %i appears exactly at 1000+d', (d) => {
    expect(hasResult(svg(999 + d, d / 1000))).toBe(false);
    expect(svg(999 + d, d / 1000)).not.toContain('data-part="result"');
    expect(hasResult(svg(1000 + d, d / 1000))).toBe(true);
    expect(svg(1000 + d, d / 1000)).toContain('data-part="result"');
  });
});

describe('silence', () => {
  it.each(values)('the app is unchanged between tap and result at value %s', (value) => {
    const idle = appGroup(svg(0, value));
    expect(idle).toContain('Reserve');
    const d = frame(0, value).d;
    for (let t = 1000; t <= 999 + d; t += 99) expect(appGroup(svg(t, value))).toBe(idle);
    if (d > 0) expect(appGroup(svg(999 + d, value))).toBe(idle);
  });

  it('shows a contact ring until 1120 and no pressed state', () => {
    expect(frame(999, 2).ring).toBe(false);
    expect(frame(1000, 2).ring).toBe(true);
    expect(frame(1119, 2).ring).toBe(true);
    expect(frame(1120, 2).ring).toBe(false);
    expect(appGroup(svg(1000, 2))).toBe(appGroup(svg(0, 2)));
  });
});

describe('no cliff', () => {
  it('differs across all values only in line length, result position and value text', () => {
    const strip = (s: string) =>
      s
        .replace(/(<line data-part="line"[^>]*?x2=")[^"]*"/, '$1L"')
        .replace(/(<g data-part="result" transform="translate\()[^ ]+/, '$1R')
        .replace(/(<text data-part="value"[^>]*>)[^<]*/, '$1V');
    const all = values.map((v) => strip(svg(4500, v)));
    expect(all[0]).toContain('x2="L"');
    expect(all[0]).toContain('translate(R');
    expect(all[0]).toContain('>V</text>');
    expect(new Set(all).size).toBe(1);
  });
});

describe('zero delay', () => {
  it('puts Tap above the axis and Result below it', () => {
    const s = svg(4500, 0);
    const axis = Number(s.match(/<line data-part="line"[^>]*?y1="([\d.]+)"/)![1]);
    const tapY = Number(s.match(/y="([\d.]+)"[^>]*>Tap</)![1]);
    const [, resultAxis] = s.match(/data-part="result" transform="translate\([\d.]+ ([\d.]+)\)/)!;
    const resultY = Number(s.match(/y="([\d.]+)"[^>]*>Result</)![1]);
    expect(tapY).toBeLessThan(axis);
    expect(Number(resultAxis) + resultY).toBeGreaterThan(axis);
  });
});

describe('floats', () => {
  it('turns every 0.1 step into a whole multiple of 100 ms', () => {
    for (let i = 0; i <= 30; i++) {
      expect(frame(0, i * 0.1).d).toBe(i * 100);
      expect(frame(0, values[i]).d).toBe(i * 100);
    }
  });
});

describe('copy', () => {
  it('describes the delay with one decimal', () => {
    expect(responseTime.describe(2)).toBe(
      'The reservation appears 2.0 seconds after the tap. Until then, the screen looks the same as before.',
    );
    expect(responseTime.describe(0)).toBe('The reservation appears at the moment of the tap.');
    for (const v of values) expect(responseTime.describe(v)).not.toMatch(/fast|slow|instant/i);
  });

  it('matches the stills in the spec', () => {
    expect(responseTime.stills.map(({ t, value }) => [t, value])).toEqual([
      [1300, 0.1],
      [2300, 2],
      [4500, 2],
    ]);
    expect(hasResult(svg(1300, 0.1))).toBe(true);
    expect(hasResult(svg(2300, 2))).toBe(false);
    expect(svg(2300, 2)).toContain('>1.3 s</text>');
    expect(hasResult(svg(4500, 2))).toBe(true);
  });
});
