"use client"

import { motion, useReducedMotion } from "motion/react"
import { cn } from "@/lib/utils"

export interface PhilosophyItem {
  title: string
  description: string
}

interface PhilosophySectionProps {
  /** Keep the id the old section had, so the nav link still scrolls here. */
  id?: string
  eyebrow?: string
  heading: string
  intro?: string
  items: PhilosophyItem[]
  /** Pass the SAME classes the "Selected work" eyebrow uses. */
  eyebrowClassName?: string
  /** Pass the SAME classes the "Selected work" heading uses (font, size, weight). */
  headingClassName?: string
  /** Pass the SAME container classes the other sections use (width and side padding). */
  containerClassName?: string
  className?: string
}

const EASE = [0.22, 1, 0.36, 1] as const

export function PhilosophySection({
  id = "philosophy",
  eyebrow = "Studio philosophy",
  heading,
  intro,
  items,
  eyebrowClassName = "text-[11px] uppercase tracking-[0.22em] text-neutral-500",
  headingClassName = "font-serif text-[clamp(1.9rem,4.4vw,3.5rem)] font-medium leading-[1.08] tracking-[-0.02em]",
  containerClassName = "mx-auto w-full max-w-7xl",
  className,
}: PhilosophySectionProps) {
  const reduce = useReducedMotion()
  const view = { once: true, margin: "-10% 0px" }

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={cn("w-full bg-[#0a0a0a] px-6 py-24 text-white md:px-12 md:py-36", className)}
    >
      <div className={containerClassName}>
        <header className="grid gap-6 md:grid-cols-12 md:gap-10">
          <p className={cn("md:col-span-3", eyebrowClassName)}>{eyebrow}</p>
          <div className="md:col-span-9">
            <motion.h2
              id={`${id}-heading`}
              className={cn("max-w-[22ch]", headingClassName)}
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={view}
              transition={{ duration: 0.9, ease: EASE }}
            >
              {heading}
            </motion.h2>
            {intro ? (
              <motion.p
                className="mt-6 max-w-[52ch] text-[15px] leading-relaxed text-neutral-400"
                initial={reduce ? false : { opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={view}
                transition={{ duration: 0.9, delay: 0.15 }}
              >
                {intro}
              </motion.p>
            ) : null}
          </div>
        </header>

        <ol className="mt-16 md:mt-24 md:ml-[25%]">
          {items.map((item, i) => (
            <motion.li
              key={item.title}
              className="border-t border-white/15 py-7 md:py-9"
              initial={reduce ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={view}
              transition={{ duration: 0.8, delay: i * 0.08, ease: EASE }}
            >
              <div className="grid gap-3 md:grid-cols-[3rem_1fr_1fr] md:items-baseline md:gap-8">
                <span className="text-[11px] tracking-[0.18em] text-neutral-500">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="text-[clamp(1.35rem,2.4vw,1.9rem)] font-medium leading-tight tracking-[-0.01em]">
                  {item.title}
                </h3>
                <p className="max-w-[40ch] text-sm leading-relaxed text-neutral-400">{item.description}</p>
              </div>
            </motion.li>
          ))}
          <li aria-hidden="true" className="border-t border-white/15" />
        </ol>
      </div>
    </section>
  )
}
