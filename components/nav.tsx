'use client';
import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

const links = [['About', '/#studio'], ['Gallery', '/projects'], ['Philosophy', '/philosophy'], ['Founders', '/founders'], ['Contact', '/contact']];
export function Nav() {
  const [open, setOpen] = useState(false);
  return <>
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#0a0a0a]/70 backdrop-blur-md"><div className="container flex h-20 items-center justify-between">
      <Link href="/" className="group flex items-center gap-3" onClick={() => setOpen(false)}><Image src="/brand/pinnacle-mark.png" alt="Pinnacle Design Studio" width={32} height={32} className="h-8 w-8 object-contain transition-transform duration-500 group-hover:rotate-6" /><span className="text-[11px] font-semibold tracking-[.18em]">PINNACLE <span className="opacity-50">/ DESIGN STUDIO</span></span></Link>
      <nav className="hidden items-center gap-7 md:flex">{links.map(([label, href]) => <Link key={label} href={href} className="text-[10px] uppercase tracking-[.16em] text-white/65 transition-colors hover:text-white">{label}</Link>)}<Link href="/contact" className="flex items-center gap-2 border border-white/35 px-4 py-2 text-[10px] uppercase tracking-[.16em] transition hover:bg-white hover:text-black">Enquire <ArrowUpRight size={13} /></Link></nav>
      <button aria-label={open ? 'Close menu' : 'Open menu'} className="md:hidden" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    </div></header>
    {open && <div className="fixed inset-0 z-40 flex flex-col justify-end bg-[#0a0a0a] px-8 pb-12 pt-28 md:hidden"><div className="mb-10 text-[11px] uppercase tracking-[.16em] text-white/40">Navigate the archive</div>{links.map(([label, href], i) => <Link key={label} href={href} onClick={() => setOpen(false)} className="display border-t border-white/15 py-4 text-5xl">0{i + 1} <span className="ml-2">{label}</span></Link>)}</div>}
  </>;
}
