import { getCollection } from 'astro:content';
import { editorialPreview, indexable, sitePath } from './site';

export const categoryLabels = {
  'base-selection': 'Base selection',
  ventilation: 'Ventilation',
  care: 'Attachment & care',
};

export const guidePath = (slug: string) => '/guides/' + slug + '/';
export const guideHref = (slug: string) => sitePath(guidePath(slug));

export async function getGuides() {
  const entries = await getCollection('guides');
  const localDrafts = editorialPreview ? await getCollection('reviewGuides') : [];
  const entriesBySlug = new Map<string, (typeof entries)[number] | (typeof localDrafts)[number]>();
  for (const entry of localDrafts) {
    if (entriesBySlug.has(entry.data.slug)) throw new Error('Duplicate review guide slug: ' + entry.data.slug);
    entriesBySlug.set(entry.data.slug, entry);
  }
  const existingSlugs = new Set<string>();

  for (const entry of entries) {
    const { slug, status } = entry.data;
    if (existingSlugs.has(slug)) throw new Error('Duplicate guide slug: ' + slug);
    existingSlugs.add(slug);
    if (status === 'published') entriesBySlug.set(slug, entry);
  }

  if (indexable && entriesBySlug.size === 0) {
    throw new Error('Publish at least one approved guide before enabling search indexing.');
  }

  return [...entriesBySlug.values()].sort((a, b) =>
    (a.data.order ?? Number.MAX_SAFE_INTEGER) - (b.data.order ?? Number.MAX_SAFE_INTEGER)
    || (b.data.publishedAt ?? '').localeCompare(a.data.publishedAt ?? '')
    || a.data.title.localeCompare(b.data.title, 'en-US'),
  );
}

export function displayDate(date: string) {
  return new Intl.DateTimeFormat('en-US', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(date));
}
