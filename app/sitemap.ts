import type { MetadataRoute } from 'next';
import { projects } from '@/data/projects';
import { siteUrlFor } from '@/lib/site-url';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    { url: siteUrlFor('/'), lastModified },
    { url: siteUrlFor('/projects'), lastModified },
    { url: siteUrlFor('/philosophy'), lastModified },
    { url: siteUrlFor('/contact'), lastModified },
    ...projects.map((project) => ({
      url: siteUrlFor(`/projects/${project.slug}`),
      lastModified,
    })),
  ];
}
