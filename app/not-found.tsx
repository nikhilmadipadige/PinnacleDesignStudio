import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { siteUrlFor } from '@/lib/site-url';
import { socialShareImage } from '@/lib/social-share-image';

export const metadata: Metadata = {
  title: { absolute: '404 | Pinnacle Design Studio' },
  description: 'The requested page is unavailable. Return to Pinnacle Design Studio in Hyderabad, India to explore architecture and interior projects.',
  robots: { index: false, follow: false },
  alternates: { canonical: siteUrlFor('/404') },
  openGraph: {
    title: '404 | Pinnacle Design Studio',
    description: 'The requested page is unavailable. Return to Pinnacle Design Studio in Hyderabad, India to explore architecture and interior projects.',
    type: 'website',
    url: siteUrlFor('/404'),
    images: [socialShareImage],
  },
  twitter: {
    card: 'summary_large_image',
    title: '404 | Pinnacle Design Studio',
    description: 'The requested page is unavailable. Return to Pinnacle Design Studio in Hyderabad, India to explore architecture and interior projects.',
    images: [socialShareImage.url],
  },
};

const css = `
@keyframes nf-rise {
  from { opacity: 0; transform: translateY(16px); }
  to { opacity: 1; transform: none; }
}
.nf-rise {
  opacity: 0;
  animation: nf-rise 1s cubic-bezier(0.22, 1, 0.36, 1) forwards;
}
@media (prefers-reduced-motion: reduce) {
  .nf-rise { opacity: 1; animation: none; }
}
`;

export default function NotFound() {
  return (
    <main className="relative isolate flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-[#0a0a0a] px-6 pb-20 pt-32 text-center text-white">
      <style>{css}</style>

      <div
        className="nf-rise relative aspect-square w-[min(86vw,520px)]"
        style={{ mixBlendMode: 'screen', animationDelay: '0.05s' }}
      >
        <Image
          src="/404-grid.webp"
          alt="The number 404 drawn as large white letters standing on a perspective grid"
          fill
          priority
          unoptimized
          sizes="(max-width: 640px) 86vw, 520px"
          className="object-contain"
        />
      </div>

      <p
        className="nf-rise -mt-4 eyebrow mb-4 md:-mt-8"
        style={{ animationDelay: '0.25s' }}
      >
        Error 404
      </p>
      <h1
        className="nf-rise mt-4 max-w-[20ch] display text-5xl md:text-7xl"
        style={{ animationDelay: '0.35s' }}
      >
        This space hasn&rsquo;t been built yet.
      </h1>
      <p
        className="nf-rise mt-5 max-w-[44ch] text-[15px] leading-relaxed text-neutral-400"
        style={{ animationDelay: '0.45s' }}
      >
        The page you are looking for has moved, or never existed. Let us take you back to something that does.
      </p>

      <div
        className="nf-rise mt-10 flex flex-wrap items-center justify-center gap-4"
        style={{ animationDelay: '0.55s' }}
      >
        <Link
          href="/"
          className="inline-flex items-center rounded-full border border-white/20 bg-[#2a2a2a] px-6 py-3 text-sm text-neutral-100 transition-colors hover:bg-[#3a3a3a] focus-visible:ring-2 focus-visible:ring-white/70"
        >
          Back to home
        </Link>
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 px-2 py-3 text-sm text-neutral-300 transition-colors hover:text-white focus-visible:ring-2 focus-visible:ring-white/70"
        >
          See our projects
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </main>
  );
}
