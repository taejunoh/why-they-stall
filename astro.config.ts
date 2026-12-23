import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import { satteri } from '@astrojs/markdown-satteri';

export default defineConfig({
  site: 'https://whytheystall.taejunoh.com',
  output: 'static',
  // Copy is shown exactly as written, without smart punctuation.
  markdown: { processor: satteri({ features: { smartPunctuation: false } }) },
  integrations: [mdx()],
  devToolbar: { enabled: false },
});
