import { describe, expect, it } from 'vitest';
import { progress } from '../../src/demos/progress';
import { doneAt, shown } from '../../src/demos/progress/frame';

const { svg } = progress;
const values = [10, 20, 30, 40, 50];
const counts = Array.from({ length: 11 }, (_, n) => n);
const times = Array.from({ length: 101 }, (_, i) => i * 50);

const part = (s: string, from: string, to: string) => s.slice(s.indexOf(from), s.indexOf(to));
const appGroup = (s: string) => part(s, '<g data-part="app">', '<g data-part="trace">');
const percent = (s: string) => Number(s.match(/data-part="percent"[^>]*>(\d+)%</)![1]);
const count = (s: string) => Number(s.match(/data-part="value"[^>]*>(\d+) of 10</)![1]);
const fillWidth = (s: string) => Number(s.match(/data-part="fill"[^>]*width="([\d.]+)"/)?.[1] ?? 0);
const line = (s: string, name: string) => s.match(new RegExp(`data-part="${name}" d="([^"]*)"`))?.[1];
const halfLabel = (s: string, v: number) => new RegExp(`fill="#1746c7"[^>]*>${v}%</text><`).test(s.slice(s.indexOf('data-part="trace"')));

describe('purity', () => {
  it('draws the same scene whatever order (t, value) is visited in', () => {
    const pairs = [0, 399, 400, 799, 800, 1200, 2399, 2400, 3300, 4399, 4400, 4700, 5000].flatMap(
      (t) => values.map((v) => [t, v] as const),
    );
    const inOrder = new Map(pairs.map(([t, v]) => [`${t}:${v}`, svg(t, v)]));
    // Fixed permutation: 37 is coprime with the number of pairs.
    const shuffled = pairs.map((_, i) => pairs[(i * 37 + 11) % pairs.length]);
    expect(new Set(shuffled).size).toBe(pairs.length);
    for (const [t, v] of shuffled) expect(svg(t, v)).toBe(inOrder.get(`${t}:${v}`));
  });
});

describe('percentages', () => {
  it('match the table', () => {
    expect(values.map((v) => counts.map((n) => percent(svg(doneAt(n), v))))).toEqual([
      [0, 0, 0, 2, 5, 10, 18, 31, 48, 70, 100],
      [0, 0, 2, 6, 12, 20, 31, 44, 60, 78, 100],
      [0, 2, 6, 12, 20, 30, 41, 54, 68, 83, 100],
      [0, 5, 12, 20, 30, 40, 51, 62, 74, 87, 100],
      [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100],
    ]);
  });

  it.each(values)('shows exactly %i at halfway', (v) => {
    expect(percent(svg(2400, v))).toBe(v);
  });

  it.each(values)('never runs ahead of the work at value %i', (v) => {
    for (const n of counts) expect(shown(n / 10, v)).toBeLessThanOrEqual(n / 10 + 1e-9);
    if (v === 50) for (const n of counts) expect(shown(n / 10, v)).toBeCloseTo(n / 10, 9);
    expect(shown(0, v)).toBe(0);
    expect(shown(1, v)).toBe(1);
  });
});

describe('pace', () => {
  it.each(counts.slice(1))('finishes question %i at its time for every value', (n) => {
    expect(doneAt(n)).toBe(400 + 400 * n);
    for (const v of values) {
      expect(count(svg(doneAt(n) - 1, v))).toBe(n - 1);
      expect(count(svg(doneAt(n), v))).toBe(n);
    }
  });
});

describe('one cause', () => {
  it('changes only the fill width and the percentage in the app', () => {
    const strip = (s: string) =>
      appGroup(s)
        .replace(/(data-part="fill"[^>]*width=")[^"]*/, '$1W')
        .replace(/(data-part="percent"[^>]*>)[^<]*/, '$1P');
    for (const t of times) {
      expect(new Set(values.map((v) => strip(svg(t, v)))).size).toBe(1);
    }
  });

  it.each(values)('draws the same bar in the app and the chart at value %i', (v) => {
    for (const n of counts.slice(1)) {
      const s = svg(doneAt(n), v);
      const y = Number(line(s, 'bar')!.split(' ').at(-1));
      expect((404 - y) / 100).toBeCloseTo(fillWidth(s) / 136, 3);
    }
  });

  it('is static from 4400', () => {
    for (const v of values) expect(svg(4400, v)).toBe(svg(5000, v));
  });
});

describe('chart', () => {
  it('has no lines, gap or dots before the first answer', () => {
    const s = svg(799, 20);
    for (const name of ['gap', 'work', 'bar', 'dot']) expect(s).not.toContain(`data-part="${name}"`);
    expect(s).not.toContain('data-part="fill"');
  });

  it('closes the gap at 50%', () => {
    const points = line(svg(5000, 50), 'bar')!.slice(1).split('L');
    expect(points).toEqual(counts.map((n) => `${56 + 24 * n} ${404 - 10 * n}`));
    expect(line(svg(5000, 50), 'work')).toBe('M56 404L296 304');
  });

  it.each(values)('labels halfway from 2400 at value %i', (v) => {
    expect(halfLabel(svg(2399, v), v)).toBe(false);
    for (const t of [2400, 3600, 5000]) expect(halfLabel(svg(t, v), v)).toBe(true);
  });

  it('uses blue only for what the bar shows', () => {
    for (const v of values) {
      for (const t of times) {
        for (const [tag, content] of svg(t, v).matchAll(/<[^>]*#1746c7[^>]*>([^<]*)/g)) {
          if (tag.startsWith('<text')) expect(content).toMatch(/^(\d+%|Bar shows)$/);
          else if (tag.startsWith('<rect')) expect(tag).toContain('width="136"');
          else expect(tag).toMatch(/data-part="(bar|dot)"/);
        }
      }
    }
  });
});

describe('copy', () => {
  it('describes the bar without claiming what people do', () => {
    for (const v of values.slice(0, 4)) {
      expect(progress.describe(v)).toBe(
        `Halfway through the questions, the bar shows ${v}%. The second half moves it the other ${100 - v}%.`,
      );
    }
    expect(progress.describe(50)).toBe(
      'Halfway through the questions, the bar shows 50%. It matches the work all the way.',
    );
    const copy = [...values.map(progress.describe), ...progress.stills.map((still) => still.caption)];
    for (const text of copy) expect(text).not.toMatch(/quit|leave|give up|motivat/i);
  });

  it('shows and speaks the percentage', () => {
    expect(progress.cause.format(20)).toBe('20%');
    expect(progress.cause.speak(20)).toBe('20 percent');
    expect(progress.onChange(40)).toEqual({ showAt: 2400, playFrom: 0 });
  });
});
