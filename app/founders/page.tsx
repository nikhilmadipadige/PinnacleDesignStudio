import type { Metadata } from 'next';
import { founders } from '@/data/founders';
import PortalFieldCollection from '@/components/ui/portal-field';
import { FoundersGlobe } from '@/components/founders-globe';
export const metadata: Metadata = { title: 'Our founders', description: 'Meet the founders and leadership team behind Pinnacle Design Studio.' };
export default function FoundersPage() { return <main className="relative overflow-hidden pb-32 pt-36 md:pt-48"><PortalFieldCollection className="top-0 h-[620px]" /><section className="container relative"><div className="text-center"><div className="eyebrow">Our founders</div><h1 className="display mx-auto mt-5 max-w-3xl text-7xl leading-[.84] md:text-[9rem]">The visionaries<br />behind Pinnacle.</h1><p className="mx-auto mt-8 max-w-lg text-sm leading-relaxed text-white/50">Drag or scroll the sphere to explore the leadership team steering our spatial architecture.</p></div><FoundersGlobe founders={founders} /></section></main>; }
