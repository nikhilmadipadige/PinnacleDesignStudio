import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { Metadata } from 'next';
import { siteUrlFor } from '@/lib/site-url';
import { HeroCorridor } from '@/components/ui/hero-corridor';
import { SelectedWorkFan } from '@/components/ui/selected-work-fan';
import { selectedWorkProjects } from '@/data/selected-work';
import { founders } from '@/data/founders';
import { FoundersSection } from '@/components/founders-section';
import { PhilosophySection } from '@/components/ui/philosophy-section';
import { LoadingGate } from '@/components/loading-gate';
import { socialShareImage } from '@/lib/social-share-image';

const fanProjects = selectedWorkProjects;

export const metadata: Metadata = {
  title: { absolute: 'Pinnacle Design Studio | Hyderabad' },
  description: 'Scaling architectural peaks with precision. Pinnacle Design Studio is an architecture and interior design studio in Hyderabad.',
  alternates: { canonical: siteUrlFor('/') },
  openGraph: {
    title: 'Pinnacle Design Studio | Hyderabad',
    description: 'Scaling architectural peaks with precision. Pinnacle Design Studio is an architecture and interior design studio in Hyderabad.',
    type: 'website',
    url: siteUrlFor('/'),
    images: [socialShareImage],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pinnacle Design Studio | Hyderabad',
    description: 'Scaling architectural peaks with precision. Pinnacle Design Studio is an architecture and interior design studio in Hyderabad.',
    images: [socialShareImage.url],
  },
};

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Pinnacle Design Studio',
  slogan: 'Scaling architectural peaks with precision.',
  url: siteUrlFor('/'),
  logo: socialShareImage.url,
  email: 'info@pinnacledesignstudio.in',
  telephone: '+91 98665 59836',
  sameAs: [
    'https://www.instagram.com/pinnacledesignstudio_',
    'https://www.youtube.com/@pinnacle_studio',
  ],
};

export default function Home() {
  return <LoadingGate><main>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd).replace(/</g, '\\u003c') }} />
    <HeroCorridor brand="Pinnacle Design Studio" strapline="Scaling architectural peaks with precision." cta={{ text: "View selected work", href: "/projects" }} />
    <section className="container border-t border-white/15 py-24 md:py-36"><div className="mb-12 flex items-end justify-between"><div><div className="eyebrow mb-4">Selected work</div><h2 className="display text-5xl md:text-7xl">A considered record<br />of spaces made.</h2></div><Link className="meta hidden items-center gap-2 md:flex" href="/projects">View all projects <ArrowUpRight size={14} /></Link></div><SelectedWorkFan projects={fanProjects} /><Link className="mt-10 flex items-center gap-2 border-b border-white/25 pb-3 text-[11px] uppercase tracking-[.16em] md:hidden" href="/projects">View all projects <ArrowUpRight size={14} /></Link></section>
    <PhilosophySection
      id="philosophy"
      eyebrow="Studio philosophy"
      eyebrowClassName="eyebrow mb-4"
      headingClassName="display text-5xl md:text-7xl"
      containerClassName="container"
      heading="We make spaces that hold attention quietly."
      intro="Pinnacle Design Studio works across homes, hospitality, interiors and the public realm. Each project begins with the conditions of a place and ends with something that feels inevitable."
      items={[
        { title: "Spatial Geometry", description: "Proportion, axis and void. We draw the plan until every room knows where it stands." },
        { title: "Bespoke Millwork", description: "Joinery designed and detailed in-house, made to fit the room it will live in." },
        { title: "Atmospheric Lighting", description: "Light is designed as a material, shaping the mood of a space from the first glare to the last shadow." },
      ]}
    />
    <FoundersSection id="founders" founders={founders} headingClassName="font-serif" />
    <footer className="border-t border-white/15 py-7 md:py-8">
      <div className="container">
        <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
          <h2 className="display text-3xl leading-none md:text-5xl">Have a project in mind?</h2>
          <Link href="/contact" className="inline-flex items-center gap-2 border-b border-white/30 pb-1 text-[10px] uppercase tracking-[.15em] text-white/75 transition-colors hover:text-white">Start a conversation <ArrowUpRight size={13} /></Link>
          <div className="flex items-center gap-2.5">
            <a href="https://www.instagram.com/pinnacledesignstudio_" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-9 items-center border border-white/20 px-3 text-[9px] uppercase tracking-[.12em] text-white/65 transition-colors hover:border-white/45 hover:text-white">Instagram ↗</a>
            <a href="https://www.youtube.com/@pinnacle_studio" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-9 items-center border border-white/20 px-3 text-[9px] uppercase tracking-[.12em] text-white/65 transition-colors hover:border-white/45 hover:text-white">YouTube ↗</a>
          </div>
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/10 pt-4 text-[9px] tracking-[.08em] text-white/45">
          <span>© 2026 Pinnacle Design Studio</span>
          <a href="#site-top" className="transition-colors hover:text-white focus-visible:text-white">Back to top ↑</a>
        </div>
        <div className="mt-5 overflow-hidden" aria-hidden="true">
          <p className="display text-[clamp(3.45rem,11.7vw,10rem)] leading-[.78] tracking-[-.055em] text-[#292927]">
            <span className="block sm:inline">Pinnacle</span><span className="block sm:ml-[.2em] sm:inline">Design Studio</span>
          </p>
        </div>
      </div>
    </footer>
  </main></LoadingGate>;
}
