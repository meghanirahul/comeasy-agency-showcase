export const SITE_URL = 'https://comeasy.app';
export const SITE_NAME = 'Comeasy';
export const DEFAULT_OG_IMAGE = '/og-default.png';
export function absoluteUrl(path: string) {
  if (/^https?:\/\//.test(path)) return path;
  const p = path.startsWith('/') ? path : `/${path}`;
  return p === '/' ? `${SITE_URL}/` : `${SITE_URL}${p.replace(/\/+$/, '')}`;
}
