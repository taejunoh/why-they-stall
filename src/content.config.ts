import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { problemSchema } from './schema';

const problems = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/problems' }),
  schema: problemSchema,
});

export const collections = { problems };
