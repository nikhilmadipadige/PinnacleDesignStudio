import type { Metadata } from 'next';
import { ArrowDownRight } from 'lucide-react';
import { siteUrlFor } from '@/lib/site-url';

export const metadata: Metadata = {
  title: { absolute: 'Studio Philosophy | Pinnacle Design Studio' },
  description: 'Pinnacle Design Studio in Hyderabad, India begins with place, then shapes proportion, material, light, and everyday life.',
  alternates: { canonical: siteUrlFor('/philosophy') },
  openGraph: {
    title: 'Studio Philosophy | Pinnacle Design Studio',
    description: 'Pinnacle Design Studio in Hyderabad, India begins with place, then shapes proportion, material, light, and everyday life.',
    type: 'website',
    url: siteUrlFor('/philosophy'),
  },
};
const principles = [['01', 'Begin with what is already there.', 'Every site carries a history, a climate, and a way of being used. We start by listening to those conditions before adding anything new.'], ['02', 'Make the ordinary exact.', 'The everyday details are where a project earns its character: the line of a threshold, the weight of a door, the way light meets a wall.'], ['03', 'Leave room for life.', 'Good architecture does not ask to be admired at every moment. It gives people enough generosity to make the space their own.']];
export default function PhilosophyPage() { return <main className="pb-32 pt-36 md:pt-48"><section className="container"><div className="eyebrow mb-7">A working philosophy</div><h1 className="display max-w-6xl text-7xl leading-[.82] md:text-[11rem]">The work is<br /><span className="text-white/35">in the looking.</span></h1><div className="mt-20 grid gap-10 md:grid-cols-[1fr_1.4fr]"><div><ArrowDownRight className="text-white/50" size={48} /></div><p className="max-w-2xl text-xl leading-relaxed text-white/65 md:text-3xl">We believe architecture becomes memorable through a series of attentive decisions. Not louder gestures, but better relationships between light, material, landscape, and the people who use a place.</p></div></section><section className="container mt-32 md:mt-52"><div className="eyebrow mb-10">Three principles</div><div>{principles.map(([number, title, copy]) => <div key={number} className="grid gap-5 border-t border-white/15 py-8 md:grid-cols-[80px_1fr_1fr] md:py-12"><span className="meta">{number}</span><h2 className="display text-4xl md:text-6xl">{title}</h2><p className="max-w-md text-base leading-relaxed text-white/50">{copy}</p></div>)}</div></section></main>; }
