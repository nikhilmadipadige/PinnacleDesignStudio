'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';

const HERO = '/hero/smooth-scroll-hero.jpg';

export function LoadingGate({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem('pinnacle-loaded')) {
      setReady(true);
      return;
    }

    const image = new window.Image();
    const done = () => {
      sessionStorage.setItem('pinnacle-loaded', '1');
      setReady(true);
    };

    image.onload = done;
    image.onerror = done;
    image.src = HERO;
    const fallback = window.setTimeout(done, 2200);

    return () => window.clearTimeout(fallback);
  }, []);

  return (
    <>
      {!ready && (
        <div className="fixed inset-0 z-[100] grid place-items-center bg-[#0a0a0a]">
          <div className="w-[min(280px,70vw)]">
            <Image
              src="/brand/pinnacle-mark.png"
              alt="Pinnacle Design Studio"
              width={72}
              height={72}
              className="mx-auto mb-5 h-16 w-16 object-contain"
              priority
            />
            <div className="h-px overflow-hidden bg-white/15">
              <div className="h-full w-full origin-left animate-[load_1.8s_ease-in-out_forwards] bg-white" />
            </div>
          </div>
        </div>
      )}
      <div className={ready ? 'opacity-100 transition-opacity duration-700' : 'opacity-0'}>
        {children}
      </div>
    </>
  );
}
