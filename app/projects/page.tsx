import type { Metadata } from 'next';
import ProjectsClient from './projects-client';
import { siteUrlFor } from '@/lib/site-url';
import { socialShareImage } from '@/lib/social-share-image';

export const metadata: Metadata = {
  title: { absolute: 'Projects | Pinnacle Design Studio, Hyderabad' },
  description: 'Explore residential interiors and hospitality projects by Pinnacle Design Studio in Hyderabad, India, shaped by place and daily use.',
  alternates: { canonical: siteUrlFor('/projects') },
  openGraph: {
    title: 'Projects | Pinnacle Design Studio, Hyderabad',
    description: 'Explore residential interiors and hospitality projects by Pinnacle Design Studio in Hyderabad, India, shaped by place and daily use.',
    type: 'website',
    url: siteUrlFor('/projects'),
    images: [socialShareImage],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Projects | Pinnacle Design Studio, Hyderabad',
    description: 'Explore residential interiors and hospitality projects by Pinnacle Design Studio in Hyderabad, India, shaped by place and daily use.',
    images: [socialShareImage.url],
  },
};
export default function ProjectsPage() { return <main className="container pb-32 pt-36 md:pt-48"><div className="max-w-4xl"><div className="eyebrow mb-5">The archive · 2023—2026</div><h1 className="display text-7xl leading-[.85] md:text-[10rem]">Projects<span className="text-white/35">.</span></h1><p className="mt-10 max-w-xl text-lg leading-relaxed text-white/55">A selection of work across architecture, interiors, hospitality, and the public realm. Each project is a record of decisions, materials, and the lives that follow.</p></div><div className="mt-24"><ProjectsClient /></div></main>; }
