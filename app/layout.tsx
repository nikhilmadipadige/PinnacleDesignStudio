import type { Metadata } from 'next';
import { Instrument_Serif, Inter_Tight } from 'next/font/google';
import './globals.css';
import { Nav } from '@/components/nav';
import { SmoothScroll } from '@/components/smooth-scroll';
import { SITE_URL, siteUrlFor } from '@/lib/site-url';
import { socialShareImage } from '@/lib/social-share-image';

const display = Instrument_Serif({ subsets: ['latin'], variable: '--font-display', weight: '400' });
const sans = Inter_Tight({ subsets: ['latin'], variable: '--font-sans', weight: ['400', '500', '600'] });
export const metadata: Metadata = {
  title: { default: 'Pinnacle Design Studio | Hyderabad', template: '%s | Pinnacle Design Studio' },
  description: 'Pinnacle Design Studio in Hyderabad, India works across architecture, interiors, and the public realm.',
  metadataBase: SITE_URL,
  icons: { icon: [{ url: '/favicon.ico', sizes: 'any' }, { url: '/favicon.png', type: 'image/png', sizes: '512x512' }] },
  openGraph: {
    title: 'Pinnacle Design Studio | Hyderabad',
    description: 'Pinnacle Design Studio in Hyderabad, India works across architecture, interiors, and the public realm.',
    type: 'website',
    url: siteUrlFor('/'),
    images: [socialShareImage],
  },
  twitter: { card: 'summary_large_image', images: [socialShareImage.url] },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en" className={`${display.variable} ${sans.variable}`}><body id="site-top"><SmoothScroll /><Nav />{children}</body></html>; }
