const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Prefix an internal path with the configured base (for GitHub Pages project sites). */
export function url(path: string): string {
  if (!path.startsWith('/')) path = `/${path}`;
  return `${base}${path === '/' ? '/' : path}`;
}

/** Absolute URL for canonical and social metadata. */
export function absoluteUrl(path: string, site: URL | undefined): string {
  return new URL(url(path), site ?? 'https://0xmo-101.github.io').href;
}
