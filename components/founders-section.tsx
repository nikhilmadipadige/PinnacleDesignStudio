"use client"

import dynamic from "next/dynamic"
import { cn } from "@/lib/utils"
import { useEffect, useMemo, useState } from "react"

// The globe is WebGL, so it is only loaded in the browser.
const InfiniteMenu = dynamic(() => import("@/components/ui/infinite-menu"), {
  ssr: false,
  loading: () => <div className="h-full w-full bg-black" />,
})

export interface Founder {
  slug: string
  name: string
  role: string
  /** Square, grayscale photo. Same-origin path, e.g. /founders/ar-nikhil.jpg */
  image: string
}

interface FoundersSectionProps {
  founders: readonly Founder[]
  id?: string
  /** Class for the display font used by the site's big headings (e.g. "font-serif"). */
  headingClassName?: string
  /** Milliseconds between automatic turns of the globe. */
  autoRotateMs?: number
  className?: string
}

const css = `
@keyframes globe-prism-spin { to { transform: rotate(360deg); } }
.globe-prism { animation: globe-prism-spin 46s linear infinite; will-change: transform; }
@media (prefers-reduced-motion: reduce) { .globe-prism { animation: none; } }
`

/**
 * Blue light behind the globe that splits like a prism (cyan to blue to violet). Pure CSS, no WebGL.
 * It only ever draws inside the globe card (the card clips it and isolates its blending).
 */
function GlobeGlow() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden" style={{ mixBlendMode: "screen" }}>
      <style>{css}</style>
      {/* Soft blue core */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(60% 55% at 50% 50%, rgba(40,90,255,0.34), rgba(40,90,255,0.12) 45%, rgba(40,90,255,0) 72%)",
        }}
      />
      {/* Slowly turning spectrum beams (blurred once, then only rotated) */}
      <div
        className="globe-prism absolute left-1/2 top-1/2 h-[150%] w-[150%] -translate-x-1/2 -translate-y-1/2 blur-[28px] md:blur-[44px]"
        style={{
          backgroundImage:
            "conic-gradient(from 200deg at 50% 50%, rgba(0,0,0,0) 0deg, rgba(60,220,255,0.22) 45deg, rgba(90,160,255,0.38) 75deg, rgba(110,120,255,0.34) 100deg, rgba(170,110,255,0.26) 125deg, rgba(0,0,0,0) 165deg, rgba(0,0,0,0) 360deg)",
        }}
      />
    </div>
  )
}

export function FoundersSection({
  founders,
  id = "founders",
  headingClassName = "font-serif",
  autoRotateMs = 3000,
  className,
}: FoundersSectionProps) {
  const items = useMemo(
    () =>
      founders.map((f) => ({
        image: f.image,
        link: `#${f.slug}`,
        title: f.name,
        description: f.role,
      })),
    [founders],
  )
  const [menuItems, setMenuItems] = useState<typeof items | null>(null)

  useEffect(() => {
    if (!items.length) {
      setMenuItems([])
      return
    }

    // The globe settles on slot 3 at startup; put a different founder there on each refresh.
    const initialSlot = Math.min(3, items.length - 1)
    const storageKey = "pinnacle-founders-last-initial"
    let previousLink: string | null = null

    try {
      previousLink = window.sessionStorage.getItem(storageKey)
    } catch {
      // Storage may be disabled; the initial founder is still randomized for this load.
    }

    const excludedLink = previousLink ?? items[initialSlot]?.link
    const candidates = items.filter((item) => item.link !== excludedLink)
    const pool = candidates.length ? candidates : items
    const selected = pool[Math.floor(Math.random() * pool.length)]
    const selectedIndex = items.findIndex((item) => item.link === selected.link)
    const offset = (selectedIndex - initialSlot + items.length) % items.length
    const randomizedItems = items.map((_, index) => items[(index + offset) % items.length])

    try {
      window.sessionStorage.setItem(storageKey, selected.link)
    } catch {
      // Keep the globe usable if browser storage is unavailable.
    }

    setMenuItems(randomizedItems)
  }, [items])

  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn("relative w-full scroll-mt-24 bg-[#0a0a0a] px-4 py-20 text-white md:px-8 md:py-28", className)}
    >
      <div className="mx-auto max-w-[1200px] text-center">
        <p className="text-[11px] uppercase tracking-[0.22em] text-neutral-500">Our founders</p>
        <h2
          id={`${id}-title`}
          className={cn("mt-4 text-[clamp(2rem,5vw,3.75rem)] font-medium leading-[1.05] tracking-[-0.02em]", headingClassName)}
        >
          The visionaries behind Pinnacle Design Studio
        </h2>
        <p className="mx-auto mt-5 max-w-[48ch] text-sm leading-relaxed text-neutral-400">
          Drag the sphere to explore the leadership team steering our spatial architecture.
        </p>
      </div>

      {/* Sized for the best result: a little taller than wide on phones (room for the caption), a wide stage on desktop */}
      <div className="relative isolate mx-auto mt-10 h-[min(108vw,560px)] w-full max-w-[1200px] overflow-hidden rounded-2xl border border-white/10 bg-black md:mt-14 md:h-[clamp(480px,70svh,700px)]">
        {menuItems ? (
          <InfiniteMenu items={menuItems} autoRotateMs={autoRotateMs} />
        ) : (
          <div className="h-full w-full bg-black" />
        )}
        <GlobeGlow />
        {/*
          Phones only: the globe takes every touch (touch-action none) so a drag always turns it.
          These two thin strips at the very top and bottom of the card are scroll handles, so a
          visitor can always scroll the page past the globe by swiping from the card's edge.
        */}
        <div aria-hidden="true" className="absolute inset-x-0 top-0 z-[5] h-7 md:hidden" style={{ touchAction: "pan-y" }} />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 z-[5] h-3 md:hidden" style={{ touchAction: "pan-y" }} />
      </div>

      {/* Names as plain text for screen readers and search engines */}
      <ul className="sr-only">
        {founders.map((f) => (
          <li key={f.slug} id={f.slug}>
            {f.name}, {f.role}
          </li>
        ))}
      </ul>
    </section>
  )
}
