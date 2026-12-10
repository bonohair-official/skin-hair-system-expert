import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { guideSchema } from './lib/schema';

const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: guideSchema,
});

const reviewGuides = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: __EDITORIAL_PREVIEW__ ? './review/guides' : './src/content/guides',
  }),
  schema: guideSchema,
});

export const collections = { guides, reviewGuides };
