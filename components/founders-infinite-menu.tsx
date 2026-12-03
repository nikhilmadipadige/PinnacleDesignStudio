'use client';

import dynamic from 'next/dynamic';
import Image from 'next/image';
import { useEffect, useMemo, useState } from 'react';
import type { Founder } from '@/data/founders';

const InfiniteMenu = dynamic(() => import('@/components/ui/infinite-menu'), { ssr: false });

export function FoundersInfiniteMenu({ founders, className = '' }: { founders: Founder[]; className?: string }) {
  const [webgl2, setWebgl2] = useState<boolean | null>(null);

  useEffect(() => {
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('webgl2');
    setWebgl2(Boolean(context));
    context?.getExtension('WEBGL_lose_context');
  }, []);

  const items = useMemo(() => founders.map((founder) => ({
    image: founder.image,
    link: founder.link,
    title: founder.name,
    description: founder.role,
  })), [founders]);

  if (webgl2 === null) return <div className="h-[560px] animate-pulse bg-white/[0.03]" aria-hidden="true" />;
  if (!webgl2) return <FallbackFounders founders={founders} />;
  return <div className={`relative h-[460px] w-full md:h-[540px] ${className}`}><InfiniteMenu items={items} /></div>;
}

function FallbackFounders({ founders }: { founders: Founder[] }) {
  return <div className="grid grid-cols-2 gap-3 py-12 md:grid-cols-5">{founders.map((founder) => <div key={founder.slug} className="group border border-white/15 bg-white/[0.03] p-3"><div className="relative aspect-square overflow-hidden bg-white/10"><Image src={founder.image} alt="" fill sizes="20vw" className="object-cover grayscale transition duration-500 group-hover:scale-105" /></div><div className="mt-3 text-sm">{founder.name}</div><div className="meta mt-1">{founder.role}</div></div>)}</div>;
}
