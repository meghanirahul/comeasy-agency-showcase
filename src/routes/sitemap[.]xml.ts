import { createFileRoute } from '@tanstack/react-router';
import { publishedProjects } from '@/data/projects';
import { servicePages } from '@/data/services';
import { absoluteUrl } from '@/lib/site';

export const Route = createFileRoute('/sitemap.xml')({
  server: {
    handlers: {
      GET: () => {
        const paths = ['/', '/services', ...servicePages.map(page => `/services/${page.slug}`), '/work', '/about', '/contact', '/privacy', ...publishedProjects.filter(p => !p.externalOnly).map(p => `/work/${p.slug}`)];
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map(p => `  <url><loc>${absoluteUrl(p)}</loc></url>`).join('\n')}\n</urlset>\n`;
        return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
      },
    },
  },
});
