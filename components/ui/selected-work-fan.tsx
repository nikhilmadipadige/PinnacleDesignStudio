"use client"

import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import { motion, useInView, useReducedMotion } from "motion/react"
import { ArrowUpRight } from "lucide-react"
import { cn } from "@/lib/utils"

export interface FanProject {
  slug: string
  title: string
  /** e.g. "Residential · Hilltop, India · 2024" */
  meta?: string
  image: string
  alt: string
  /** Optional archive or future detail destination for presentation-only sets. */
  href?: string
}

interface SelectedWorkFanProps {
  projects: FanProject[]
  className?: string
  /** Times the strip repeats in the mobile marquee. 2 is enough. */
  marqueeRepeat?: number
}

const PAD = 28 // px kept free at each side so tilted cards never clip
const ASPECT = 0.625 // card height / width (16:10)
const RISE = 150 // px of vertical room above the cards for lift
const AUTO_MS = 3200

const SHADOW = "0 30px 60px -20px rgba(0,0,0,0.8), 0 10px 24px -8px rgba(0,0,0,0.6)"
const CAPTION_GRADIENT = {
  backgroundImage:
    "linear-gradient(to top, rgba(0,0,0,0.88), rgba(0,0,0,0.1) 55%, transparent)",
}

export function SelectedWorkFan({
  projects,
  className,
  marqueeRepeat = 2,
}: SelectedWorkFanProps) {
  const router = useRouter()
  const reduceMotion = useReducedMotion()

  const fanRef = useRef<HTMLDivElement>(null)
  const marqueeRef = useRef<HTMLDivElement>(null)
  const seen = useInView(fanRef, { once: true, margin: "0px 0px -15% 0px" })
  const fanVisible = useInView(fanRef)
  const marqueeVisible = useInView(marqueeRef, { margin: "200px" })

  const n = projects.length
  const mid = Math.floor(n / 2)

  const [width, setWidth] = useState(0)
  const [hover, setHover] = useState<number | null>(null)
  const [auto, setAuto] = useState(mid)
  const [entered, setEntered] = useState(false)
  const skipNextClick = useRef(false)

  useEffect(() => {
    if (!seen) return
    const t = setTimeout(() => setEntered(true), 900)
    return () => clearTimeout(t)
  }, [seen])

  // Measure the container (only reports a width when the desktop fan is shown).
  useEffect(() => {
    const el = fanRef.current
    if (!el) return
    const ro = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  // Slow idle sweep through the projects until the visitor interacts.
  useEffect(() => {
    if (reduceMotion || hover !== null || !fanVisible || width === 0 || n < 2) return
    const id = setInterval(() => setAuto((a) => (a + 1) % n), AUTO_MS)
    return () => clearInterval(id)
  }, [reduceMotion, hover, fanVisible, width, n])

  // Geometry (all derived from the container width, so it fills any screen).
  const usable = Math.max(0, width - PAD * 2)
  const cardW = Math.min(600, Math.max(340, usable * 0.42))
  const cardH = cardW * ASPECT
  const step = n > 1 ? Math.max(0, (usable - cardW) / (n - 1)) : 0
  const midLeft = mid * step
  const midRight = midLeft + cardW

  // Pointer X -> card index. Purely geometric, so it never flickers when cards move.
  const indexFromX = (clientX: number) => {
    const rect = fanRef.current?.getBoundingClientRect()
    if (!rect || step === 0) return mid
    const x = clientX - rect.left - PAD
    if (x < midLeft) return Math.max(0, Math.floor(x / step))
    if (x <= midRight) return mid
    return Math.min(n - 1, mid + Math.ceil((x - midRight) / step))
  }

  const focused = hover ?? auto

  const onPointerMove = (e: React.PointerEvent) => {
    if (e.pointerType === "touch") return
    setHover(indexFromX(e.clientX))
  }

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType !== "touch") return
    const i = indexFromX(e.clientX)
    // First tap previews the card, second tap opens it.
    if (i !== hover) {
      setHover(i)
      skipNextClick.current = true
    }
  }

  const onClick = () => {
    if (skipNextClick.current) {
      skipNextClick.current = false
      return
    }
    if (hover !== null) router.push(projects[hover].href ?? `/projects/${projects[hover].slug}`)
  }

  const spring = reduceMotion
    ? { duration: 0 }
    : { type: "spring" as const, stiffness: 240, damping: 28, mass: 0.9 }

  return (
    <div className={cn("relative", className)}>
      {/* Desktop: one shared-perspective 3D fan */}
      <div
        ref={fanRef}
        className={cn("relative hidden overflow-hidden md:block", hover !== null && "cursor-pointer")}
        style={{
          perspective: 1800,
          height: width > 0 ? cardH + RISE + 24 : 460,
        }}
        onPointerMove={onPointerMove}
        onPointerDown={onPointerDown}
        onPointerLeave={() => setHover(null)}
        onClick={onClick}
      >
        {width > 0 &&
          projects.map((project, i) => {
            const dist = Math.abs(i - mid)
            const isFocused = focused === i
            const baseLift = mid > 0 ? 90 * (1 - Math.pow(dist / mid, 1.4)) : 0
            const tilt = isFocused || mid === 0 ? 0 : ((mid - i) / mid) * 22
            const show = seen || reduceMotion

            return (
              <motion.div
                key={project.slug}
                className="absolute bottom-0"
                style={{
                  left: PAD + i * step,
                  width: cardW,
                  zIndex: isFocused ? n + 1 : n - dist,
                }}
                initial={false}
                animate={
                  show
                    ? { y: -(isFocused ? 130 : baseLift), rotateY: tilt, scale: isFocused ? 1.05 : 1, opacity: 1 }
                    : { y: 160, rotateY: tilt, scale: 1, opacity: 0 }
                }
                transition={{ ...spring, delay: !entered && !reduceMotion ? i * 0.05 : 0 }}
              >
                <Link
                  href={project.href ?? `/projects/${project.slug}`}
                  aria-label={project.meta ? `${project.title}, ${project.meta}` : project.title}
                  onFocus={() => setHover(i)}
                  onBlur={() => setHover(null)}
                  className="pointer-events-none relative block overflow-hidden rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                  style={{ height: cardH, boxShadow: SHADOW }}
                >
                  <Image
                    src={project.image}
                    alt={project.alt}
                    fill
                    sizes="(min-width: 1024px) 560px, 40vw"
                    className="object-cover"
                  />
                  <div
                    className="absolute inset-0 bg-black transition-opacity duration-500"
                    style={{ opacity: isFocused ? 0 : 0.38 }}
                  />
                  <div
                    className="absolute inset-0 flex items-end justify-between gap-4 p-5 transition-opacity duration-300"
                    style={{ ...CAPTION_GRADIENT, opacity: isFocused ? 1 : 0 }}
                    aria-hidden="true"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-xl font-medium text-white">{project.title}</p>
                      {project.meta ? (
                        <p className="mt-1 truncate text-[11px] uppercase tracking-[0.16em] text-neutral-300">
                          {project.meta}
                        </p>
                      ) : null}
                    </div>
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-white/30 text-white">
                      <ArrowUpRight className="size-4" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            )
          })}
      </div>

      {/* Mobile: auto-scrolling marquee (no 3D, cheap to render) */}
      <div ref={marqueeRef} className="block pb-8 md:hidden">
        <div className="flex overflow-hidden p-2 [--duration:45s] [--gap:1rem] [gap:var(--gap)] motion-reduce:overflow-x-auto">
          {Array.from({ length: marqueeRepeat }).map((_, copy) => (
            <div
              key={copy}
              aria-hidden={copy > 0}
              className="pinnacle-marquee flex shrink-0 [gap:var(--gap)]"
              style={{ animationPlayState: marqueeVisible ? "running" : "paused" }}
            >
              {projects.map((project) => (
                <Link
                  key={`${copy}-${project.slug}`}
                  href={project.href ?? `/projects/${project.slug}`}
                  tabIndex={copy > 0 ? -1 : undefined}
                  className="relative block aspect-[16/10] w-[78vw] max-w-[340px] shrink-0 overflow-hidden rounded-xl"
                  style={{ boxShadow: SHADOW }}
                >
                  <Image
                    src={project.image}
                    alt={copy > 0 ? "" : project.alt}
                    fill
                    sizes="(max-width: 768px) 78vw, 340px"
                    className="object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-3" style={CAPTION_GRADIENT}>
                    <p className="truncate text-sm font-medium text-white">{project.title}</p>
                  </div>
                </Link>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
