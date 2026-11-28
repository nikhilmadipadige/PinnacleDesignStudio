'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { motion, motionValue, useMotionValueEvent, type MotionValue } from 'motion/react';

const images = [
  ['photo-1600607687939-ce8a6c25118c', 'Sunlit interior with long stone wall'],
  ['photo-1600585154340-be6161a56a0c', 'Concrete house framed by planting'],
  ['photo-1600607688969-a5bfcd646154', 'Quiet living room in natural light'],
  ['photo-1600566753190-17f0baa2a6c3', 'Timber and shadow interior detail'],
  ['photo-1600210492486-724fe5c67fb0', 'Material study with warm joinery'],
  ['photo-1600607687920-4e2a09cf159d', 'Courtyard house in soft daylight'],
  ['photo-1497366754035-f200968a6e72', 'Modern workplace with deep perspective'],
  ['photo-1510798831971-661eb04b3739', 'Cabin opening to a distant landscape'],
].map(([id, alt]) => [`https://images.unsplash.com/${id}?auto=format&fit=crop&w=720&q=86`, alt] as const);

const CARD_WIDTH = 300;
const GAP = 14;
const SPACING = CARD_WIDTH + GAP;
const MOBILE_CARD_WIDTH = 260;
const MOBILE_GAP = 16;
const CARD_RATIO = 0.56;

function wrap(value: number, total: number) {
  let next = value;
  while (next < -total / 2) next += total;
  while (next > total / 2) next -= total;
  return next;
}

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReduced(query.matches);
    sync();
    query.addEventListener('change', sync);
    return () => query.removeEventListener('change', sync);
  }, []);
  return reduced;
}

export function HeroGallery() {
  const rootRef = useRef<HTMLDivElement>(null);
  const position = useRef<MotionValue<number>>(motionValue(0));
  const [renderPosition, setRenderPosition] = useState(0);
  const [mobile, setMobile] = useState(false);
  const reducedMotion = useReducedMotion();
  const dragging = useRef(false);
  const pointerId = useRef<number | null>(null);
  const lastX = useRef(0);
  const velocity = useRef(0);
  const raf = useRef<number | null>(null);
  const lastFrame = useRef(0);
  const total = SPACING * images.length;

  useMotionValueEvent(position.current, 'change', setRenderPosition);

  useEffect(() => {
    const query = window.matchMedia('(max-width: 767px)');
    const sync = () => setMobile(query.matches);
    sync();
    query.addEventListener('change', sync);
    return () => query.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    const tick = (time: number) => {
      const elapsed = Math.min(32, time - (lastFrame.current || time));
      lastFrame.current = time;
      if (!dragging.current) {
        if (!reducedMotion) position.current.set(position.current.get() - elapsed * 0.012);
        if (Math.abs(velocity.current) > 0.02) {
          position.current.set(position.current.get() + velocity.current * elapsed);
          velocity.current *= Math.pow(0.88, elapsed / 16);
        } else velocity.current = 0;
      }
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => { if (raf.current) cancelAnimationFrame(raf.current); };
  }, [reducedMotion]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const onWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaX) < Math.abs(event.deltaY)) return;
      event.preventDefault();
      position.current.set(position.current.get() - event.deltaX * 0.45);
    };
    root.addEventListener('wheel', onWheel, { passive: false });
    return () => root.removeEventListener('wheel', onWheel);
  }, []);

  const begin = (event: React.PointerEvent<HTMLDivElement>) => {
    dragging.current = true;
    pointerId.current = event.pointerId;
    lastX.current = event.clientX;
    velocity.current = 0;
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const move = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging.current || pointerId.current !== event.pointerId) return;
    const delta = event.clientX - lastX.current;
    lastX.current = event.clientX;
    velocity.current = delta / 16;
    position.current.set(position.current.get() + delta);
    event.preventDefault();
  };
  const end = (event: React.PointerEvent<HTMLDivElement>) => {
    if (pointerId.current === event.pointerId) {
      dragging.current = false;
      pointerId.current = null;
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  return <div ref={rootRef} className="hero-card relative h-[440px] w-full overflow-hidden rounded-2xl border border-[#1f1f1f] bg-[#0a0a0a] md:h-[560px]" onPointerDown={begin} onPointerMove={move} onPointerUp={end} onPointerCancel={end}>
    <div className="pointer-events-none absolute inset-x-0 top-11 z-20 text-center md:top-14"><h1 className="font-sans text-[clamp(36px,5vw,64px)] font-semibold leading-[.92] tracking-[-.045em] text-white">Every frame,<br />brought into focus.</h1></div>
    <div className="pointer-events-none absolute inset-x-0 top-[132px] h-[230px] [perspective:1200px] md:top-[130px] md:h-[230px]">
      {images.map(([src, alt], index) => {
        const spacing = mobile ? MOBILE_CARD_WIDTH + MOBILE_GAP : SPACING;
        const cardWidth = mobile ? MOBILE_CARD_WIDTH : CARD_WIDTH;
        const raw = (index - (images.length - 1) / 2) * spacing + (renderPosition % (spacing * images.length));
        const x = wrap(raw, spacing * images.length);
        const d = x / spacing;
        const abs = Math.abs(d);
        const rotate = Math.max(-38, Math.min(38, -d * 16));
        const opacity = d > 1.9 ? Math.max(0, 1 - (d - 1.9) * 1.55) : d < -2.9 ? .72 : 1;
        const translateZ = Math.max(-54, 112 - abs * 40);
        const translateY = Math.min(20, abs * 7);
        const scale = 1 + Math.min(.09, abs * .028);
        return <motion.div key={`${src}-${index}`} className="absolute left-1/2 top-1/2 overflow-hidden rounded-[20px] border border-white/15 bg-white/5 shadow-2xl" style={{ width: cardWidth, height: cardWidth * CARD_RATIO, transform: `translate3d(calc(-50% + ${x}px), calc(-50% + ${translateY}px), ${translateZ}px) rotateY(${rotate}deg) scale(${scale})`, opacity, zIndex: Math.round(100 - abs * 10) }}><Image src={src} alt={alt} fill sizes="360px" className="object-cover saturate-[1.12]" priority={index < 4} /></motion.div>;
      })}
    </div>
    <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-[16%] bg-gradient-to-r from-[#0a0a0a] to-transparent" />
    <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-[28%] bg-gradient-to-l from-[#0a0a0a] via-[#0a0a0a]/90 to-transparent" />
    <p className="pointer-events-none absolute inset-x-5 bottom-9 z-20 mx-auto max-w-[30ch] text-center text-[13px] leading-snug text-[#a1a1a1] md:bottom-11">Images curve in from one edge, flatten out at the centre, then fade away round the other.</p>
    <div className="pointer-events-none absolute bottom-3 left-1/2 hidden -translate-x-1/2 text-[18px] text-white/70 md:block">✦</div>
  </div>;
}
