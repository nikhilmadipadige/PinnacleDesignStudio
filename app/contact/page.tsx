import type { Metadata } from 'next';
import { ArrowUpRight } from 'lucide-react';
import PortalFieldCollection from '@/components/ui/portal-field';
import { siteUrlFor } from '@/lib/site-url';
import { socialShareImage } from '@/lib/social-share-image';

export const metadata: Metadata = {
  title: { absolute: 'Contact | Pinnacle Design Studio, Hyderabad' },
  description: 'Get in touch with Pinnacle Design Studio in Hyderabad, India about architecture, interior design, collaborations, or a new commission.',
  alternates: { canonical: siteUrlFor('/contact') },
  openGraph: {
    title: 'Contact | Pinnacle Design Studio, Hyderabad',
    description: 'Get in touch with Pinnacle Design Studio in Hyderabad, India about architecture, interior design, collaborations, or a new commission.',
    type: 'website',
    url: siteUrlFor('/contact'),
    images: [socialShareImage],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact | Pinnacle Design Studio, Hyderabad',
    description: 'Get in touch with Pinnacle Design Studio in Hyderabad, India about architecture, interior design, collaborations, or a new commission.',
    images: [socialShareImage.url],
  },
};

const phoneNumber = '+91 98665 59836';

export default function ContactPage() {
  return <main className="relative min-h-screen overflow-hidden pb-32 pt-36 md:pt-48">
    <PortalFieldCollection className="top-0 h-[760px]" />
    <section className="container relative grid gap-20 md:grid-cols-[1fr_1.15fr]">
      <div>
        <div className="eyebrow mb-6">Start a conversation</div>
        <h1 className="display text-7xl leading-[.82] md:text-[9rem]">Let’s make<br /><span className="text-white/35">space.</span></h1>
        <p className="mt-16 max-w-md text-sm leading-relaxed text-white/55">For new commissions, collaborations, and everything in between.</p>
      </div>
      <div className="border-t border-white/20 pt-7">
        <div className="eyebrow mb-10">Direct contact</div>
        <div className="space-y-8">
          <a className="group block border-b border-white/20 pb-6" href="mailto:info@pinnacledesignstudio.in">
            <span className="meta block mb-3">Email</span>
            <span className="flex items-center justify-between gap-4 text-xl text-white transition-colors group-hover:text-white/65 md:text-3xl">info@pinnacledesignstudio.in <ArrowUpRight size={20} /></span>
          </a>
          <a className="group block border-b border-white/20 pb-6" href={`tel:${phoneNumber.replaceAll(' ', '')}`}>
            <span className="meta block mb-3">Phone</span>
            <span className="flex items-center justify-between gap-4 text-xl text-white transition-colors group-hover:text-white/65 md:text-3xl">{phoneNumber} <ArrowUpRight size={20} /></span>
          </a>
        </div>
        <p className="mt-10 max-w-sm text-sm leading-relaxed text-white/45">Hyderabad, Telangana - India</p>
        <div className="mt-8 flex flex-wrap gap-7">
          <a href="https://www.instagram.com/pinnacledesignstudio_" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-white/65 transition-colors hover:text-white">Instagram <ArrowUpRight size={14} /></a>
          <a href="https://www.youtube.com/@pinnacle_studio" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-white/65 transition-colors hover:text-white">YouTube <ArrowUpRight size={14} /></a>
        </div>
      </div>
    </section>
  </main>;
}
