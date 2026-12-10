const defaultOrigin = 'https://bonohair-official.github.io';

export function getSiteConfig(env) {
  const review = env.EDITORIAL_PREVIEW === 'true';
  const indexable = env.SITE_INDEXABLE === 'true';
  if (review && (indexable || env.GITHUB_ACTIONS === 'true')) {
    throw new Error('The internal editorial preview cannot be indexed or built in GitHub Actions.');
  }
  if (indexable && (!env.SITE_URL || !env.BASE_PATH)) {
    throw new Error('An indexed build needs an explicit SITE_URL and BASE_PATH.');
  }

  const origin = new URL(env.SITE_URL || defaultOrigin);
  if (origin.protocol !== 'https:' || origin.href !== origin.origin + '/') {
    throw new Error('SITE_URL must be an HTTPS origin without a path, credentials, query, or fragment.');
  }
  const base = env.BASE_PATH || '/';
  if (!/^\/(?:[a-zA-Z0-9_-]+(?:\/[a-zA-Z0-9_-]+)*)?\/?$/.test(base) || base.startsWith('//')) {
    throw new Error('BASE_PATH must be / or an absolute site path such as /skin-hair-system-expert.');
  }
  return { origin: origin.origin, base: base.replace(/\/$/, '') || '/', review, indexable };
}
