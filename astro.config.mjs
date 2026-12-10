import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import { loadEnv } from 'vite';
import { prepareMarkdown } from './scripts/markdown.mjs';
import { getSiteConfig } from './site.config.mjs';

const mode = process.argv.includes('dev') ? 'development' : 'production';
const site = getSiteConfig({ ...loadEnv(mode, process.cwd(), ''), ...process.env });

export default defineConfig({
  site: site.origin,
  base: site.base,
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  publicDir: site.review ? './review/public' : './public',
  integrations: [{
    name: 'search-engine-routes',
    hooks: {
      'astro:config:setup': ({ injectRoute }) => {
        if (site.indexable) injectRoute({ pattern: '/sitemap.xml', entrypoint: './src/endpoints/sitemap.ts' });
        if (site.base === '/') injectRoute({ pattern: '/robots.txt', entrypoint: './src/endpoints/robots.ts' });
      },
    },
  }],
  markdown: { processor: unified({ rehypePlugins: [[prepareMarkdown, { base: site.base }]] }) },
  devToolbar: { enabled: false },
  vite: {
    define: {
      __EDITORIAL_PREVIEW__: JSON.stringify(site.review),
      __SITE_INDEXABLE__: JSON.stringify(site.indexable),
    },
  },
});
