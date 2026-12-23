import { z } from 'astro/zod';

const text = z.string().trim().min(1);

export const problemSchema = z.object({
  title: text,
  principle: text,
  summary: text,
  status: z.enum(['draft', 'published']),
  rating: z.enum(['Strong', 'Conditional', 'Mixed', 'Thin']),
  scope: z.enum(['Tested in interfaces', 'Extended to interfaces']),
  limits: z.array(text).min(1),
  check: text,
  sources: z
    .array(
      z
        .object({
          citation: text,
          url: z.url().optional(),
          access: z.enum([
            'Full text read',
            'Relevant sections read',
            'Page summary read',
            'Abstract only',
            'Secondary account only',
          ]),
          /** Which parts were read. */
          sections: text.optional(),
        })
        .refine((source) => source.access !== 'Relevant sections read' || source.sections, {
          message: '"Relevant sections read" needs `sections`',
          path: ['sections'],
        }),
    )
    .min(1),
  verifiedOn: z.date(),
});
