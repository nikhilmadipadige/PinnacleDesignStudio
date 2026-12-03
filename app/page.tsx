import Link from 'next/link';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { HeroCorridor } from '@/components/ui/hero-corridor';
import { SelectedWorkFan } from '@/components/ui/selected-work-fan';
import { selectedWorkProjects } from '@/data/selected-work';
import { founders } from '@/data/founders';
import { FoundersInfiniteMenu } from '@/components/founders-infinite-menu';
import PortalFieldCollection from '@/components/ui/portal-field';
import { LoadingGate } from '@/components/loading-gate';

const fanProjects = selectedWorkProjects;

export default function Home() {
  return <LoadingGate><main>
    <HeroCorridor brand="Pinnacle Design Studio" strapline="Scaling architectural peaks with precision." cta={{ text: "View selected work", href: "/projects" }} />
    <section className="container border-t border-white/15 py-24 md:py-36"><div className="mb-12 flex items-end justify-between"><div><div className="eyebrow mb-4">Selected work</div><h2 className="display text-5xl md:text-7xl">A considered record<br />of spaces made.</h2></div><Link className="meta hidden items-center gap-2 md:flex" href="/projects">View all projects <ArrowUpRight size={14} /></Link></div><SelectedWorkFan projects={fanProjects} /><Link className="mt-10 flex items-center gap-2 border-b border-white/25 pb-3 text-[11px] uppercase tracking-[.16em] md:hidden" href="/projects">View all projects <ArrowUpRight size={14} /></Link></section>
    <section id="studio" className="relative overflow-hidden border-y border-white/15 py-28 md:py-44"><div className="container grid gap-14 md:grid-cols-[1fr_1.6fr]"><div><div className="eyebrow">The studio</div><div className="mt-24 hidden md:block"><ArrowDownRight className="text-white/40" size={42} /></div></div><div><p className="display max-w-4xl text-5xl leading-[.95] md:text-8xl">We make spaces that hold attention quietly.</p><p className="mt-10 max-w-lg text-lg leading-relaxed text-white/55">Pinnacle is an architecture and design studio working across homes, hospitality, interiors, and the public realm. Our work begins with the specific conditions of a place and ends with something that feels inevitable.</p><Link href="/philosophy" className="mt-10 inline-flex items-center gap-2 border-b border-white/30 pb-2 text-[11px] uppercase tracking-[.16em]">Read our philosophy <ArrowUpRight size={14} /></Link></div></div></section>
    <section className="relative overflow-hidden border-b border-white/15 py-28 md:py-44"><PortalFieldCollection className="opacity-60" /><div className="container relative"><div className="eyebrow mb-5">Our founders</div><div className="flex flex-col justify-between gap-8 md:flex-row md:items-end"><div><h2 className="display max-w-3xl text-6xl leading-[.86] md:text-8xl">The visionaries<br />behind Pinnacle.</h2><p className="mt-6 max-w-md text-sm leading-relaxed text-white/50">Five architects shaping a quieter, more precise way of building.</p></div></div><div className="mt-8 md:mt-12"><FoundersInfiniteMenu founders={founders} className="mx-auto max-w-6xl" /></div><div className="mt-10 grid gap-0 md:grid-cols-5">{founders.map((founder, i) => <article key={founder.slug} className="border-t border-white/15 py-5 md:border-r md:px-4 md:first:pl-0 md:last:border-r-0"><div className="meta">0{i + 1}</div><h3 className="mt-4 text-sm">{founder.name}</h3><div className="meta mt-2">{founder.role}</div></article>)}</div></div></section>
    <footer className="border-t border-white/15 py-10"><div className="container flex flex-col justify-between gap-8 text-[10px] uppercase tracking-[.15em] text-white/45 md:flex-row md:items-end"><div className="flex items-end gap-4"><img src="/brand/pinnacle-mark.png" alt="" className="h-10 w-10 object-contain opacity-90" /><div><div className="text-white/80">Pinnacle Design Studio</div><div className="mt-2 max-w-xs text-[9px] leading-relaxed tracking-[.18em] text-white/45">Scaling Architectural Peaks with Precision.</div><div className="mt-3">© 2025 Pinnacle Design Studio</div></div></div><span>Hyderabad, Telangana - India</span><Link href="/contact" className="text-white">Start a conversation ↗</Link></div></footer>
  </main></LoadingGate>;
}
