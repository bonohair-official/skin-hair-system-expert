import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import type { z } from 'astro/zod';
import { editorialSchema, officialLink } from './schema';
import approved from '../data/editorial.json';

export const brand = {
  name: 'Bono Hair',
  tagline: 'Your Trusted Skin Hair System Expert',
  language: 'en-US',
  description: 'Skin hair system guides for salons, stylists, and hair replacement professionals.',
  primaryAction: 'Explore the Guides',
  officialWebsite: { label: 'Official Website', url: 'https://www.bonohair.com/' },
};

export const indexable = __SITE_INDEXABLE__;
export const editorialPreview = __EDITORIAL_PREVIEW__;
const reviewFile = resolve('review/editorial.json');
export const editorial = editorialSchema.parse(
  editorialPreview && existsSync(reviewFile) ? JSON.parse(readFileSync(reviewFile, 'utf8')) : approved,
);

if (indexable && !editorial.home) {
  throw new Error('Add the approved homepage copy before enabling search indexing.');
}

export const basePath = import.meta.env.BASE_URL.replace(/\/$/, '');

export function sitePath(path: string) {
  return basePath + path;
}

export function officialHref(link: z.infer<typeof officialLink>) {
  const url = new URL(link.url);
  if (editorial.utm) {
    for (const [key, value] of Object.entries(editorial.utm)) {
      const name = 'utm_' + key;
      if (!url.searchParams.has(name)) url.searchParams.set(name, value);
    }
  }
  return url.href;
}
