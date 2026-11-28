import Link from 'next/link';
import Image from 'next/image';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { HeroCorridor } from '@/components/ui/hero-corridor';
import { SelectedWorkFan } from '@/components/ui/selected-work-fan';
import { selectedWorkProjects } from '@/data/selected-work';
import { founders } from '@/data/founders';
import PortalFieldCollection from '@/components/ui/portal-field';
import { LoadingGate } from '@/components/loading-gate';

const fanProjects = selectedWorkProjects;

// Twelve unique user-provided sources. The Gadia Nivas project image is the same
// source as hero-01, so it is intentionally not imported separately; the final
// two planes use distinct images from the supplied FLAT 301 and Mr. Pottel folders.
const heroImages = [
  '/hero/hero-01.webp',
  '/hero/hero-02.webp',
  '/hero/hero-03.webp',
  '/hero/hero-04.webp',
  '/hero/hero-05.webp',
  '/hero/hero-06.webp',
  '/hero/hero-07.webp',
  '/hero/hero-08.webp',
  '/hero/hero-09.webp',
  '/hero/hero-10.webp',
  '/hero/hero-11.webp',
  '/hero/hero-12.webp',
];

export default function Home() {
  return <LoadingGate><main>
    <HeroCorridor images={heroImages} eyebrow="Architecture · Interior Design · Landscape Design" brand="Pinnacle Design Studio" strapline="Scaling architectural peaks with precision." cta={{ text: "View projects", href: "/projects" }} />
    <section className="container border-t border-white/15 py-24 md:py-36"><div className="mb-12 flex items-end justify-between"><div><div className="eyebrow mb-4">Selected work</div><h2 className="display text-5xl md:text-7xl">A considered record<br />of spaces made.</h2></div><Link className="meta hidden items-center gap-2 md:flex" href="/projects">View all projects <ArrowUpRight size={14} /></Link></div><SelectedWorkFan projects={fanProjects} /><Link className="mt-10 flex items-center gap-2 border-b border-white/25 pb-3 text-[11px] uppercase tracking-[.16em] md:hidden" href="/projects">View all projects <ArrowUpRight size={14} /></Link></section>
    <section id="studio" className="relative overflow-hidden border-y border-white/15 py-28 md:py-44"><div className="container grid gap-14 md:grid-cols-[1fr_1.6fr]"><div><div className="eyebrow">The studio</div><div className="mt-24 hidden md:block"><ArrowDownRight className="text-white/40" size={42} /></div></div><div><p className="display max-w-4xl text-5xl leading-[.95] md:text-8xl">We make spaces that hold attention quietly.</p><p className="mt-10 max-w-lg text-lg leading-relaxed text-white/55">Pinnacle is an architecture and design studio working across homes, hospitality, interiors, and the public realm. Our work begins with the specific conditions of a place and ends with something that feels inevitable.</p><Link href="/philosophy" className="mt-10 inline-flex items-center gap-2 border-b border-white/30 pb-2 text-[11px] uppercase tracking-[.16em]">Read our philosophy <ArrowUpRight size={14} /></Link></div></div></section>
    <section className="relative overflow-hidden py-28 md:py-44"><PortalFieldCollection className="opacity-60" /><div className="container relative"><div className="eyebrow mb-5">Our founders</div><div className="flex flex-col justify-between gap-12 md:flex-row md:items-end"><h2 className="display max-w-3xl text-6xl leading-[.86] md:text-8xl">The visionaries<br />behind Pinnacle.</h2><Link href="/founders" className="flex items-center gap-2 border-b border-white/30 pb-2 text-[11px] uppercase tracking-[.16em]">Meet the team <ArrowUpRight size={14} /></Link></div><div className="mt-16 grid grid-cols-2 gap-3 md:grid-cols-5">{founders.map((founder) => <Link href={founder.link} key={founder.slug} className="group"><div className="relative aspect-[3/4] overflow-hidden bg-white/10"><Image src={founder.image} alt={founder.name} fill sizes="20vw" className="object-cover grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-0" /></div><div className="mt-3 text-sm">{founder.name}</div><div className="meta mt-1">Co-founder</div></Link>)}</div></div></section>
    <footer className="border-t border-white/15 py-10"><div className="container flex flex-col justify-between gap-8 text-[10px] uppercase tracking-[.15em] text-white/45 md:flex-row md:items-end"><div className="flex items-end gap-4"><img src="/brand/pinnacle-mark.png" alt="" className="h-10 w-10 object-contain opacity-90" /><div><div className="text-white/80">Pinnacle Design Studio</div><div className="mt-2 max-w-xs text-[9px] leading-relaxed tracking-[.18em] text-white/45">Scaling Architectural Peaks with Precision.</div><div className="mt-3">© 2025 Pinnacle Design Studio</div></div></div><span>New Delhi · Goa · Everywhere in between</span><Link href="/contact" className="text-white">Start a conversation ↗</Link></div></footer>
  </main></LoadingGate>;
}
