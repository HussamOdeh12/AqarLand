import { MetadataRoute } from 'next';
import { BRAND } from '@/src/config/brand';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = BRAND.domain;
  const lastModified = new Date();

  const paths = [
    { path: '', priority: 1.0, changeFrequency: 'weekly' as const },
    { path: '/services', priority: 0.95, changeFrequency: 'weekly' as const },
    { path: '/projects', priority: 0.95, changeFrequency: 'weekly' as const },
    { path: '/about', priority: 0.85, changeFrequency: 'monthly' as const },
    { path: '/quality', priority: 0.85, changeFrequency: 'monthly' as const },
    { path: '/contact', priority: 0.9, changeFrequency: 'monthly' as const },
    { path: '/privacy-policy', priority: 0.3, changeFrequency: 'yearly' as const },
    { path: '/terms-conditions', priority: 0.3, changeFrequency: 'yearly' as const },
  ];

  const entries: MetadataRoute.Sitemap = [];
  for (const item of paths) {
    const enUrl = `${baseUrl}${item.path || '/'}`;
    const arUrl = `${baseUrl}/ar${item.path}`;
    const alternates = {
      languages: {
        'en-AE': enUrl,
        'ar-AE': arUrl,
      },
    };
    entries.push({
      url: enUrl,
      lastModified,
      changeFrequency: item.changeFrequency,
      priority: item.priority,
      alternates,
    });
    entries.push({
      url: arUrl,
      lastModified,
      changeFrequency: item.changeFrequency,
      priority: item.priority,
      alternates,
    });
  }

  return entries;
}
