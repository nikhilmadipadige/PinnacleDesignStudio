"use client"

import Image from "next/image"
import Link from "next/link"
import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ArrowDown, ArrowUpRight } from "lucide-react"

interface HeroCorridorProps {
  /** Image paths. Portrait-friendly photos work best (cropped to 3:4). Cycled if fewer than 12. */
  images?: string[]
  /** Small discipline line shown above the wordmark. */
  eyebrow?: string
  /** Brand line shown over the image corridor. */
  brand?: string
  /** Studio positioning line shown below the brand line. */
  strapline?: string
  cta?: { text: string; href: string }
  /** Called once the first images have decoded (use it to dismiss the loading screen). */
  onReady?: () => void
}

const DESKTOP_COUNT = 12
const MOBILE_COUNT = 6 // planes with index >= this are hidden below 768px
const EAGER_COUNT = 4
const DEFAULT_HERO_IMAGES = Array.from({ length: DESKTOP_COUNT }, (_, index) => `/hero/hero-${String(index + 1).padStart(2, "0")}.webp`)
const Z_FAR = -2400
const Z_NEAR = 780
const RANGE = Z_NEAR - Z_FAR
const DURATION = 16 // seconds for one plane to travel the whole corridor
const FADE_IN = 0.06
const FADE_OUT = 0.04

const css = `
.pinnacle-hero, .pinnacle-hero *, .pinnacle-hero *::before, .pinnacle-hero *::after {
  box-sizing: border-box;
}
.pinnacle-hero {
  position: relative;
  width: 100%;
  height: 100vh;
  height: 100svh;
  min-height: 560px;
  overflow: hidden;
  background-color: #0a0a0a;
  color: #ffffff;
  user-select: none;
}
.pinnacle-hero .pinnacle-scene {
  position: absolute;
  inset: 0;
  pointer-events: none;
  -webkit-perspective: 1100px;
  perspective: 1100px;
  -webkit-perspective-origin: 50% 50%;
  perspective-origin: 50% 50%;
  -webkit-transform-style: preserve-3d;
  transform-style: preserve-3d;
}
.pinnacle-hero .pinnacle-world {
  position: absolute;
  inset: 0;
  -webkit-transform: translate3d(0, 0, 0);
  transform: translate3d(0, 0, 0);
  -webkit-transform-style: preserve-3d;
  transform-style: preserve-3d;
}
.pinnacle-hero .pinnacle-plane {
  position: absolute;
  top: 50%;
  left: 50%;
  background-color: #111111;
  -webkit-transform-style: preserve-3d;
  transform-style: preserve-3d;
  transform-origin: 50% 50%;
  -webkit-backface-visibility: hidden;
  backface-visibility: hidden;
  will-change: transform;
  border-radius: 4px;
  overflow: hidden;
}
.pinnacle-hero .pinnacle-plane img {
  pointer-events: none;
  object-fit: cover;
  will-change: opacity;
}
/* Hide the planes until the layout has been applied, so nothing flashes before JS runs. */
.pinnacle-hero[data-ready="false"] .pinnacle-plane { visibility: hidden; }
@media (max-width: 767px) {
  .pinnacle-hero .pinnacle-plane--extra { display: none; }
}
/* Soft edge so the corridor melts into the next section. */
.pinnacle-hero .pinnacle-fade {
  position: absolute;
  left: 0; right: 0; bottom: 0;
  height: 22%;
  z-index: 10;
  pointer-events: none;
  background: linear-gradient(to bottom, rgba(10,10,10,0), #0a0a0a);
}
.pinnacle-hero .pinnacle-content {
  position: absolute;
  inset: 0;
  z-index: 20;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 0 1.5rem;
  text-align: center;
  pointer-events: none;
}
.pinnacle-hero .pinnacle-headline {
  display: flex;
  flex-direction: column;
  align-items: center;
  max-width: 100%;
  margin: 0;
  font-family: var(--font-sans), Arial, sans-serif;
  font-size: clamp(2.65rem, 8.4vw, 7.5rem);
  font-weight: 400;
  letter-spacing: 0.075em;
  line-height: 0.98;
  text-transform: uppercase;
  color: #ffffff;
  text-shadow: 0 2px 36px rgba(0, 0, 0, 0.6);
}
.pinnacle-hero .pinnacle-word {
  display: block;
  white-space: nowrap;
}
.pinnacle-hero .pinnacle-eyebrow {
  max-width: 42rem;
  margin-bottom: 1.25rem;
  color: rgba(255, 255, 255, 0.54);
  font-family: var(--font-sans), Arial, sans-serif;
  font-size: clamp(0.52rem, 0.75vw, 0.72rem);
  font-weight: 500;
  letter-spacing: 0.28em;
  line-height: 1.4;
  text-transform: uppercase;
  text-shadow: 0 2px 18px rgba(0, 0, 0, 0.8);
}
.pinnacle-hero .pinnacle-strapline {
	max-width: 34rem;
	margin-top: 1.5rem;
	color: rgba(255, 255, 255, 0.76);
	font-family: var(--font-sans), Arial, sans-serif;
	font-size: clamp(0.78rem, 1.2vw, 1rem);
	font-weight: 400;
	letter-spacing: 0.06em;
	line-height: 1.5;
	text-shadow: 0 2px 22px rgba(0, 0, 0, 0.7);
}
.pinnacle-hero .pinnacle-cta {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  margin-top: 2.25rem;
  padding: 0.8rem 1.4rem;
  border: 1px solid rgba(255, 255, 255, 0.22);
  border-radius: 9999px;
  background-color: #2a2a2a;
  color: #e5e5e5;
  font-size: 0.875rem;
  font-weight: 500;
  letter-spacing: 0.02em;
  text-decoration: none;
  pointer-events: auto;
  transition: background-color 0.25s ease, border-color 0.25s ease;
}
.pinnacle-hero .pinnacle-cta:hover,
.pinnacle-hero .pinnacle-cta:focus-visible {
  background-color: #3a3a3a;
  border-color: rgba(255, 255, 255, 0.4);
  outline: none;
}
.pinnacle-hero .pinnacle-scroll {
  position: absolute;
  bottom: 2rem;
  left: 50%;
  z-index: 20;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  transform: translateX(-50%);
  color: #707070;
  font-size: 0.6875rem;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  pointer-events: none;
}
.pinnacle-hero .pinnacle-scroll svg { animation: pinnacle-nudge 2.2s ease-in-out infinite; }
@keyframes pinnacle-nudge {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(5px); }
}
@media (prefers-reduced-motion: reduce) {
  .pinnacle-hero .pinnacle-scroll svg { animation: none; }
}
/* iOS WebKit flattens nested 3D when an ancestor uses overflow: hidden. */
@supports (-webkit-touch-callout: none) {
  .pinnacle-hero {
    overflow: visible;
    -webkit-clip-path: inset(0);
    clip-path: inset(0);
  }
}
`

function opacityForProgress(progress: number) {
  if (progress < FADE_IN) return Math.max(0, progress / FADE_IN)
  if (progress > 1 - FADE_OUT) return Math.max(0, (1 - progress) / FADE_OUT)
  return 1
}

function getLayout() {
  const width = window.innerWidth
  const planeW = width < 768 ? Math.min(width * 0.26, 200) : Math.min(width * 0.26, 440)
  return { planeW, planeH: planeW * (4 / 3), offsetX: width * 0.33, angle: 24 }
}

export function HeroCorridor({
  images = DEFAULT_HERO_IMAGES,
  eyebrow = "Architecture · Interior Design · Landscape Design",
  brand = "Pinnacle Design Studio",
  strapline = "Scaling Architectural Peaks with Precision.",
  cta = { text: "View projects", href: "/projects" },
  onReady,
}: HeroCorridorProps) {
  const rootRef = useRef<HTMLElement>(null)
  const worldRef = useRef<HTMLDivElement>(null)
  const onReadyRef = useRef(onReady)
  onReadyRef.current = onReady

  const slots = Array.from({ length: DESKTOP_COUNT }, (_, i) => images[i % images.length])

  useEffect(() => {
    const root = rootRef.current
    const world = worldRef.current
    if (!root || !world) return

    const allPlanes = Array.from(world.querySelectorAll<HTMLElement>("[data-plane]"))
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const mobileQuery = window.matchMedia("(max-width: 767px)")
    let tweens: gsap.core.Tween[] = []
    let visible = true
    let raf = 0

    // Keep long background-tab gaps from producing a large catch-up jump.
    gsap.ticker.lagSmoothing(500, 33)

    const activePlanes = () => allPlanes.filter((p) => getComputedStyle(p).display !== "none")

    const place = (plane: HTMLElement, index: number) => {
      const { planeW, planeH, offsetX, angle } = getLayout()
      const isLeft = index % 2 === 0
      plane.style.width = `${planeW}px`
      plane.style.height = `${planeH}px`
      gsap.set(plane, {
        xPercent: -50,
        yPercent: -50,
        x: isLeft ? -offsetX : offsetX,
        y: 0,
        rotationY: isLeft ? angle : -angle,
        force3D: true,
      })
    }

    const paint = (plane: HTMLElement, img: HTMLImageElement | null, progress: number) => {
      if (img) img.style.opacity = String(opacityForProgress(progress))
      plane.style.zIndex = String(Math.round(progress * 1000))
    }

    // (Re)build the whole animation. Runs on mount and when the 768px breakpoint is crossed.
    const build = () => {
      tweens.forEach((t) => t.kill())
      tweens = []
      gsap.killTweensOf(allPlanes)

      const planes = activePlanes()
      const total = planes.length

      planes.forEach((plane, index) => {
        const img = plane.querySelector("img") as HTMLImageElement | null
        const start = index / total
        place(plane, index)
        gsap.set(plane, { z: Z_FAR + start * RANGE })
        paint(plane, img, start)
        if (reduceMotion) return

        const tween: gsap.core.Tween = gsap.fromTo(
          plane,
          { z: Z_FAR },
          {
            z: Z_NEAR,
            duration: DURATION,
            ease: "none",
            repeat: -1,
            immediateRender: false,
            onUpdate: () => paint(plane, img, tween.progress()),
          },
        )
        tween.progress(start)
        if (!visible) tween.pause()
        tweens.push(tween)
      })

      root.dataset.ready = "true"
    }

    // Resize: only re-measure, no need to rebuild the tweens.
    const onResize = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => activePlanes().forEach((p, i) => place(p, i)))
    }

    // Pause the animation while the hero is off-screen.
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      tweens.forEach((t) => (visible ? t.resume() : t.pause()))
    })

    build()
    observer.observe(root)
    window.addEventListener("resize", onResize)
    mobileQuery.addEventListener("change", build)

    // Tell the page (e.g. the loading screen) when the first images are ready.
    const firstImages = Array.from(world.querySelectorAll("img")).slice(0, 6)
    const timeout = new Promise<void>((resolve) => setTimeout(resolve, 3000))
    Promise.race([
      Promise.all(firstImages.map((img) => img.decode().catch(() => undefined))),
      timeout,
    ]).then(() => onReadyRef.current?.())

    return () => {
      cancelAnimationFrame(raf)
      observer.disconnect()
      window.removeEventListener("resize", onResize)
      mobileQuery.removeEventListener("change", build)
      tweens.forEach((t) => t.kill())
      gsap.killTweensOf(allPlanes)
      gsap.ticker.lagSmoothing(500, 33)
    }
  }, [])

  return (
    <section
      ref={rootRef}
      className="pinnacle-hero isolate"
      data-ready="false"
      aria-label="Pinnacle Design Studio"
    >
      <style>{css}</style>

      {/* Decorative 3D corridor of images */}
      <div className="pinnacle-scene" aria-hidden="true">
        <div className="pinnacle-world" ref={worldRef}>
          {slots.map((src, i) => (
            <div
              key={i}
              data-plane
              className={i >= MOBILE_COUNT ? "pinnacle-plane pinnacle-plane--extra" : "pinnacle-plane"}
            >
              <Image
                src={src}
                alt=""
                fill
                sizes="(max-width: 767px) 28vw, 28vw"
                quality={70}
                loading={i < EAGER_COUNT ? "eager" : "lazy"}
                draggable={false}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="pinnacle-fade" aria-hidden="true" />

      <div className="pinnacle-content">
        {eyebrow ? <p className="pinnacle-eyebrow">{eyebrow}</p> : null}
        <h1 className="pinnacle-headline" aria-label={brand}>
          {brand.split(/\s+/).map((word, index) => (
            <span className="pinnacle-word" key={`${word}-${index}`}>{word}</span>
          ))}
        </h1>
        <p className="pinnacle-strapline">{strapline}</p>
        <Link href={cta.href} className="pinnacle-cta">
          {cta.text}
          <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </div>

      <div className="pinnacle-scroll" aria-hidden="true">
        <ArrowDown size={16} />
        <span>Scroll</span>
      </div>
    </section>
  )
}
