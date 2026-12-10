import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { getSiteConfig } from '../site.config.mjs';

const { origin, base, review, indexable } = getSiteConfig(process.env);
const prefix = base === '/' ? '' : base;
const output = 'dist';
const pages = readdirSync(output, { recursive: true })
  .filter((file) => typeof file === 'string' && file.endsWith('.html'));
assert(pages.includes('index.html') && pages.includes('guides/index.html') && pages.includes('404.html'));

for (const file of pages) {
  const html = readFileSync(join(output, file), 'utf8');
  const route = '/' + file.replace(/index\.html$/, '');
  assert.equal([...html.matchAll(/<h1[\s>]/g)].length, 1, file + ' should have one H1');
  assert(html.includes('lang="en-US"') && html.includes('name="description"'), file);
  const missing = file === '404.html';
  assert.equal(html.includes('name="robots" content="noindex, follow"'), missing || !indexable, file);
  if (missing || review) assert(!html.includes('rel="canonical"'), file);
  else assert(html.includes('rel="canonical" href="' + origin + prefix + route + '"'), file);

  for (const match of html.matchAll(/\b(?:href|src)="(\/[^"]*)"/g)) {
    const { pathname } = new URL(match[1], origin);
    assert(pathname.startsWith(prefix + '/'), match[1] + ' is outside the site base');
    const destination = join(output, decodeURIComponent(pathname.slice(prefix.length)));
    assert(existsSync(destination), file + ' references missing ' + match[1]);
    if (statSync(destination).isDirectory()) assert(existsSync(join(destination, 'index.html')), match[1]);
  }
}

const sitemap = join(output, 'sitemap.xml');
assert.equal(existsSync(sitemap), indexable, 'Sitemap must only exist in indexed builds.');
if (indexable) {
  const actual = [...readFileSync(sitemap, 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const expected = pages.filter((file) => file !== '404.html')
    .map((file) => origin + prefix + '/' + file.replace(/index\.html$/, ''));
  assert.deepEqual(actual.sort(), expected.sort());
}
console.log('Verified ' + pages.length + ' HTML pages, internal URLs, indexing, and sitemap.');
