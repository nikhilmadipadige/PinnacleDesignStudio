"use client"

import Image from "next/image"
import { useRef } from "react"
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react"
import { cn } from "@/lib/utils"

export interface PhilosophyLine {
  text: string
  /** Small paragraph shown under the line. */
  note?: string
}

export interface PhilosophyItem {
  title: string
  description: string
}

interface PhilosophySectionProps {
  id?: string
  /** The big staggered statement, split over three lines. */
  lines: PhilosophyLine[]
  /** The numbered list at the bottom left. */
  items: PhilosophyItem[]
  /** The giant vertical title on the right edge. */
  verticalWords?: [string, string]
  /** Optional dark background photo (shown in grayscale, very dim). */
  backgroundImage?: string
  unoptimized?: boolean
  /** Class for the display font used by the site's big headings (e.g. "font-serif"). */
  headingClassName?: string
  className?: string
}

const EASE = [0.22, 1, 0.36, 1] as const
// Each line sits a bit further right than the one above (static strings so Tailwind keeps them).
const INDENT = ["", "ml-[6vw] md:ml-[9vw]", "ml-[12vw] md:ml-[18vw]"]

export function PhilosophySection({
  id = "philosophy",
  lines,
  items,
  verticalWords = ["Studio", "philosophy"],
  backgroundImage,
  unoptimized = true,
  headingClassName = "font-serif",
  className,
}: PhilosophySectionProps) {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const bgY = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"])

  const show = { opacity: 1, y: 0 }
  const hidden = { opacity: 0, y: 28 }
  const view = { once: true, margin: "-10% 0px" }

  return (
    <section
      ref={ref}
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn("relative isolate flex min-h-[100svh] w-full overflow-hidden bg-[#0a0a0a] text-white", className)}
    >
      <h2 id={`${id}-title`} className="sr-only">
        {verticalWords.join(" ")}
      </h2>
      {backgroundImage ? (
        <motion.div
          aria-hidden="true"
          className="absolute inset-x-0 -inset-y-[8%] -z-20"
          style={{ y: reduce ? 0 : bgY, willChange: "transform" }}
        >
          <Image
            src={backgroundImage}
            alt=""
            fill
            sizes="100vw"
            unoptimized={unoptimized}
            className="object-cover grayscale"
            style={{ opacity: 0.28 }}
          />
        </motion.div>
      ) : null}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{ backgroundImage: "linear-gradient(to bottom, rgba(10,10,10,0.88), rgba(10,10,10,0.3) 45%, rgba(10,10,10,0.92))" }}
      />

      {/* Giant vertical title, reading from bottom to top */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-0 flex items-center pr-[2vw]"
        initial={reduce ? false : { opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1.4, ease: EASE }}
      >
        <p
          className="font-semibold leading-[0.9] tracking-[-0.04em] text-[#ececec] [font-size:min(clamp(3.5rem,21vw,13rem),10.5svh)] md:[font-size:min(18vw,16svh)]"
          style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
        >
          <span className="md:block">{verticalWords[0]}</span> <span className="md:block">{verticalWords[1]}</span>
        </p>
      </motion.div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1500px] flex-col justify-between gap-16 px-6 pb-16 pr-[26vw] pt-28 md:gap-24 md:px-12 md:pb-20 md:pr-[24vw] md:pt-36">
        {/* Staggered statement */}
        <h3 className={cn("flex flex-col", headingClassName)}>
          {lines.map((line, i) => (
            <span key={i} className={cn("block", INDENT[Math.min(i, INDENT.length - 1)])}>
              <span className="block overflow-hidden pb-[0.08em]">
                <motion.span
                  className="block text-[clamp(1.9rem,5.6vw,5rem)] font-medium leading-[1] tracking-[-0.03em]"
                  initial={reduce ? false : { y: "110%" }}
                  animate={{ y: 0 }}
                  whileInView={{ y: 0 }}
                  viewport={view}
                  transition={{ duration: 1, delay: i * 0.12, ease: EASE }}
                >
                  {line.text}
                </motion.span>
              </span>
              {line.note ? (
                <motion.span
                  className="mt-3 block max-w-[30ch] font-sans text-[12px] leading-relaxed tracking-normal text-neutral-400 md:text-[13px]"
                  initial={reduce ? false : { opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={view}
                  transition={{ duration: 1, delay: 0.5 + i * 0.12 }}
                >
                  {line.note}
                </motion.span>
              ) : null}
            </span>
          ))}
        </h3>

        {/* Numbered list */}
        <ol className="w-full max-w-[920px]">
          {items.map((item, i) => (
            <motion.li
              key={item.title}
              className="relative pb-7 pt-4 md:pb-9"
              initial={reduce ? false : hidden}
              whileInView={show}
              viewport={view}
              transition={{ duration: 0.9, delay: i * 0.12, ease: EASE }}
            >
              <motion.span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-px origin-left bg-white/30"
                initial={reduce ? false : { scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={view}
                transition={{ duration: 1.2, delay: i * 0.12, ease: EASE }}
              />
              <div className="grid gap-3 md:grid-cols-2 md:gap-10">
                <div>
                  <span className="block text-[11px] tracking-[0.18em] text-neutral-500">({String(i + 1).padStart(2, "0")})</span>
                  <p className="mt-2 text-[clamp(1.6rem,3.2vw,2.5rem)] font-medium leading-none tracking-[-0.02em]">{item.title}</p>
                </div>
                <p className="max-w-[40ch] text-[13px] leading-relaxed text-neutral-400 md:self-end">{item.description}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
