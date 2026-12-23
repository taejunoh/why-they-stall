import { describe, expect, it } from 'vitest';
import { tappable } from '../../src/demos/tappable';
import { frame, LINES } from '../../src/demos/tappable/frame';

const { svg, describe: explain, stills } = tappable;
const CAUSE = '#1746c7';
const values = [0, 1, 2];
const times = [0, 599, 1500, 3000];

const lines = (s: string) => [...s.matchAll(/<g data-line="([^"]+)">(.*?)<\/g>/g)];
const alike = (s: string) => s.match(/data-part="alike"[^>]*>([^<]+)</)![1];

describe('purity', () => {
  it('draws the same scene whatever order the values are visited in', () => {
    const inOrder = new Map(values.map((v) => [v, svg(0, v)]));
    for (const v of [2, 0, 1]) expect(svg(0, v)).toBe(inOrder.get(v));
  });
});

describe('no playback', () => {
  it('has no duration and ignores t', () => {
    expect(tappable.durationMs).toBe(0);
    for (const v of values) {
      expect(tappable.onChange(v)).toEqual({ showAt: 0, playFrom: 0 });
      for (const t of times) expect(svg(t, v)).toBe(svg(0, v));
    }
  });
});

describe('one cause', () => {
  it('differs only in the edge rect, the edge name and the count', () => {
    const strip = (s: string) =>
      s
        .replace(/<rect data-part="edge"[^>]*>/, '')
        .replace(/(<text data-part="edge-name"[^>]*>)[^<]*/, '$1E')
        .replace(/(<text data-part="alike"[^>]*>)[^<]*/, '$1N');
    expect(new Set(values.map((v) => strip(svg(0, v)))).size).toBe(1);
  });
});

describe('same text', () => {
  it('sets all five lines alike at every value', () => {
    for (const v of values) {
      const styles = lines(svg(0, v)).map(([, , body]) =>
        body.match(/<text [^>]*>/)![0].replace(/ y="[^"]*"/, ''),
      );
      expect(styles).toHaveLength(5);
      expect(new Set(styles).size).toBe(1);
    }
  });
});

describe('count', () => {
  it('is 4, 0 and 0, matching the data', () => {
    expect(values.map((v) => alike(svg(0, v)))).toEqual(['4', '0', '0']);
    for (const v of values) {
      const data = frame(v).lines;
      const edge = data.find((line) => line.control)!.edge;
      expect(alike(svg(0, v))).toBe(String(data.filter((l) => !l.control && l.edge === edge).length));
    }
    expect(LINES.filter((line) => line.control).map((line) => line.name)).toEqual(['Renewal']);
  });
});

describe('one edge', () => {
  it('draws none at 0 and one behind "Renewal" at 1 and 2', () => {
    expect(values.map((v) => svg(0, v).split('data-part="edge"').length - 1)).toEqual([0, 1, 1]);
    for (const v of [1, 2]) {
      const [, , body] = lines(svg(0, v)).find(([, name]) => name === 'Renewal')!;
      expect(body).toMatch(/^<rect data-part="edge"[^>]*\/><text [^>]*>Renewal<\/text>$/);
    }
  });
});

describe('color', () => {
  it('uses blue only on the edge and its name, and no other colors', () => {
    const allowed = ['#17201c', '#55605a', '#d5dad7', '#1746c7', '#ffffff'];
    for (const v of values) {
      const s = svg(0, v);
      for (const [color] of s.matchAll(/#[0-9a-f]{6}/gi)) expect(allowed).toContain(color);
      const names = [...s.matchAll(new RegExp(`<[^>]*${CAUSE}[^>]*>`, 'g'))].map(
        ([tag]) => tag.match(/data-part="([^"]*)"/)![1],
      );
      expect(names).toEqual(v === 0 ? ['edge-name'] : ['edge', 'edge-name']);
    }
  });
});

describe('copy', () => {
  it('has no digits and says nothing about people', () => {
    for (const line of [...values.map(explain), ...stills.map((still) => still.caption)]) {
      expect(line).not.toMatch(/\d|miss|find|people|tap|%/i);
    }
  });

  it('matches the stills in the spec', () => {
    expect(stills.map(({ t, value }) => [t, value])).toEqual([
      [0, 0],
      [0, 1],
      [0, 2],
    ]);
  });
});

describe('boundaries', () => {
  it('draws out-of-range values as the nearest end', () => {
    expect(svg(0, -1)).toBe(svg(0, 0));
    expect(svg(0, 3)).toBe(svg(0, 2));
    expect(tappable.cause.format(-1)).toBe('None');
    expect(tappable.cause.speak(3)).toBe('Fill');
    expect(explain(3)).toBe(explain(2));
  });
});
