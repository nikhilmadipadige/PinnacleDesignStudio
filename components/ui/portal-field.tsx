'use client';
import type { CSSProperties } from 'react';
export type PortalFieldCollectionProps = { mode?: 'dark' | 'light'; speed?: number; opacity?: number; className?: string; style?: CSSProperties; monochrome?: boolean };
export default function PortalFieldCollection({ mode = 'dark', opacity = .7, className = '', style, monochrome = false }: PortalFieldCollectionProps) {
  return <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} style={{ opacity, ...style }}><div className={`absolute left-1/2 top-1/2 h-[70%] w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-[50%] border-[1px] ${mode === 'light' ? 'border-black/15' : monochrome ? 'border-white/15' : 'border-cyan-200/20'} shadow-[0_0_90px_rgba(91,152,153,.18),inset_0_0_60px_rgba(179,155,108,.08)]`} style={{ transform: 'translate(-50%, -50%) rotate(-8deg)', background: monochrome ? 'radial-gradient(ellipse at center, rgba(255,255,255,.04), transparent 62%)' : 'radial-gradient(ellipse at 35% 50%, rgba(72,122,165,.12), transparent 44%), radial-gradient(ellipse at 70% 50%, rgba(185,151,88,.09), transparent 42%)' }} /></div>;
}
