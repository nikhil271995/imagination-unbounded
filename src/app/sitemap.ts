import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || 'https://imaginationunbounded.in';
  const routes = [
    '',
    '/works',
    '/commissions',
    '/workshops',
    '/collaborations',
    '/studio'
  ];
  return routes.map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date()
  }));
}
