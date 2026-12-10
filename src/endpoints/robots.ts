import type { APIRoute } from 'astro';
import { basePath, indexable } from '../lib/site';

export const GET: APIRoute = ({ site }) => {
  const sitemap = indexable && !basePath ? 'Sitemap: ' + new URL('/sitemap.xml', site).href + '\n' : '';
  return new Response('User-agent: *\nAllow: /\n' + sitemap, { headers: { 'Content-Type': 'text/plain' } });
};
