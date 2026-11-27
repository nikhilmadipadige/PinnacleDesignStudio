import type { Metadata } from 'next';
import { founders } from '@/data/founders';
import PortalFieldCollection from '@/components/ui/portal-field';
import { FoundersInfiniteMenu } from '@/components/founders-infinite-menu';

export const metadata: Metadata = {
  title: 'Our founders',
  description: 'Meet the founders and leadership team behind Pinnacle Design Studio.',
};

export default function FoundersPage() {
  return (
    <main className="relative overflow-hidden pb-32 pt-36 md:pt-48">
      <PortalFieldCollection className="top-0 h-[620px]" />
      <section className="container relative">
        <div className="text-center">
          <div className="eyebrow">Our founders</div>
          <h1 className="display mx-auto mt-5 max-w-3xl text-7xl leading-[.84] md:text-[9rem]">
            The visionaries<br />behind Pinnacle.
          </h1>
          <p className="mx-auto mt-8 max-w-lg text-sm leading-relaxed text-white/50">
            Drag or scroll the sphere to explore the leadership team steering our spatial architecture.
          </p>
        </div>
        <FoundersInfiniteMenu founders={founders} />
        <div className="mt-10 grid gap-3 border-t border-white/15 pt-6 md:grid-cols-5">
          {founders.map((founder) => (
            <article id={founder.slug} key={founder.slug} className="scroll-mt-24 border-b border-white/15 pb-5 md:border-b-0">
              <div className="eyebrow mb-2">{founder.role}</div>
              <h2 className="text-lg">{founder.name}</h2>
              <p className="mt-2 text-sm leading-relaxed text-white/50">{founder.description}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
