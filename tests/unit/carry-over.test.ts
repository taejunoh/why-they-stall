import { describe, expect, it } from 'vitest';
import { carryOver } from '../../src/demos/carry-over';
import { DETAILS, SWITCH_MS } from '../../src/demos/carry-over/frame';

const { svg } = carryOver;
const values = [1, 2, 3, 4, 5, 6];
const names = DETAILS.map((detail) => detail.name);
const times = Array.from({ length: 181 }, (_, i) => i * 25);

const appGroup = (s: string) => s.slice(s.indexOf('<g data-part="app">'), s.indexOf('<g data-part="trace">'));
const traceGroup = (s: string) => s.slice(s.indexOf('<g data-part="trace">'));
const count = (s: string) => s.match(/data-part="value"[^>]*>([^<]+)</)![1];
const rowNames = (s: string) => [...s.matchAll(/<g data-row="([^"]+)"/g)].map((m) => m[1]);
const row = (s: string, name: string) => s.match(new RegExp(`<g data-row="${name}".*?</g>`))![0];
const lane = (s: string, name: string) => s.match(new RegExp(`<g data-lane="${name}">.*?</g>`))![0];
const held = (s: string) =>
  [...s.matchAll(/data-span="held" d="M([\d.]+) [\d.]+H([\d.]+)" stroke="[^"]*" stroke-width="([\d.]+)"/g)].map(
    (m) => m.slice(1),
  );
/** A value as drawn: a whole text node, so that "18" does not match a coordinate. */
const drawn = (s: string, value: string) => s.includes(`>${value}</text>`);

describe('purity', () => {
  it('draws the same scene whatever order (t, value) is visited in', () => {
    const pairs = [0, 500, 1000, 1999, 2000, 2100, 3000, 3999, 4000].flatMap((t) =>
      values.map((v) => [t, v] as const),
    );
    const inOrder = new Map(pairs.map(([t, v]) => [`${t}:${v}`, svg(t, v)]));
    // Fixed permutation: 37 is coprime with the number of pairs.
    const shuffled = pairs.map((_, i) => pairs[(i * 37 + 11) % pairs.length]);
    for (const [t, v] of shuffled) expect(svg(t, v)).toBe(inOrder.get(`${t}:${v}`));
  });
});

describe('boundaries', () => {
  it.each(values)('switches screens exactly at 2000 with %i details', (n) => {
    const before = svg(SWITCH_MS - 1, n);
    const after = svg(SWITCH_MS, n);
    expect(before).toContain('>Reservation</text>');
    expect(before).toContain('>Step 1 of 2</text>');
    expect(before).not.toContain('>On no screen</text>');
    expect(count(before)).toBe('0');
    expect(after).toContain('>Pickup form</text>');
    expect(after).toContain('>Step 2 of 2</text>');
    expect(after).toContain('>On no screen</text>');
    expect(count(after)).toBe(String(n));
    for (let t = 4000; t <= 4500; t += 25) expect(svg(t, n)).toBe(svg(4000, n));
  });
});

describe('same details on both screens', () => {
  it.each(values)('lists the first %i names on A and B, in order', (n) => {
    expect(rowNames(svg(0, n))).toEqual(names.slice(0, n));
    expect(rowNames(svg(SWITCH_MS, n))).toEqual(names.slice(0, n));
  });
});

describe('no looking back', () => {
  it('draws no value from the switch on, and none in the trace at any time', () => {
    for (const t of times) {
      const s = svg(t, 6);
      for (const { value } of DETAILS) {
        expect(drawn(traceGroup(s), value)).toBe(false);
        expect(drawn(s, value)).toBe(t < SWITCH_MS);
      }
    }
  });
});

describe('no loss drawn', () => {
  it.each(values)('keeps all %i held lines alike and every field empty', (n) => {
    for (const t of times) {
      const s = svg(t, n);
      const lines = held(s);
      expect(lines).toHaveLength(t > SWITCH_MS ? n : 0);
      expect(new Set(lines.map(String)).size).toBeLessThanOrEqual(1);
      expect(s).not.toContain('opacity');
      const fields = [...s.matchAll(/<rect data-part="field"[^>]*\/>/g)].map((m) => m[0]);
      expect(fields).toHaveLength(t >= SWITCH_MS ? n : 0);
      for (const field of fields) expect(field).toContain('fill="#ffffff"');
      if (t >= SWITCH_MS) {
        for (const name of names.slice(0, n)) expect(row(s, name).split('<text')).toHaveLength(2);
      }
    }
  });
});

describe('one cause', () => {
  it('draws row and lane i the same for every n > i', () => {
    for (let t = 0; t <= 4500; t += 100) {
      names.forEach((name, i) => {
        const more = values.filter((n) => n > i);
        expect(new Set(more.map((n) => row(svg(t, n), name))).size).toBe(1);
        expect(new Set(more.map((n) => lane(svg(t, n), name))).size).toBe(1);
      });
    }
  });
});

describe('color and fills', () => {
  it('uses blue only on screen A values and lane names', () => {
    const allowed: string[] = [...names, ...DETAILS.map((detail) => detail.value)];
    for (const t of times) {
      const s = svg(t, 6);
      const blue = [...s.matchAll(/fill="#1746c7"[^>]*>([^<]*)</g)].map((m) => m[1]);
      for (const content of blue) expect(allowed).toContain(content);
      expect(s.split('#1746c7')).toHaveLength(blue.length + 1);
      expect(blue).toHaveLength(t < SWITCH_MS ? 12 : 6);
    }
  });

  it('fills every rect in the app with white', () => {
    for (const t of times) {
      for (const [rect] of appGroup(svg(t, 6)).matchAll(/<rect[^>]*>/g)) expect(rect).toContain('fill="#ffffff"');
    }
  });
});

describe('copy', () => {
  it('describes the screens without claiming what people lose', () => {
    const copy = [...values.map(carryOver.describe), ...carryOver.stills.map((still) => still.caption)];
    for (const line of copy) expect(line).not.toMatch(/forget|lose|lost|drop|fade|overload|too many|limit/i);
    expect(carryOver.describe(1)).toBe(
      'The pickup form asks for one detail from the reservation: shelf. That screen is gone, so the detail is held only in memory.',
    );
    expect(carryOver.describe(2)).toBe(
      'The pickup form asks for two details from the reservation: shelf and locker. That screen is gone, so both are held only in memory.',
    );
    expect(carryOver.describe(5)).toBe(
      'The pickup form asks for five details from the reservation: shelf, locker, gate code, deposit, and closing time. That screen is gone, so all five are held only in memory.',
    );
  });

  it('shows and speaks the number of details', () => {
    expect(carryOver.cause.format(5)).toBe('5');
    expect(carryOver.cause.speak(1)).toBe('1 detail');
    expect(carryOver.cause.speak(3)).toBe('3 details');
  });

  it('shows the end while dragging and replays from 1000', () => {
    for (const v of values) expect(carryOver.onChange(v)).toEqual({ showAt: 4500, playFrom: 1000 });
  });
});

describe('out of range', () => {
  it('draws 1 detail for 0 and 6 for 9', () => {
    for (const t of [0, 4500]) {
      expect(svg(t, 0)).toBe(svg(t, 1));
      expect(svg(t, 9)).toBe(svg(t, 6));
    }
  });
});
