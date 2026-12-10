import type { APIRoute } from 'astro';
import { getGuides, guidePath } from '../lib/guides';
import { editorial, indexable, sitePath } from '../lib/site';

export const GET: APIRoute = async ({ site }) => {
  if (!indexable) return new Response(null, { status: 404 });
  const guides = await getGuides();
  const entries = [
    { path: '/', lastmod: undefined },
    { path: '/guides/', lastmod: undefined },
    ...(editorial.about ? [{ path: '/about/', lastmod: undefined }] : []),
    ...guides.map(({ data }) => ({ path: guidePath(data.slug), lastmod: data.updatedAt ?? data.publishedAt })),
  ];
  const xml = entries.map(({ path, lastmod }) =>
    '<url><loc>' + new URL(sitePath(path), site).href + '</loc>'
      + (lastmod ? '<lastmod>' + lastmod + '</lastmod>' : '') + '</url>',
  ).join('\n');
  return new Response('<?xml version="1.0" encoding="UTF-8"?>\n'
    + '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + xml + '\n</urlset>\n',
  { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
