'use client';
import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

const links = [['About', '/#studio'], ['Gallery', '/projects'], ['Philosophy', '/#philosophy'], ['Founders', '/#founders'], ['Contact', '/contact']];
export function Nav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = open ? 'hidden' : previousOverflow;
    return () => { document.body.style.overflow = previousOverflow; };
  }, [open]);
  if (pathname?.startsWith('/projects/')) return null;
  return <>
    <header className="fixed inset-x-0 top-0 z-[210] border-b border-white/10 bg-[#0a0a0a]/70 backdrop-blur-md"><div className="container flex h-20 items-center justify-between">
      <Link href="/" className="group flex items-center gap-3" onClick={() => setOpen(false)}><Image src="/brand/pinnacle-mark.png" alt="" width={32} height={32} className="h-8 w-8 object-contain transition-transform duration-500 group-hover:rotate-6" /><span className="text-[11px] font-semibold tracking-[.18em]">PINNACLE <span className="opacity-50">DESIGN STUDIO</span></span></Link>
      <nav className="hidden items-center gap-7 md:flex">{links.map(([label, href]) => <Link key={label} href={href} className="text-[10px] uppercase tracking-[.16em] text-white/65 transition-colors hover:text-white">{label}</Link>)}</nav>
      <button aria-label={open ? 'Close menu' : 'Open menu'} className="md:hidden" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    </div></header>
    {open && <div className="fixed inset-0 z-[200] flex h-[100dvh] flex-col justify-end overflow-y-auto bg-[#0a0a0a] px-8 pb-12 pt-28 md:hidden"><div className="mb-10 text-[11px] uppercase tracking-[.16em] text-white/40">Navigate the archive</div>{links.map(([label, href], i) => <Link key={label} href={href} onClick={() => setOpen(false)} className="display border-t border-white/15 py-4 text-5xl">0{i + 1} <span className="ml-2">{label}</span></Link>)}</div>}
  </>;
}
