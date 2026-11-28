"use client"

import Image from "next/image"
import Link from "next/link"
import { useRef, useState } from "react"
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
}

interface SelectedWorkFanProps {
  projects: FanProject[]
  className?: string
  /** Height (px) of the tallest card in the desktop fan. */
  maxHeight?: number
  /** Negative spacing that makes the desktop cards overlap. */
  spacing?: string
  /** Times the strip repeats in the mobile marquee. 2 is enough. */
  marqueeRepeat?: number
}

const SHADOW = `
  rgba(0, 0, 0, 0.01) 0.8px 0px 0.8px 0px,
  rgba(0, 0, 0, 0.03) 2.4px 0px 2.4px 0px,
  rgba(0, 0, 0, 0.08) 6.4px 0px 6.4px 0px,
  rgba(0, 0, 0, 0.25) 20px 0px 20px 0px
`

const CAPTION_GRADIENT = {
  backgroundImage:
    "linear-gradient(to top, rgba(0,0,0,0.85), rgba(0,0,0,0.1) 60%, transparent)",
}

export function SelectedWorkFan({
  projects,
  className,
  maxHeight = 120,
  spacing = "-space-x-72 md:-space-x-80",
  marqueeRepeat = 2,
}: SelectedWorkFanProps) {
  const [hovered, setHovered] = useState<number | null>(null)
  const fanRef = useRef<HTMLDivElement>(null)
  const marqueeRef = useRef<HTMLDivElement>(null)
  // Play the entrance only when the fan scrolls into view (not on page load).
  const fanSeen = useInView(fanRef, { once: true, margin: "0px 0px -15% 0px" })
  // Pause the mobile marquee while it is off-screen.
  const marqueeVisible = useInView(marqueeRef, { margin: "200px" })
  const reduceMotion = useReducedMotion()

  const total = projects.length
  const middle = Math.floor(total / 2)

  return (
    <div className={cn("relative", className)}>
      {/* Desktop: overlapping 3D fan */}
      <div ref={fanRef} className="relative hidden h-[400px] overflow-hidden md:block">
        <div className={cn("flex items-end justify-center pb-8 pt-40", spacing)}>
          {projects.map((project, index) => {
            const stagger = maxHeight - Math.abs(index - middle) * 20
            const isHovered = hovered === index
            const isOtherHovered = hovered !== null && !isHovered
            const y = isHovered ? -120 : isOtherHovered ? 0 : -stagger
            const visible = fanSeen || reduceMotion

            return (
              <motion.div
                key={project.slug}
                className="flex-shrink-0"
                style={{
                  zIndex: isHovered ? total + 1 : total - index,
                  rotateY: -45,
                  transformPerspective: 5000,
                }}
                initial={false}
                animate={visible ? { y, opacity: 1 } : { y: 200, opacity: 0 }}
                transition={{
                  duration: 0.2,
                  delay: hovered === null && !reduceMotion ? index * 0.05 : 0,
                  ease: [0.25, 0.1, 0.25, 1],
                }}
                onHoverStart={() => setHovered(index)}
                onHoverEnd={() => setHovered(null)}
              >
                <Link
                  href={`/projects/${project.slug}`}
                  aria-label={project.meta ? `${project.title}, ${project.meta}` : project.title}
                  onFocus={() => setHovered(index)}
                  onBlur={() => setHovered(null)}
                  className="group relative block aspect-video w-64 overflow-hidden rounded-lg outline-none transition-transform duration-300 hover:scale-105 focus-visible:scale-105 focus-visible:ring-2 focus-visible:ring-white/70 md:w-80 lg:w-96"
                  style={{ boxShadow: SHADOW }}
                >
                  <Image
                    src={project.image}
                    alt={project.alt}
                    fill
                    sizes="(min-width: 1024px) 384px, 320px"
                    className="object-cover"
                  />
                  <div
                    className="absolute inset-0 flex items-end justify-between gap-3 p-4 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
                    style={CAPTION_GRADIENT}
                  >
                    <div className="min-w-0">
                      <p className="truncate text-base font-medium text-white">{project.title}</p>
                      {project.meta ? (
                        <p className="mt-1 truncate text-[11px] uppercase tracking-[0.14em] text-neutral-300">
                          {project.meta}
                        </p>
                      ) : null}
                    </div>
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-white/30 text-white">
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            )
          })}
        </div>
      </div>

      {/* Mobile: auto-scrolling marquee (no 3D, cheap to render) */}
      <div ref={marqueeRef} className="block pb-8 md:hidden">
        <div className="flex overflow-hidden p-2 [--duration:40s] [--gap:1rem] [gap:var(--gap)] motion-reduce:overflow-x-auto">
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
                  href={`/projects/${project.slug}`}
                  tabIndex={copy > 0 ? -1 : undefined}
                  className="relative block aspect-video w-64 shrink-0 overflow-hidden rounded-lg"
                  style={{ boxShadow: SHADOW }}
                >
                  <Image
                    src={project.image}
                    alt={copy > 0 ? "" : project.alt}
                    fill
                    sizes="256px"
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
