'use client';
import { useEffect } from 'react';
import Lenis from 'lenis';
export function SmoothScroll() { useEffect(() => { if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || window.matchMedia('(pointer: coarse)').matches) return; const lenis = new Lenis({ lerp: .08, smoothWheel: true }); let frame = 0; const raf = (time: number) => { lenis.raf(time); frame = requestAnimationFrame(raf); }; frame = requestAnimationFrame(raf); return () => { cancelAnimationFrame(frame); lenis.destroy(); }; }, []); return null; }
