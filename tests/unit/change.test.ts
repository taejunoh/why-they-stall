import { describe, expect, it } from 'vitest';
import { change } from '../../src/demos/change';
import { BLANKS_MS, CHANGE_MS, ROWS } from '../../src/demos/change/frame';
import { laneX } from '../../src/demos/lanes';

const { svg } = change;
const values = [0, 1, 2];
const names = ROWS.map((row) => row.name);
const times = Array.from({ length: 201 }, (_, i) => i * 25);

const appGroup = (s: string) => s.slice(s.indexOf('<g data-part="app">'), s.indexOf('<g data-part="trace">'));
const isBlank = (s: string) => !appGroup(s).includes('data-part="screen"');
const count = (s: string) => s.match(/data-part="value"[^>]*>([^<]+)</)![1];
const row = (s: string, name: string) => appGroup(s).match(new RegExp(`<g data-row="${name}".*?</g>`))?.[0];
const lane = (s: string, name: string) => s.match(new RegExp(`<g data-lane="${name}">.*?</g>`))![0];
const lineEnds = (s: string) => [...s.matchAll(/data-span="shown" d="M[\d.]+ [\d.]+H([\d.]+)"/g)].map((m) => Number(m[1]));

describe('purity', () => {
  it('draws the same scene whatever order (t, value) is visited in', () => {
    const pairs = [0, 1999, 2000, 2099, 2100, 2499, 2500, 4000, 5000].flatMap((t) =>
      values.map((v) => [t, v] as const),
    );
    const inOrder = new Map(pairs.map(([t, v]) => [`${t}:${v}`, svg(t, v)]));
    // Fixed permutation: 37 is coprime with the number of pairs.
    const shuffled = pairs.map((_, i) => pairs[(i * 37 + 11) % pairs.length]);
    for (const [t, v] of shuffled) expect(svg(t, v)).toBe(inOrder.get(`${t}:${v}`));
  });
});

describe('boundaries', () => {
  it.each(values)('blanks and returns on time at position %i', (value) => {
    const b = BLANKS_MS[value];
    expect(row(svg(1999, value), 'Pickup time')).toContain('>5 pm</text>');
    if (b > 0) {
      expect(isBlank(svg(CHANGE_MS, value))).toBe(true);
      expect(isBlank(svg(CHANGE_MS + b - 1, value))).toBe(true);
    }
    expect(row(svg(CHANGE_MS + b, value), 'Pickup time')).toContain('>3 pm</text>');
  });

  it('counts the rows that vanished or changed', () => {
    for (const v of values) expect(count(svg(1999, v))).toBe('0 of 6');
    expect(values.map((v) => count(svg(CHANGE_MS, v)))).toEqual(['1 of 6', '6 of 6', '6 of 6']);
  });
});

describe('one change', () => {
  it('differs between the two screens only in the pickup time', () => {
    for (const name of names) {
      const same = row(svg(0, 2), name) === row(svg(5000, 2), name);
      expect(same).toBe(name !== 'Pickup time');
    }
    expect(appGroup(svg(0, 2)).replace('>5 pm<', '>3 pm<')).toBe(appGroup(svg(5000, 2)));
  });
});

describe('one cause', () => {
  it('draws the same before the change, and the same app after the longest blank', () => {
    for (const t of times) {
      if (t < CHANGE_MS) expect(new Set(values.map((v) => svg(t, v))).size).toBe(1);
      if (t >= 2500) expect(new Set(values.map((v) => appGroup(svg(t, v)))).size).toBe(1);
    }
  });
});

describe('dragging', () => {
  it('shows the same app at every position, never blank', () => {
    const shown = values.map((v) => svg(change.onChange(v).showAt, v));
    expect(new Set(shown.map(appGroup)).size).toBe(1);
    for (const s of shown) expect(isBlank(s)).toBe(false);
    for (const v of values) expect(change.onChange(v)).toEqual({ showAt: 5000, playFrom: 0 });
  });
});

describe('trace matches the app', () => {
  it.each(values)('a line reaches now exactly when its row is on screen at position %i', (value) => {
    for (const t of times) {
      if (t <= 0 || t > 4000 || t === CHANGE_MS || t === CHANGE_MS + BLANKS_MS[value]) continue;
      const s = svg(t, value);
      for (const name of names) {
        expect(lineEnds(lane(s, name)).includes(laneX(t))).toBe(row(s, name) !== undefined);
      }
    }
  });
});

describe('same lanes', () => {
  it.each([1, 2])('draws all six lanes alike after the blank at position %i', (value) => {
    for (const t of times) {
      const s = svg(t, value);
      const shapes = names.map((name, i) =>
        lane(s, name)
          .replace(`data-lane="${name}"`, '')
          .replace(/<text[^>]*>[^<]*<\/text>/, '')
          // Height on the page: the lane's middle, and the top of its mark.
          .replaceAll(` ${336 + 17 * i}H`, ' yH')
          .replaceAll(`y="${330 + 17 * i}"`, 'y="m"'),
      );
      expect(new Set(shapes).size).toBe(1);
    }
  });
});

describe('one blank per play', () => {
  it.each(values)('makes the content disappear at most once at position %i', (value) => {
    let disappearances = 0;
    for (let t = 10; t <= 5000; t += 10) {
      if (isBlank(svg(t, value)) && !isBlank(svg(t - 10, value))) disappearances++;
    }
    expect(disappearances).toBe(value === 0 ? 0 : 1);
  });
});

describe('fills and color', () => {
  it('keeps every app rect white and the blank frame empty', () => {
    for (const t of times) {
      for (const v of values) {
        const app = appGroup(svg(t, v));
        for (const [rect] of app.matchAll(/<rect[^>]*>/g)) expect(rect).toContain('fill="#ffffff"');
        if (isBlank(svg(t, v))) {
          expect(app).toMatch(/^<g data-part="app"><text[^>]*>Fictional app<\/text><rect[^>]*\/><\/g>$/);
        }
      }
    }
  });

  it('uses blue only on the blank label and bar, and no other colors', () => {
    const allowed = ['#17201c', '#55605a', '#d5dad7', '#1746c7', '#ffffff'];
    for (const t of times) {
      for (const v of values) {
        const s = svg(t, v);
        for (const [color] of s.matchAll(/#[0-9a-f]{6}/gi)) expect(allowed).toContain(color);
        for (const [element] of s.matchAll(/<[^>]*#1746c7[^>]*>[^<]*/g)) {
          expect(element).toMatch(/data-part="blank"|>(No blank|0\.1 s blank|0\.5 s blank)$/);
        }
      }
    }
  });
});

describe('copy', () => {
  it('describes what the screen does, not what people see', () => {
    const copy = [...values.map(change.describe), ...change.stills.map((still) => still.caption)];
    for (const line of copy) expect(line).not.toMatch(/miss|notice|blind|%|gaze/i);
  });

  it('shows and speaks the blank', () => {
    expect(values.map(change.cause.format)).toEqual(['None', '0.1 s', '0.5 s']);
    expect(values.map(change.cause.speak)).toEqual(['No blank', '0.1 seconds', '0.5 seconds']);
  });
});
