import { describe, expect, it } from 'vitest';
import { problemSchema } from '../../src/schema';

const entry = {
  title: 'T',
  principle: 'P',
  summary: 'S',
  status: 'draft',
  rating: 'Conditional',
  scope: 'Extended to interfaces',
  limits: ['L'],
  check: 'C?',
  sources: [{ citation: 'C', access: 'Abstract only' }],
  verifiedOn: new Date('2026-12-22'),
};

describe('frontmatter schema', () => {
  it('accepts a complete entry', () => {
    expect(problemSchema.safeParse(entry).success).toBe(true);
  });

  it.each(['rating', 'scope', 'limits', 'check', 'sources', 'verifiedOn', 'status'])(
    'rejects an entry without %s',
    (field) => {
      const broken: Record<string, unknown> = { ...entry };
      delete broken[field];
      expect(problemSchema.safeParse(broken).success).toBe(false);
    },
  );

  it.each([{ limits: [] }, { sources: [] }, { check: ' ' }, { verifiedOn: null }])(
    'rejects an empty value %o',
    (override) => {
      expect(problemSchema.safeParse({ ...entry, ...override }).success).toBe(false);
    },
  );

  it('requires the sections read with "Relevant sections read"', () => {
    const withSource = (source: object) => problemSchema.safeParse({ ...entry, sources: [source] });
    const source = { citation: 'C', access: 'Relevant sections read' };
    expect(withSource(source).success).toBe(false);
    expect(withSource({ ...source, sections: ' ' }).success).toBe(false);
    expect(withSource({ ...source, sections: 'Study 1' }).success).toBe(true);
  });
});
