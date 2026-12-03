"use client"

import Link from "next/link"
import { ArrowDown, ArrowUpRight } from "lucide-react"
import {
  motion,
  useMotionTemplate,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react"

interface HeroCorridorProps {
  /** Small discipline line shown above the studio name. */
  eyebrow?: string
  /** Exact studio name shown in the lower-left hero lockup. */
  brand?: string
  /** Studio positioning line shown below the name. */
  strapline?: string
  cta?: { text: string; href: string }
}

const HERO_SCROLL_HEIGHT = 720

export function HeroCorridor({
  eyebrow = "Architecture · Interior Design · Landscape Design",
  brand = "Pinnacle Design Studio",
  strapline = "Scaling architectural peaks with precision.",
  cta = { text: "View selected work", href: "/projects" },
}: HeroCorridorProps) {
  const { scrollY } = useScroll()
  const reduceMotion = useReducedMotion()

  const clipStart = useTransform(
    scrollY,
    [0, HERO_SCROLL_HEIGHT],
    reduceMotion ? [18, 18] : [24, 0],
  )
  const clipEnd = useTransform(
    scrollY,
    [0, HERO_SCROLL_HEIGHT],
    reduceMotion ? [76, 76] : [76, 100],
  )
  const backgroundSize = useTransform(
    scrollY,
    [0, HERO_SCROLL_HEIGHT + 360],
    reduceMotion ? ["112%", "112%"] : ["152%", "100%"],
  )
  const brandOpacity = useTransform(
    scrollY,
    reduceMotion ? [0, 1] : [HERO_SCROLL_HEIGHT * 0.72, HERO_SCROLL_HEIGHT * 0.94],
    reduceMotion ? [1, 1] : [0, 1],
  )
  const clipPath = useMotionTemplate`polygon(${clipStart}% ${clipStart}%, ${clipEnd}% ${clipStart}%, ${clipEnd}% ${clipEnd}%, ${clipStart}% ${clipEnd}%)`

  return (
    <section
      className="relative h-[calc(100svh+720px)] bg-black text-white"
      aria-label="Pinnacle Design Studio introduction"
    >
      <div className="sticky top-0 h-svh min-h-[620px] w-full overflow-hidden bg-black">
        <motion.div
          className="absolute inset-0 bg-black"
          style={{ clipPath, willChange: "clip-path" }}
        >
          <motion.div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat md:bg-[center_42%]"
            style={{
              backgroundImage: 'url("/hero/smooth-scroll-hero.jpg")',
              backgroundSize,
              willChange: "background-size",
            }}
          />
        </motion.div>

        <div className="container relative z-10 flex h-full items-end pb-24 pt-32 md:pb-28">
          <motion.div className="max-w-xl" style={{ opacity: brandOpacity }}>
            <p className="eyebrow mb-5 inline-block bg-black px-3 py-2 text-white/65">{eyebrow}</p>
            <h1 className="display max-w-2xl text-6xl leading-[.86] tracking-[-.045em] md:text-[8.5rem]">
              {brand}
            </h1>
            <p className="mt-7 max-w-md text-sm leading-relaxed text-white/70 md:text-base">
              {strapline}
            </p>
            <Link
              href={cta.href}
              className="pointer-events-auto mt-9 inline-flex items-center gap-3 border-b border-white/45 pb-3 text-[10px] uppercase tracking-[.18em] transition-colors hover:border-white hover:text-white"
            >
              {cta.text}
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </motion.div>
        </div>

        <div
          className="absolute bottom-7 right-6 z-10 flex items-center gap-3 text-[10px] uppercase tracking-[.22em] text-white/55 md:right-12"
          aria-hidden="true"
        >
          <ArrowDown size={15} />
          <span>Scroll</span>
        </div>
      </div>
    </section>
  )
}
