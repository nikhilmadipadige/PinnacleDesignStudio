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
}

interface SelectedWorkFanProps {
  projects: FanProject[]
  className?: string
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

export function SelectedWorkFan({ projects, className }: SelectedWorkFanProps) {
  const router = useRouter()
  const reduceMotion = useReducedMotion()

  const fanRef = useRef<HTMLDivElement>(null)
  const seen = useInView(fanRef, { once: true, margin: "0px 0px -15% 0px" })
  const fanVisible = useInView(fanRef)

  const n = projects.length
  const mid = Math.floor(n / 2)

  const [width, setWidth] = useState(0)
  const [hover, setHover] = useState<number | null>(null) // set by pointer or keyboard
  const [auto, setAuto] = useState(mid) // idle sweep when nobody is interacting
  const [entered, setEntered] = useState(false) // true once the entrance stagger is over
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

  // Pointer X -> card index. Purely geometric, so it never flickers when cards move (the old version hit-tested the moving cards).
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
    if (hover !== null) router.push(`/projects/${projects[hover].slug}`)
  }

  const spring = reduceMotion
    ? { duration: 0 }
    : { type: "spring" as const, stiffness: 240, damping: 28, mass: 0.9 }

  return (
    <div className={cn("relative", className)}>
      {/* Desktop: one shared-perspective 3D fan */}
      <div
        ref={fanRef}
        className={cn(
          "relative hidden overflow-hidden md:block",
          hover !== null && "cursor-pointer"
        )}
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
                  href={`/projects/${project.slug}`}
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
                  {/* Dim the cards that are not in focus */}
                  <div
                    className="absolute inset-0 bg-black transition-opacity duration-500"
                    style={{ opacity: isFocused ? 0 : 0.38 }}
                  />
                  {/* Caption: only the focused card shows one */}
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

      {/* Phones: the same fan design, driven by swiping (see MobileFan below) */}
      <div className="md:hidden">
        <MobileFan projects={projects} />
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Phones: the same fan, as a swipeable, endless coverflow             */
/* ------------------------------------------------------------------ */

const mod = (a: number, n: number) => ((a % n) + n) % n
/** Shortest signed distance from f to index i around a ring of n items. */
const ringOffset = (i: number, f: number, n: number) => {
  let r = mod(i - f, n)
  if (r > n / 2) r -= n
  return r
}
const clampNum = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v))

function MobileFan({ projects }: { projects: FanProject[] }) {
  const router = useRouter()
  const reduceMotion = useReducedMotion()
  const reduceRef = useRef(false)
  reduceRef.current = !!reduceMotion

  const n = projects.length
  const mid = Math.floor(n / 2)
  const rootRef = useRef<HTMLDivElement>(null)
  const cardEls = useRef<(HTMLDivElement | null)[]>([])
  const dimEls = useRef<(HTMLDivElement | null)[]>([])
  const capEls = useRef<(HTMLDivElement | null)[]>([])
  const seen = useInView(rootRef, { once: true, margin: "0px 0px -10% 0px" })
  const visible = useInView(rootRef, { margin: "150px" })
  const visibleRef = useRef(false)
  visibleRef.current = visible

  const [width, setWidth] = useState(0)
  const cardW = Math.min(width * 0.62, 280)
  const cardH = cardW * 1.25
  const step = cardW * 0.42
  const geo = useRef({ step: 0 })
  geo.current = { step }

  const s = useRef({
    f: mid,
    target: mid,
    dragging: false,
    running: false,
    last: 0,
    enterStart: 0,
    interactedAt: 0,
  })
  const kickRef = useRef<() => void>(() => {})
  const applyRef = useRef<(now: number) => void>(() => {})

  /* measure */
  useEffect(() => {
    const el = rootRef.current
    if (!el) return
    const ro = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  /* Positions every card from one continuous number, s.f (the card in focus). Only transforms and opacity. */
  applyRef.current = (now: number) => {
    const st = s.current
    const stp = geo.current.step
    for (let i = 0; i < n; i++) {
      const el = cardEls.current[i]
      if (!el) continue
      const r = ringOffset(i, st.f, n)
      const a = Math.abs(r)
      const side = Math.sign(r)
      const x = side * (Math.min(a, 1) * stp + Math.max(0, a - 1) * stp * 0.62)
      const lift = 34 * (1 - Math.min(a, 3) / 3) + 26 * Math.max(0, 1 - a)
      const rot = clampNum(-r * 24, -38, 38)
      const scale = 1 - 0.07 * Math.min(a, 3) + 0.05 * Math.max(0, 1 - a)
      let opacity = a > 3.2 ? 0 : 1 - Math.max(0, a - 2.2) * 0.9
      let enterY = 0
      if (st.enterStart) {
        const p = clampNum((now - st.enterStart - a * 70) / 850, 0, 1)
        const e = 1 - Math.pow(1 - p, 3)
        opacity *= e
        enterY = (1 - e) * 50
      } else {
        opacity = 0
        enterY = 50
      }
      el.style.transform = `translate3d(${x.toFixed(2)}px, ${(-lift + enterY).toFixed(2)}px, 0) rotateY(${rot.toFixed(2)}deg) scale(${scale.toFixed(4)})`
      el.style.opacity = clampNum(opacity, 0, 1).toFixed(3)
      el.style.zIndex = String(100 - Math.round(a * 10))
      const dim = dimEls.current[i]
      if (dim) dim.style.opacity = clampNum(a * 0.5, 0, 0.62).toFixed(3)
      const cap = capEls.current[i]
      if (cap) cap.style.opacity = clampNum(1 - a * 2.2, 0, 1).toFixed(3)
    }
  }

  /* The animation loop: sleeps when nothing moves */
  useEffect(() => {
    if (width === 0 || n < 2) return
    const st = s.current
    let raf = 0
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - st.last) / 1000 || 0.016)
      st.last = now
      const k = reduceRef.current ? 1 : 1 - Math.exp(-dt * (st.dragging ? 28 : 9))
      st.f += (st.target - st.f) * k
      applyRef.current(now)
      const entering = st.enterStart !== 0 && now - st.enterStart < 1500
      if (Math.abs(st.target - st.f) > 0.0008 || st.dragging || entering) {
        raf = requestAnimationFrame(tick)
      } else {
        st.f = st.target
        applyRef.current(now)
        st.running = false
      }
    }
    const kick = () => {
      if (st.running) return
      st.running = true
      st.last = performance.now()
      raf = requestAnimationFrame(tick)
    }
    kickRef.current = kick
    applyRef.current(performance.now())
    kick()
    return () => {
      cancelAnimationFrame(raf)
      st.running = false
    }
  }, [width, n])

  /* entrance, once, when the section scrolls into view */
  useEffect(() => {
    if (!seen || width === 0) return
    s.current.enterStart = reduceRef.current ? -1e6 : performance.now()
    kickRef.current()
  }, [seen, width])

  /* slow idle sweep: the next project comes forward every few seconds */
  useEffect(() => {
    if (reduceMotion || n < 2) return
    const id = setInterval(() => {
      const st = s.current
      if (!visibleRef.current || document.hidden || st.dragging) return
      if (performance.now() - st.interactedAt < 3200) return
      st.target += 1
      kickRef.current()
    }, 3200)
    return () => clearInterval(id)
  }, [reduceMotion, n])

  /* touch / mouse drag and tap */
  const drag = useRef({ down: false, moved: false, startX: 0, startY: 0, lastX: 0, lastT: 0, vx: 0 })
  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType === "mouse" && e.button !== 0) return
    const d = drag.current
    d.down = true
    d.moved = false
    d.startX = d.lastX = e.clientX
    d.startY = e.clientY
    d.lastT = performance.now()
    d.vx = 0
    s.current.interactedAt = performance.now()
  }
  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current
    const st = s.current
    if (!d.down) return
    const now = performance.now()
    const dx = e.clientX - d.lastX
    if (!d.moved && Math.abs(e.clientX - d.startX) > 8) {
      d.moved = true
      st.dragging = true
    }
    if (d.moved) {
      st.target -= dx / geo.current.step
      const dtMs = Math.max(1, now - d.lastT)
      d.vx = d.vx * 0.6 + (dx / dtMs) * 0.4
      st.interactedAt = now
      kickRef.current()
    }
    d.lastX = e.clientX
    d.lastT = now
  }
  const endDrag = (e: React.PointerEvent, cancelled: boolean) => {
    const d = drag.current
    const st = s.current
    if (!d.down) return
    d.down = false
    st.interactedAt = performance.now()
    if (d.moved) {
      st.dragging = false
      // a flick carries on a little, then the nearest card snaps into focus
      st.target = Math.round(st.target - (d.vx * 180) / geo.current.step)
      kickRef.current()
      return
    }
    if (cancelled) return
    // A tap: the card in the middle opens, a card at the side comes forward first.
    const rect = rootRef.current?.getBoundingClientRect()
    if (!rect) return
    const x = e.clientX - rect.left - rect.width / 2
    if (Math.abs(x) <= cardW / 2) {
      const index = mod(Math.round(st.target), n)
      router.push(`/projects/${projects[index].slug}`)
    } else {
      st.target = Math.round(st.target) + (x > 0 ? 1 : -1)
      kickRef.current()
    }
  }

  /* keyboard: focusing a card brings it forward */
  const focusCard = (i: number) => {
    const st = s.current
    st.target += ringOffset(i, st.target, n)
    st.interactedAt = performance.now()
    kickRef.current()
  }

  return (
    <div>
      <div
        ref={rootRef}
        className="relative w-full select-none overflow-hidden"
        style={{
          height: width > 0 ? cardH + 110 : 420,
          perspective: 1100,
          touchAction: "pan-y",
        }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={(e) => endDrag(e, false)}
        onPointerCancel={(e) => endDrag(e, true)}
      >
        {width > 0 &&
          projects.map((project, i) => (
            <div
              key={project.slug}
              ref={(el) => {
                cardEls.current[i] = el
              }}
              className="absolute bottom-0"
              style={{
                left: width / 2 - cardW / 2,
                width: cardW,
                height: cardH,
                opacity: 0,
                willChange: "transform, opacity",
              }}
            >
              <Link
                href={`/projects/${project.slug}`}
                aria-label={project.meta ? `${project.title}, ${project.meta}` : project.title}
                onFocus={() => focusCard(i)}
                className="pointer-events-none relative block h-full w-full overflow-hidden rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                style={{ boxShadow: SHADOW }}
              >
                <Image
                  src={project.image}
                  alt={project.alt}
                  fill
                  sizes="62vw"
                  draggable={false}
                  className="object-cover"
                />
                <div
                  ref={(el) => {
                    dimEls.current[i] = el
                  }}
                  className="absolute inset-0 bg-black"
                  style={{ opacity: 0.5 }}
                />
                <div
                  ref={(el) => {
                    capEls.current[i] = el
                  }}
                  className="absolute inset-0 flex items-end justify-between gap-3 p-4"
                  style={{ ...CAPTION_GRADIENT, opacity: 0 }}
                  aria-hidden="true"
                >
                  <div className="min-w-0">
                    <p className="truncate text-lg font-medium text-white">{project.title}</p>
                    {project.meta ? (
                      <p className="mt-1 truncate text-[10px] uppercase tracking-[0.14em] text-neutral-300">
                        {project.meta}
                      </p>
                    ) : null}
                  </div>
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-white/30 text-white">
                    <ArrowUpRight className="size-4" />
                  </span>
                </div>
              </Link>
            </div>
          ))}
      </div>
      <p className="mt-2 text-center text-[11px] uppercase tracking-[0.2em] text-neutral-500">
        Swipe · Tap to open
      </p>
    </div>
  )
}
