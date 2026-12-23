import { describe, expect, it } from 'vitest';
import { choice } from '../../src/demos/choice';
import { DIFFERENCES, DRILLS, ORDERS, stepAt } from '../../src/demos/choice/frame';
import { PLACE_HEIGHT, ROW_HEIGHT } from '../../src/demos/choice/render';

const { svg } = choice;
const values = [1, 2, 3, 4];
const names = DRILLS.map((drill) => drill.name);
const times = Array.from({ length: 101 }, (_, i) => i * 50);

const part = (s: string, from: string, to: string) => s.slice(s.indexOf(from), s.indexOf(to));
const appGroup = (s: string) => part(s, '<g data-part="app">', '<g data-part="trace">');
const header = (s: string) => appGroup(s).match(/y="75" font-size="13"[^>]*>([^<]+)</)![1];
const count = (s: string) => s.match(/data-part="value"[^>]*>([^<]+)</)![1];
const rowY = (s: string, name: string) =>
  Number(s.match(new RegExp(`data-drill="${name}" transform="translate\\(0 ([\\d.]+)\\)`))![1]);
const rows = (s: string) => names.map((name) => rowY(s, name));
const restingRows = (k: number) => names.map((_, i) => 85 + ORDERS[k].indexOf(i) * ROW_HEIGHT);

describe('purity', () => {
  it('draws the same scene whatever order (t, value) is visited in', () => {
    const pairs = [0, 399, 400, 850, 1099, 1100, 1500, 1950, 2600, 3700, 4150, 4399, 5000].flatMap(
      (t) => values.map((v) => [t, v] as const),
    );
    const inOrder = new Map(pairs.map(([t, v]) => [`${t}:${v}`, svg(t, v)]));
    // Fixed permutation: 37 is coprime with the number of pairs.
    const shuffled = pairs.map((_, i) => pairs[(i * 37 + 11) % pairs.length]);
    expect(new Set(shuffled).size).toBe(pairs.length);
    for (const [t, v] of shuffled) expect(svg(t, v)).toBe(inOrder.get(`${t}:${v}`));
  });
});

describe('data', () => {
  it('has no ties in any difference', () => {
    for (const { key } of DIFFERENCES) {
      expect(new Set(DRILLS.map((drill) => drill[key])).size).toBe(DRILLS.length);
    }
  });

  it('orders the drills as the spec says, with four different first drills', () => {
    expect(ORDERS.map((order) => order.map((i) => names[i]))).toEqual([
      ['Ash', 'Birch', 'Cedar', 'Elm', 'Maple', 'Oak'],
      ['Elm', 'Ash', 'Maple', 'Cedar', 'Birch', 'Oak'],
      ['Oak', 'Ash', 'Maple', 'Cedar', 'Birch', 'Elm'],
      ['Ash', 'Maple', 'Elm', 'Cedar', 'Birch', 'Oak'],
      ['Birch', 'Maple', 'Oak', 'Cedar', 'Elm', 'Ash'],
    ]);
    expect(new Set(ORDERS.slice(1).map((order) => order[0])).size).toBe(4);
  });
});

describe('same drills', () => {
  it.each(values)('every frame lists all six drills once at value %i', (value) => {
    for (const t of times) {
      const app = appGroup(svg(t, value));
      for (const name of names) expect(app.split(`>${name}</text>`)).toHaveLength(2);
    }
  });
});

describe('boundaries', () => {
  const headers = ['A to Z', ...DIFFERENCES.map((difference) => difference.header)];
  const cases = values.flatMap((n) => values.filter((k) => k <= n).map((k) => [k, n] as const));

  it.each(cases)('step %i of %i', (k, n) => {
    const at = stepAt(k);
    expect(header(svg(at - 1, n))).toBe(headers[k - 1]);
    expect(header(svg(at, n))).toBe(headers[k]);
    expect(rows(svg(at + 200, n))).toEqual(restingRows(k - 1));
    expect(rows(svg(at + 250, n))).not.toEqual(restingRows(k - 1));
    expect(rows(svg(at + 700, n))).toEqual(restingRows(k));
    expect(count(svg(at + 699, n))).toBe(`${k - 1} of 6`);
    expect(count(svg(at + 700, n))).toBe(`${k} of 6`);
  });
});

describe('one cause', () => {
  it.each([1, 2, 3])('before step k+1, more than %i differences changes nothing', (k) => {
    for (const n of values.filter((v) => v > k)) {
      for (let t = 0; t < stepAt(k + 1); t += 25) expect(svg(t, n)).toBe(svg(t, k));
      expect(svg(stepAt(k + 1) - 1, n)).toBe(svg(stepAt(k + 1) - 1, k));
    }
  });

  it.each(values)('is static from 1300 ms after step %i starts', (n) => {
    const last = svg(5000, n);
    for (let t = stepAt(n) + 1300; t <= 5000; t += 50) expect(svg(t, n)).toBe(last);
    expect(svg(stepAt(n) + 1299, n)).not.toBe(last);
  });
});

describe('trace matches list', () => {
  it.each(values)('each line is where its row is, in the middle of move %i', (k) => {
    if (k === 1) return; // No line moves into the first column.
    const s = svg(stepAt(k) + 450, 4);
    for (const name of names) {
      const d = s.match(new RegExp(`data-line="${name}" d="([^"]*)"`))![1];
      // The last curve is the one into column k; halfway along it, y is the mean of its ends.
      const curves = [...d.matchAll(/H[\d.]+C[\d.]+ ([\d.]+) [\d.]+ ([\d.]+)/g)];
      const [, y0, y1] = curves.at(-1)!;
      const linePlace = ((Number(y0) + Number(y1)) / 2 - 340) / PLACE_HEIGHT;
      expect((rowY(s, name) - 85) / ROW_HEIGHT).toBeCloseTo(linePlace, 5);
    }
  });
});

describe('one difference', () => {
  it('draws one column, one dot, and "1 of 6"', () => {
    const s = svg(5000, 1);
    expect(s.split('data-part="dot"')).toHaveLength(2);
    expect(count(s)).toBe('1 of 6');
    expect(s).toContain('>Weight</text>');
    for (const column of ['Battery', 'Noise', 'Wait']) expect(s).not.toContain(`>${column}</text>`);
  });
});

describe('color', () => {
  it('uses blue only for the header and the column labels', () => {
    const allowed: string[] = DIFFERENCES.flatMap(({ header, column }) => [header, column]);
    for (const t of times) {
      const s = svg(t, 4);
      const blue = [...s.matchAll(/fill="#1746c7"[^>]*>([^<]*)</g)].map((m) => m[1]);
      for (const content of blue) expect(allowed).toContain(content);
      expect(s.split('#1746c7')).toHaveLength(blue.length + 1);
    }
  });
});

describe('copy', () => {
  it('describes what matters without claiming how people react', () => {
    const copy = [...values.map(choice.describe), ...choice.stills.map((still) => still.caption)];
    for (const line of copy) expect(line).not.toMatch(/stall|overwhelm|too many|confus|give up/i);
    for (const v of values) expect(choice.describe(v)).toMatch(/The list has the same six drills\.$/);
  });

  it('shows and speaks the number of differences', () => {
    expect(choice.cause.format(4)).toBe('4');
    expect(choice.cause.speak(1)).toBe('1 difference');
    expect(choice.cause.speak(3)).toBe('3 differences');
  });

  it('replays only the newest difference', () => {
    expect(values.map(choice.onChange)).toEqual(
      [400, 1500, 2600, 3700].map((at) => ({ showAt: at, playFrom: at })),
    );
  });
});
