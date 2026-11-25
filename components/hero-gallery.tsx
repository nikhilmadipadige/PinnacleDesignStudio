'use client';
import { useRef, useState } from 'react';
import Image from 'next/image';
import { motion, useMotionValue, useSpring } from 'motion/react';

const images = [
  'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=86',
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=86',
  'https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1000&q=86',
  'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1000&q=86',
  'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=86',
  'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=86',
];
export function HeroGallery() {
  const [dragging, setDragging] = useState(false); const ref = useRef<HTMLDivElement>(null); const x = useMotionValue(0); const smooth = useSpring(x, { stiffness: 70, damping: 18 });
  return <div ref={ref} className="relative h-[54vh] min-h-[420px] overflow-hidden border-y border-white/15 bg-[#0d0d0d] touch-pan-y" onPointerDown={() => setDragging(true)} onPointerUp={() => setDragging(false)} onPointerLeave={() => setDragging(false)} onPointerMove={(e) => { if (dragging) x.set(x.get() + e.movementX * .6); }}>
    <div className="absolute inset-0 flex items-center justify-center [perspective:1100px]">{images.map((src, i) => <motion.div key={src} style={{ x: smooth, rotateY: (i - 2.5) * 7, translateZ: Math.max(0, 220 - Math.abs(i - 2.5) * 100), opacity: .28 + Math.max(0, 1 - Math.abs(i - 2.5) * .22) }} className="absolute h-[48vh] min-h-[340px] w-[42vw] min-w-[260px] max-w-[510px] overflow-hidden rounded-[3px] border border-white/15 shadow-2xl"><Image src={src} alt="Pinnacle architecture study" fill sizes="45vw" className="object-cover grayscale" priority={i < 3} /></motion.div>)}</div>
    <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-transparent to-[#0a0a0a]" />
    <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between md:bottom-8 md:left-8 md:right-8"><p className="meta max-w-[220px]">Images curve in from one edge, flatten at the centre, then fade away around the other.</p><span className="meta">Drag to explore ↔</span></div>
  </div>;
}
