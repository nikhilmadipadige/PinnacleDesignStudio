import type { MetadataRoute } from 'next';
import { projects } from '@/data/projects';
export default function sitemap(): MetadataRoute.Sitemap { const base = 'https://pinnacle-design-studio.example.com'; return [{ url: base, lastModified: new Date() }, { url: `${base}/projects`, lastModified: new Date() }, { url: `${base}/philosophy`, lastModified: new Date() }, { url: `${base}/founders`, lastModified: new Date() }, { url: `${base}/contact`, lastModified: new Date() }, ...projects.map((project) => ({ url: `${base}/projects/${project.slug}`, lastModified: new Date() }))]; }
