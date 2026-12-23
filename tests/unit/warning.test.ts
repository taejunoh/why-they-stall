import { describe, expect, it } from 'vitest';
import { warning } from '../../src/demos/warning';

const { svg } = warning;
const values = [0, 1, 2];
const times = Array.from({ length: 501 }, (_, i) => i * 10);
/** Every different drawing over all times and values. Most moments repeat one, so check each once. */
const drawings = [...new Set(times.flatMap((t) => values.map((v) => svg(t, v))))];

const appGroup = (s: string) => s.slice(s.indexOf('<g data-part="app">'), s.indexOf('<g data-part="trace">'));
const dialog = (s: string) => appGroup(s).match(/<g data-part="dialog">.*?<\/g>/)?.[0];
const shown = (s: string) => {
  const d = dialog(s);
  return d === undefined ? 'none' : d.includes('Repair needed: Yes') ? 'changed' : 'routine';
};
const tiles = (s: string) => [...s.matchAll(/data-tile="([^"]+)"/g)].map((m) => m[1]);
const drawn = (s: string) => tiles(s).filter((kind) => kind !== 'waiting').length;
const differing = (s: string) => s.match(/data-part="differing"[^>]*>([^<]+)</)![1];
const changes = (value: number) =>
  times.slice(1).filter((t) => svg(t, value) !== svg(t - 10, value));

describe('purity', () => {
  it('draws the same scene whatever order (t, value) is visited in', () => {
    const pairs = [0, 399, 400, 1199, 1200, 1600, 3000, 4000, 5000].flatMap((t) =>
      values.map((v) => [t, v] as const),
    );
    const inOrder = new Map(pairs.map(([t, v]) => [`${t}:${v}`, svg(t, v)]));
    // Fixed permutation: 37 is coprime with the number of pairs.
    const shuffled = pairs.map((_, i) => pairs[(i * 37 + 11) % pairs.length]);
    expect(new Set(shuffled).size).toBe(pairs.length);
    for (const [t, v] of shuffled) expect(svg(t, v)).toBe(inOrder.get(`${t}:${v}`));
  });
});

describe('boundaries', () => {
  it('brings and removes each dialog on time', () => {
    const at = (t: number, v: number) => shown(svg(t, v));
    expect([399, 400, 1199, 1200, 1599, 4000, 5000].map((t) => at(t, 2))).toEqual(
      ['none', 'routine', 'routine', 'none', 'none', 'changed', 'changed'],
    );
    expect(at(1599, 0)).toBe('none');
    expect(at(1600, 0)).toBe('changed');
  });
});

describe('pace', () => {
  it.each([
    [0, [400, 1200, 1600]],
    [1, [400, 1200, 1600, 2400, 2800, 3600, 4000]],
    [2, [400, 1200, 1600, 2400, 2800, 3600, 4000]],
  ])('changes only at the timeline stops at position %i', (value, stops) => {
    expect(changes(value)).toEqual(stops);
  });

  it.each(values)('changes at most twice in any second at position %i', (value) => {
    const at = changes(value);
    for (const start of at) expect(at.filter((t) => t >= start && t < start + 1000).length).toBeLessThanOrEqual(2);
  });
});

describe('tiles', () => {
  it('starts with 0, 0 and 17 drawn in', () => {
    expect(values.map((v) => drawn(svg(0, v)))).toEqual([0, 0, 17]);
  });

  it('ends with every routine tile and the changed tile last', () => {
    expect(values.map((v) => tiles(svg(5000, v)))).toEqual(
      [1, 3, 20].map((n) => [...Array(n).fill('routine'), 'changed']),
    );
  });
});

describe('one cause', () => {
  it('draws the same app at 3 and 20, and the same app at the end everywhere', () => {
    for (const t of times) expect(appGroup(svg(t, 1))).toBe(appGroup(svg(t, 2)));
    expect(new Set(values.map((v) => appGroup(svg(5000, v)))).size).toBe(1);
  });
});

describe('one difference', () => {
  it('differs between the routine and changed dialogs only in "No" and "Yes"', () => {
    const routine = dialog(svg(400, 2))!;
    expect(routine).toContain('Repair needed: No<');
    expect(routine.replace('Repair needed: No<', 'Repair needed: Yes<')).toBe(dialog(svg(5000, 2)));
    for (const s of drawings) expect(differing(s)).toBe('1');
  });
});

describe('fills and color', () => {
  it('keeps every rect white with no opacity', () => {
    for (const s of drawings) {
      for (const [rect] of s.matchAll(/<rect[^>]*>/g)) expect(rect).toContain('fill="#ffffff"');
      expect(s).not.toContain('opacity');
    }
  });

  it('uses blue only on the count and the routine tiles, and no other colors', () => {
    const allowed = ['#17201c', '#55605a', '#d5dad7', '#1746c7', '#ffffff'];
    for (const s of drawings) {
      for (const [color] of s.matchAll(/#[0-9a-f]{6}/gi)) expect(allowed).toContain(color);
      const rest = s
        .replace(/<g data-tile="routine">.*?<\/g>/g, '')
        .replace(/<text data-part="before"[^>]*>/, '');
      expect(rest).not.toContain('#1746c7');
    }
  });
});

describe('copy', () => {
  it('describes what the screen does, not what people do', () => {
    const copy = [...values.map(warning.describe), ...warning.stills.map((still) => still.caption)];
    for (const line of copy) expect(line).not.toMatch(/miss|notice|ignore|read|people|%/i);
  });

  it('shows and speaks the count', () => {
    expect(values.map(warning.cause.format)).toEqual(['1', '3', '20']);
    expect(values.map(warning.cause.speak)).toEqual(['1 dialog', '3 dialogs', '20 dialogs']);
  });

  it('matches the stills in the spec', () => {
    expect(warning.stills.map(({ t, value }) => [t, value])).toEqual([
      [3000, 2],
      [5000, 2],
      [5000, 0],
    ]);
  });
});

describe('dragging', () => {
  it('shows the end of the timeline and replays from the start', () => {
    for (const v of values) expect(warning.onChange(v)).toEqual({ showAt: 5000, playFrom: 0 });
  });
});

describe('out of range', () => {
  it('draws -1 and 3 as the nearest end', () => {
    for (const t of [0, 1600, 5000]) {
      expect(svg(t, -1)).toBe(svg(t, 0));
      expect(svg(t, 3)).toBe(svg(t, 2));
    }
    expect(warning.cause.format(-1)).toBe('1');
    expect(warning.cause.speak(3)).toBe('20 dialogs');
    expect(warning.describe(3)).toBe(warning.describe(2));
  });
});
