import { MetadataRoute } from 'next';
import { loadAllPackages } from '@/lib/data/loadContent';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://shanvihospitality.in';

  // Static pages
  const staticPages = [
    '',
    '/about',
    '/packages',
    '/destinations',
    '/services',
    '/testimonials',
    '/contact',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1 : 0.8,
  }));

  // Dynamic package pages
  const packages = loadAllPackages();
  const packagePages = packages.map((pkg) => ({
    url: `${baseUrl}/packages/${pkg.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  return [...staticPages, ...packagePages];
}
