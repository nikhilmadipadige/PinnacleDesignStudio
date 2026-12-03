"use client"

import Link from "next/link"
import { ArrowDown, ArrowUpRight } from "lucide-react"
import SideRays from "@/components/SideRays"

interface HeroCorridorProps {
  /** Small discipline line shown above the studio name. */
  eyebrow?: string
  /** Exact studio name shown in the lower-left hero lockup. */
  brand?: string
  /** Studio positioning line shown below the name. */
  strapline?: string
  cta?: { text: string; href: string }
}

export function HeroCorridor({
  eyebrow = "Architecture · Interior Design · Landscape Design",
  brand = "Pinnacle Design Studio",
  strapline = "Scaling architectural peaks with precision.",
  cta = { text: "View selected work", href: "/projects" },
}: HeroCorridorProps) {
  return (
    <section className="relative min-h-[min(920px,100svh)] overflow-hidden bg-black text-white">
      <div className="absolute inset-0" aria-hidden="true">
        <SideRays
          className="opacity-80"
          rayColor1="#ffffff"
          rayColor2="#ffffff"
          blend={0.48}
          origin="right"
          speed={1.35}
          intensity={1.55}
          spread={1.3}
          density={7}
          sharpness={0.86}
          falloff={1.8}
          glow={1.25}
          saturation={0}
          dust={0.08}
          followMouse={false}
          maxDevicePixelRatio={1.5}
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_48%,rgba(255,255,255,.14),transparent_38%),linear-gradient(180deg,rgba(0,0,0,.1),#000_88%)]" />
        <div className="pinnacle-prism absolute left-[66%] top-[20%] h-[58%] w-[42%] -translate-x-1/2 opacity-80 md:left-[70%] md:h-[68%] md:w-[34%]">
          <div className="absolute -inset-10 bg-white/[0.08] blur-3xl" style={{ clipPath: "polygon(50% 0%, 100% 100%, 0% 100%)" }} />
          <div className="absolute inset-0 bg-white/[0.16] blur-[2px]" style={{ clipPath: "polygon(50% 0%, 100% 100%, 0% 100%)" }} />
          <div className="absolute inset-[1px] bg-gradient-to-br from-white/90 via-white/20 to-transparent" style={{ clipPath: "polygon(50% 0%, 100% 100%, 0% 100%)" }} />
          <div className="absolute inset-[2px] bg-black/25" style={{ clipPath: "polygon(50% 3%, 96% 98%, 4% 98%)" }} />
          <div className="absolute left-1/2 top-[6%] h-[94%] w-px -translate-x-1/2 origin-top rotate-[18deg] bg-white/60 blur-[1px]" />
        </div>
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black via-black/45 to-transparent" />
      </div>

      <div className="container relative z-10 flex min-h-[min(920px,100svh)] items-end pb-24 pt-32 md:pb-28">
        <div className="max-w-xl">
          <p className="eyebrow mb-5 text-white/55">{eyebrow}</p>
          <h1 className="display max-w-2xl text-6xl leading-[.86] tracking-[-.045em] md:text-[8.5rem]">
            {brand}
          </h1>
          <p className="mt-7 max-w-md text-sm leading-relaxed text-white/60 md:text-base">
            {strapline}
          </p>
          <Link href={cta.href} className="mt-9 inline-flex items-center gap-3 border-b border-white/35 pb-3 text-[10px] uppercase tracking-[.18em] transition-colors hover:border-white hover:text-white">
            {cta.text}
            <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </div>

      <div className="absolute bottom-7 right-6 z-10 flex items-center gap-3 text-[10px] uppercase tracking-[.22em] text-white/40 md:right-12" aria-hidden="true">
        <ArrowDown size={15} />
        <span>Scroll</span>
      </div>
    </section>
  )
}
