import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { HeroCorridor } from '@/components/ui/hero-corridor';
import { SelectedWorkFan } from '@/components/ui/selected-work-fan';
import { selectedWorkProjects } from '@/data/selected-work';
import { founders } from '@/data/founders';
import { FoundersSection } from '@/components/founders-section';
import { PhilosophySection } from '@/components/ui/philosophy-section';
import { LoadingGate } from '@/components/loading-gate';

const fanProjects = selectedWorkProjects;

export default function Home() {
  return <LoadingGate><main>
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
    <footer className="border-t border-white/15 py-10"><div className="container flex flex-col justify-between gap-8 text-[10px] uppercase tracking-[.15em] text-white/45 md:flex-row md:items-end"><div className="flex items-end gap-4"><img src="/brand/pinnacle-mark.png" alt="" className="h-10 w-10 object-contain opacity-90" /><div><div className="text-white/80">Pinnacle Design Studio</div><div className="mt-2 max-w-xs text-[9px] leading-relaxed tracking-[.18em] text-white/45">Scaling Architectural Peaks with Precision.</div><div className="mt-3">© 2025 Pinnacle Design Studio</div></div></div><span>Hyderabad, Telangana - India</span><Link href="/contact" className="text-white">Start a conversation ↗</Link><a href="https://www.instagram.com/pinnacledesignstudio_" target="_blank" rel="noopener noreferrer" aria-label="Pinnacle Design Studio on Instagram" className="text-white">Instagram ↗</a><a href="https://www.youtube.com/@pinnacle_studio" target="_blank" rel="noopener noreferrer" aria-label="Pinnacle Design Studio on YouTube" className="text-white">YouTube ↗</a></div></footer>
  </main></LoadingGate>;
}
