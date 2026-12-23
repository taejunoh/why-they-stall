import { describe, expect, it } from 'vitest';
import { touch } from '../../src/demos/touch';
import { HEIGHTS, missShare, pathTo, stepAt } from '../../src/demos/touch/frame';
import { CENTER_Y, PX_PER_MM } from '../../src/demos/touch/render';

const { svg } = touch;
const times = Array.from({ length: 91 }, (_, i) => i * 50);
/** Every tested height, and the middle of every step. */
const moments = [0, ...[1, 2, 3, 4].flatMap((i) => [stepAt(i) + 300, stepAt(i) + 600])].flatMap(
  (t) => [2, 10].map((v) => [t, v] as const),
);

const points = (d: string) =>
  [...d.matchAll(/(-?[\d.]+) (-?[\d.]+)/g)].map(([, a, b]) => [Number(a), Number(b)]);
const polygonArea = (p: number[][]) =>
  Math.abs(
    p.reduce((sum, [x, y], i) => {
      const [x2, y2] = p[(i + 1) % p.length];
      return sum + x * y2 - x2 * y;
    }, 0),
  ) / 2;
const areas = (s: string) =>
  [...s.matchAll(/data-area="(\w+)" d="([^"]*)"/g)].map(([, part, d]) => ({
    part,
    points: points(d),
    area: polygonArea(points(d)),
  }));
const button = (s: string) => {
  const [, y, h] = s.match(/data-part="button" x="20" y="([\d.]+)" width="124" height="([\d.]+)"/)!;
  return { top: Number(y), height: Number(h), bottom: Number(y) + Number(h) };
};
const restLabel = (s: string) => s.match(/x="184" y="176.5"[^>]*>(\d+) mm</)?.[1];
const bars = (s: string) => [...s.matchAll(/data-bar="(\d+)"/g)].map((m) => Number(m[1]));

describe('purity', () => {
  it('draws the same scene whatever order (t, value) is visited in', () => {
    const pairs = [0, 499, 500, 800, 1099, 1100, 1400, 2000, 2300, 2900, 3200, 3800, 4500].flatMap(
      (t) => HEIGHTS.map((v) => [t, v] as const),
    );
    const inOrder = new Map(pairs.map(([t, v]) => [`${t}:${v}`, svg(t, v)]));
    // Fixed permutation: 37 is coprime with the number of pairs.
    const shuffled = pairs.map((_, i) => pairs[(i * 37 + 11) % pairs.length]);
    expect(new Set(shuffled).size).toBe(pairs.length);
    for (const [t, v] of shuffled) expect(svg(t, v)).toBe(inOrder.get(`${t}:${v}`));
  });
});

describe('data', () => {
  it('matches the success rates of the model in the paper', () => {
    [66.55, 92.54, 98.35, 99.54, 99.83].forEach((success, i) => {
      expect(Math.abs(100 * (1 - missShare(HEIGHTS[i])) - success)).toBeLessThanOrEqual(0.02);
    });
  });

  it('takes the paths in the spec', () => {
    expect(HEIGHTS.map(pathTo)).toEqual([
      [10, 8, 6, 4, 2],
      [10, 8, 6, 4],
      [10, 8, 6],
      [2, 4, 6, 8],
      [2, 4, 6, 8, 10],
    ]);
    expect(restLabel(svg(0, 6))).toBe('10');
  });
});

describe('curve', () => {
  it.each(moments)('ink equals misses at t = %i, value %i', (t, v) => {
    const s = svg(t, v);
    const parts = areas(s);
    const total = parts.reduce((sum, p) => sum + p.area, 0);
    const ink = parts.filter((p) => p.part === 'tail').reduce((sum, p) => sum + p.area, 0);
    const h = button(s).height / PX_PER_MM;
    expect(Math.abs(ink / total - missShare(h))).toBeLessThan(0.003);
    // The same total area at every height, so the curve is not scaled to a fixed peak.
    const first = areas(svg(0, 2)).reduce((sum, p) => sum + p.area, 0);
    expect(Math.abs(total / first - 1)).toBeLessThan(0.005);
  });

  it.each(moments)('shares one scale at t = %i, value %i', (t, v) => {
    const s = svg(t, v);
    const { top, bottom } = button(s);
    const [, g0, g1] = s.match(/data-part="guides" d="M145 ([\d.]+)H312M145 ([\d.]+)H312"/)!;
    const [, upper, lower] = areas(s);
    expect(Number(g0)).toBe(top);
    expect(Number(g1)).toBeCloseTo(bottom, 1);
    expect(upper.points.at(-1)![1]).toBeGreaterThan(CENTER_Y - 6.5 * PX_PER_MM - 1);
    expect(Math.max(...upper.points.map((p) => p[1]))).toBe(top);
    expect(Math.min(...lower.points.map((p) => p[1]))).toBeCloseTo(bottom, 1);
  });
});

describe('boundaries', () => {
  const cases = HEIGHTS.flatMap((v) => pathTo(v).slice(1).map((_, i) => [i + 1, v] as const));

  it.each(cases)('step %i at value %i', (i, v) => {
    const path = pathTo(v);
    const before = svg(stepAt(i) - 1, v);
    expect(restLabel(before)).toBe(String(path[i - 1]));
    expect(restLabel(svg(stepAt(i), v))).toBeUndefined();
    expect(bars(svg(stepAt(i) + 599, v))).not.toContain(path[i]);
    expect(bars(svg(stepAt(i) + 600, v))).toContain(path[i]);
    expect(restLabel(svg(stepAt(i) + 600, v))).toBe(String(path[i]));
  });

  it.each(HEIGHTS)('shows only tested numbers at value %i', (v) => {
    for (const t of times) {
      for (const [, mm] of svg(t, v).matchAll(/>[^<]*?(\d+(?:\.\d+)?) mm</g)) {
        expect(HEIGHTS).toContain(Number(mm));
      }
    }
  });
});

describe('one cause', () => {
  it.each([
    [2, 4, stepAt(4)],
    [2, 6, stepAt(3)],
    [4, 6, stepAt(3)],
    [8, 10, stepAt(4)],
  ])('values %i and %i draw the same until their paths differ', (a, b, until) => {
    for (let t = 0; t < until; t += 25) expect(svg(t, a)).toBe(svg(t, b));
    expect(svg(until - 1, a)).toBe(svg(until - 1, b));
  });

  it.each(HEIGHTS)('is static at the end at value %i', (v) => {
    expect(svg(4200, v)).toBe(svg(4500, v));
  });
});

describe('drawing', () => {
  it('has no dots', () => {
    for (const t of times) expect(svg(t, 2)).not.toContain('<circle');
  });

  it('uses blue only for the outline, guides, bracket and height labels', () => {
    for (const v of HEIGHTS) {
      for (const t of times) {
        const tags = [...svg(t, v).matchAll(/<[^>]*#1746c7[^>]*>([^<]*)/g)];
        for (const [tag, content] of tags) {
          if (tag.startsWith('<text')) expect(content).toMatch(/^\d+ mm$/);
          else expect(tag).toMatch(/data-part="(button|guides|bracket)"/);
        }
      }
    }
  });

  it('keeps the smallest button and bar to scale', () => {
    expect(button(svg(4500, 2)).height).toBe(26);
    const bar = Number(svg(4500, 10).match(/data-bar="10"[^>]*height="([\d.]+)"/)![1]);
    expect(bar).toBeCloseTo(230 * missShare(10), 2);
  });
});

describe('copy', () => {
  it('describes both the model and the study', () => {
    const line = (h: number, model: string, study: string) =>
      `At ${h} mm, the model puts ${model} of taps outside the button. In the study behind it, ${study} missed.`;
    expect(HEIGHTS.map(touch.describe)).toEqual([
      line(2, '33%', '28%'),
      line(4, '7%', '7%'),
      line(6, '2%', '3%'),
      line(8, '0.5%', '2%'),
      line(10, '0.2%', '0.2%'),
    ]);
    const copy = [...HEIGHTS.map(touch.describe), ...touch.stills.map((still) => still.caption)];
    for (const text of copy) expect(text).not.toMatch(/safe|enough|fat finger|95%/i);
  });

  it('shows and speaks the height', () => {
    expect(touch.cause.format(4)).toBe('4 mm');
    expect(touch.cause.speak(4)).toBe('4 millimeters');
    expect(touch.onChange(8)).toEqual({ showAt: 4500, playFrom: 0 });
  });
});
