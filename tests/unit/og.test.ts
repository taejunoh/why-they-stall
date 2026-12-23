import { readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { demos } from '../../src/demos';

const DIR = new URL('../../public/og/', import.meta.url);
const NAMES = ['home', ...Object.keys(demos)].map((name) => `${name}.png`);

describe('link preview images', () => {
  it('has one for every entry and the home page, and nothing else', () => {
    const files = readdirSync(DIR).filter((file) => file !== '.DS_Store');
    expect(files.sort()).toEqual([...NAMES].sort());
  });

  it.each(NAMES)('%s is a 1200 x 630 PNG', (name) => {
    const bytes = readFileSync(new URL(name, DIR));
    expect(bytes.subarray(0, 8).toString('hex')).toBe('89504e470d0a1a0a');
    // The IHDR chunk comes first: width and height at bytes 16 and 20.
    expect([bytes.readUInt32BE(16), bytes.readUInt32BE(20)]).toEqual([1200, 630]);
  });
});
