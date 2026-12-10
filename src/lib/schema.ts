import { z } from 'astro/zod';

export const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const text = z.string().trim().min(1);
const localImage = z.string().regex(/^\/images\/[a-zA-Z0-9/_-]+\.(?:webp|avif|png|jpe?g)$/);

export const picture = z.object({
  src: localImage,
  alt: z.string(),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
  small: z.object({ src: localImage, width: z.number().int().positive() }).optional(),
});

export const officialLink = z.object({
  label: text,
  url: z.url().refine((input) => {
    const url = new URL(input);
    return url.protocol === 'https:' && ['bonohair.com', 'www.bonohair.com'].includes(url.host)
      && !url.username && !url.password;
  }, 'Use an official Bono Hair HTTPS URL.'),
});

export const categories = ['base-selection', 'ventilation', 'care'] as const;

export const guideSchema = z.object({
  slug,
  title: text,
  description: text,
  status: z.enum(['draft', 'published']),
  category: z.enum(categories),
  order: z.number().int().nonnegative().optional(),
  author: text.optional(),
  publishedAt: z.iso.date().optional(),
  updatedAt: z.iso.date().optional(),
  cover: picture.optional(),
  related: z.array(slug).default([]),
  cta: officialLink.optional(),
}).refine(({ publishedAt, updatedAt }) => !publishedAt || !updatedAt || updatedAt >= publishedAt, {
  path: ['updatedAt'], message: 'The update date must be on or after the publication date.',
});

export const editorialSchema = z.object({
  home: z.object({
    description: text,
    hero: picture.optional(),
    topicsHeading: text.optional(),
    topics: z.array(z.object({
      slug,
      label: text,
      description: text,
      image: picture.optional(),
    })).default([]),
    feature: z.object({
      label: text,
      title: text,
      description: text,
      slug,
      ctaLabel: text,
      image: picture.optional(),
    }).optional(),
    catalog: z.object({ title: text, description: text, link: officialLink }).optional(),
  }).optional(),
  about: z.object({ title: text, description: text, paragraphs: z.array(text).min(1) }).optional(),
  shareImage: picture.optional(),
  utm: z.object({ source: text, medium: text, campaign: text }).optional(),
});
