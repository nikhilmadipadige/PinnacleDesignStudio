"use client"
import Image from "next/image"
import Link from "next/link"
import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import {
ArrowLeft,
ArrowUpRight,
Check,
ChevronLeft,
ChevronRight,
Download,
Info,
Link2,
X,
} from "lucide-react"
import { cn } from "@/lib/utils"
/* ------------------------------------------------------------------ */
/* Types */
/* ------------------------------------------------------------------ */
export interface GalleryImage {
src: string
alt: string
/** Real pixel size of the file. Used for the tile shape and the lightbox.
*/
width: number
height: number
/** A small version (about 800px) used by the gallery tiles. The lightbox
uses `src`. */
thumb?: string
}
export interface GalleryProject {
slug: string
title: string
/** One short line shown under the title during the intro. */
summary?: string
/** Paragraphs shown in the Info panel. */
description: string[]
/** e.g. [{ label: "Location", value: "Hilltop, India" }, ...] */
meta: { label: string; value: string }[]
images: GalleryImage[]
pdfHref?: string
next?: { slug: string; title: string }
}
type Phase = "title" | "camera" | "ready"
type Rect = { left: number; top: number; width: number; height: number }
interface Tile {
index: number
x: number
y: number
w: number
h: number
depth: number
rank: number
}
/* ------------------------------------------------------------------ */
/* Layout */
/* ------------------------------------------------------------------ */
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a,
v))
const EASE = [0.22, 1, 0.36, 1] as const
/** How far the camera is zoomed in during the intro. The title is sized so
 it still fits at this zoom. */
const INTRO_ZOOM = 1.3

/**
 * Makes sure every image has a usable size. Missing or wrong width/height
 * used to turn the layout into NaN (empty tiles, and an empty lightbox with a console error).
 */
function sanitizeImages(images: GalleryImage[]): GalleryImage[] {
return images
.filter((img) => !!img && typeof img.src === "string" && img.src.length > 0)
.map((img) => {
const w = Number(img.width)
const h = Number(img.height)
const ok = Number.isFinite(w) && Number.isFinite(h) && w > 0 && h > 0
return { ...img, alt: img.alt || "", width: ok ? w : 1600, height: ok ? h : 1200 }
})
}

function wrapTitle(title: string, maxChars: number): string[] {
const lines: string[] = []
let line = ""
for (const word of title.trim().split(/\s+/)) {
if (line && (line + " " + word).length > maxChars) {
lines.push(line)
line = word
} else {
line = line ? line + " " + word : word
}
}
if (line) lines.push(line)
return lines
}

function computeLayout(images: GalleryImage[], vw: number, vh: number,
title: string) {
const mobile = vw < 768
const n = images.length
const cols = mobile ? 3 : clamp(Math.ceil(n / 3), 3, 5)
const colW = mobile ? Math.round(vw * 0.58) : Math.round(clamp(vw * 0.24,
260, 420))
const gap = mobile ? Math.round(clamp(vw * 0.075, 26, 34)) : Math.round(clamp(vw * 0.045, 48, 110))
const vGap = Math.round(gap * (mobile ? 1.1 : 0.9))
// Columns start at different heights, so the canvas feels scattered, not gridded.
const tops = mobile ? [0, 0.22, 0.08, 0.3, 0.15] : [0, 0.6, 0.15, 0.75, 0.3]
const heights = Array.from({ length: cols }, (_, c) => tops[c %
tops.length] * colW * 0.7)
const tiles: Tile[] = images.map((img, index) => {
let c = 0
for (let k = 1; k < cols; k++) if (heights[k] < heights[c] - 1) c = k
const ratio = clamp(img.height / img.width, 0.65, 1.6)
const h = Math.round(colW * ratio)
const tile: Tile = {
index,
x: c * (colW + gap),
y: heights[c],
w: colW,
h,
depth: 0.9 + ((index * 37) % 5) * 0.05, // 0.90 to 1.10, used for parallax
rank: 0,
}
heights[c] += h + vGap
return tile
})
const canvasW = cols * colW + (cols - 1) * gap
const canvasH = Math.max(...heights) - vGap
const padX = Math.max(Math.round(vw * 0.18), gap)
const padY = Math.max(Math.round(vh * 0.18), 40)
const contentW = canvasW + padX * 2
const contentH = canvasH + padY * 2
const centerX = padX + canvasW / 2
const centerY = padY + canvasH / 2
// Fade-in order: from the title outwards.
const dist = (t: Tile) => Math.hypot(padX + t.x + t.w / 2 - centerX, padY +
t.y + t.h / 2 - centerY)
;[...tiles].sort((a, b) => dist(a) - dist(b)).forEach((t, r) =>
(tiles[t.index].rank = r))
const minX = Math.min(0, vw - contentW)
const minY = Math.min(0, vh - contentH)
const startX = clamp(vw / 2 - centerX, minX, 0)
const startY = clamp(vh / 2 - centerY, minY, 0)
// The name wraps on phones, and its size is capped so the whole name fits
// on the screen.
const titleLines = wrapTitle(title, mobile ? 10 : 16)
const longest = Math.max(4, ...titleLines.map((l) => l.length))
const ADVANCE = 0.84 // average letter width plus spacing, in em
// Kept modest on purpose: the whole name must fit on the screen even at the intro zoom.
const titleSize = clamp(
Math.min((canvasW / (longest * ADVANCE)) * 0.6, (vw * (mobile ? 0.8 : 0.7)) / (longest * ADVANCE * INTRO_ZOOM)),
22,
96,
)
return { tiles, padX, padY, contentW, contentH, centerX, centerY, minX,
minY, startX, startY, titleSize, titleLines }
}
function useViewport() {
const [vp, setVp] = useState({ w: 0, h: 0 })
useEffect(() => {
const update = () =>
setVp((prev) => {
const w = window.innerWidth
const h = window.innerHeight
// Ignore the small height changes caused by mobile address bars.
if (prev.w === w && Math.abs(prev.h - h) < 120) return prev
return { w, h }
})
update()
window.addEventListener("resize", update)
return () => window.removeEventListener("resize", update)
}, [])
return vp
}
/* ------------------------------------------------------------------ */
/* Main component */
/* ------------------------------------------------------------------ */
interface PanState {
x: number
y: number
tx: number
ty: number
minX: number
minY: number
startX: number
startY: number
depths: number[]
mx: number
my: number
mouse: boolean
dragging: boolean
running: boolean
last: number
}
export function ProjectGallery({
project,
unoptimized = true,
}: {
project: GalleryProject
unoptimized?: boolean
}) {
const { title, summary, description, meta, pdfHref, next } = project
const images = useMemo(() => sanitizeImages(project.images), [project.images])
const [failed, setFailed] = useState<Set<number>>(() => new Set())
const markFailed = (index: number, src: string) => {
console.warn("[ProjectGallery] image failed to load:", src)
setFailed((prev) => new Set(prev).add(index))
}
const reduce = useReducedMotion()
const reduceRef = useRef(false)
reduceRef.current = !!reduce
const vp = useViewport()
const layout = useMemo(
() => (vp.w > 0 ? computeLayout(images, vp.w, vp.h, title) : null),
[images, vp.w, vp.h, title],
)
const [phase, setPhase] = useState<Phase>("title")
const phaseRef = useRef<Phase>("title")
phaseRef.current = phase
const [infoOpen, setInfoOpen] = useState(false)
const [lightbox, setLightbox] = useState<{ index: number; rect: Rect | null
} | null>(null)
const lightboxOpen = useRef(false)
lightboxOpen.current = lightbox !== null
const rootRef = useRef<HTMLDivElement>(null)
const panRef = useRef<HTMLDivElement>(null)
const titleRef = useRef<HTMLDivElement>(null)
const chipRef = useRef<HTMLDivElement>(null)
const tileEls = useRef<(HTMLDivElement | null)[]>([])
const suppressClick = useRef(false)
const kickRef = useRef<() => void>(() => {})
const skipRef = useRef<() => void>(() => {})
const s = useRef<PanState>({
x: 0, y: 0, tx: 0, ty: 0, minX: 0, minY: 0, startX: 0, startY: 0,
depths: [], mx: 0, my: 0, mouse: false, dragging: false, running: false,
last: 0,
})
/* ---------- intro timeline: title, then camera move, then ready ---------
- */
const hasLayout = layout !== null
useEffect(() => {
if (!hasLayout) return
if (reduce) {
setPhase("ready")
return
}
const t1 = setTimeout(() => setPhase((p) => (p === "title" ? "camera" :
p)), 1900)
const t2 = setTimeout(() => setPhase("ready"), 4600)
return () => {
clearTimeout(t1)
clearTimeout(t2)
}
}, [hasLayout, reduce])

skipRef.current = () => {
if (phaseRef.current !== "title") return
setPhase("camera")
setTimeout(() => setPhase("ready"), 2400)
}

/* ---------- apply the pan position to the DOM (no React state per frame)
---------- */
const apply = useCallback(() => {
const st = s.current
if (panRef.current) panRef.current.style.transform =
`translate3d(${st.x}px, ${st.y}px, 0)`
const dx = st.x - st.startX
const dy = st.y - st.startY
for (let i = 0; i < st.depths.length; i++) {
const el = tileEls.current[i]
if (el) {
const f = st.depths[i] - 1
el.style.transform = `translate3d(${dx * f}px, ${dy * f}px, 0)`
}
}
// The big title sits deeper (moves a little slower than the images).
if (titleRef.current) titleRef.current.style.transform =
`translate3d(${dx * -0.3}px, ${dy * -0.3}px, 0)`
}, [])
/* ---------- bounds and start position whenever the layout changes -------
--- */
useEffect(() => {
if (!layout) return
const st = s.current
const first = st.depths.length === 0
st.minX = layout.minX
st.minY = layout.minY
st.startX = layout.startX
st.startY = layout.startY
st.depths = layout.tiles.map((t) => t.depth)
if (first) {
st.x = st.tx = layout.startX
st.y = st.ty = layout.startY
} else {
st.tx = clamp(st.tx, st.minX, 0)
st.ty = clamp(st.ty, st.minY, 0)
}
apply()
}, [layout, apply])
/* ---------- input + animation loop: wheel, drag, mouse edge-scroll ------
---- */
useEffect(() => {
const root = rootRef.current
if (!root || !layout) return
const st = s.current
let raf = 0
const tick = (now: number) => {
const dt = Math.min(0.05, (now - st.last) / 1000 || 0.016)
st.last = now
let edge = false
if (st.mouse && !st.dragging && !reduceRef.current && phaseRef.current
=== "ready" && !lightboxOpen.current) {
const dead = 0.3
const ex = (Math.sign(st.mx) * Math.max(0, Math.abs(st.mx) - dead)) /
(1 - dead)
const ey = (Math.sign(st.my) * Math.max(0, Math.abs(st.my) - dead)) /
(1 - dead)
if (ex !== 0 || ey !== 0) {
edge = true
st.tx = clamp(st.tx - ex * 760 * dt, st.minX, 0)
st.ty = clamp(st.ty - ey * 760 * dt, st.minY, 0)
}
}
const k = 1 - Math.exp(-dt * (st.dragging ? 30 : 7))
st.x += (st.tx - st.x) * k
st.y += (st.ty - st.y) * k
apply()
const settled = Math.abs(st.tx - st.x) < 0.1 && Math.abs(st.ty - st.y)
< 0.1
if (!settled || edge) raf = requestAnimationFrame(tick)
else {
st.x = st.tx
st.y = st.ty
apply()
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
const onWheel = (e: WheelEvent) => {
e.preventDefault()
if (phaseRef.current !== "ready" || lightboxOpen.current) return
const m = e.deltaMode === 1 ? 16 : 1
st.tx = clamp(st.tx - e.deltaX * m, st.minX, 0)
st.ty = clamp(st.ty - e.deltaY * m, st.minY, 0)
kick()
}
const onMove = (e: PointerEvent) => {
if (e.pointerType !== "mouse") return
st.mouse = true
st.mx = (e.clientX / window.innerWidth) * 2 - 1
st.my = (e.clientY / window.innerHeight) * 2 - 1
const chip = chipRef.current
if (chip) {
chip.style.transform = `translate3d(${e.clientX + 18}px, ${e.clientY+ 18}px, 0)`
const overTile = !st.dragging && !!(e.target as Element).closest?.("[data-tile]")
chip.style.opacity = overTile ? "1" : "0"
}
if (phaseRef.current === "ready") kick()
}
const onLeave = () => {
st.mouse = false
if (chipRef.current) chipRef.current.style.opacity = "0"
}
const onDown = (e: PointerEvent) => {
if (e.button !== 0) return
skipRef.current()
if (phaseRef.current !== "ready" || lightboxOpen.current) return
suppressClick.current = false
const startX = e.clientX
const startY = e.clientY
let lastX = startX
let lastY = startY
let lastT = performance.now()
let vx = 0
let vy = 0
let moved = false
const move = (ev: PointerEvent) => {
const now = performance.now()
const dx = ev.clientX - lastX
const dy = ev.clientY - lastY
if (!moved && Math.hypot(ev.clientX - startX, ev.clientY - startY) >
6) {
moved = true
st.dragging = true
root.style.cursor = "grabbing"
if (chipRef.current) chipRef.current.style.opacity = "0"
}
if (moved) {
st.tx = clamp(st.tx + dx, st.minX, 0)
st.ty = clamp(st.ty + dy, st.minY, 0)
const d = Math.max(1, now - lastT)
vx = vx * 0.6 + (dx / d) * 0.4
vy = vy * 0.6 + (dy / d) * 0.4
kick()
}
lastX = ev.clientX
lastY = ev.clientY
lastT = now
}
const up = () => {
window.removeEventListener("pointermove", move)
window.removeEventListener("pointerup", up)
window.removeEventListener("pointercancel", up)
root.style.cursor = ""
if (moved) {
suppressClick.current = true
setTimeout(() => (suppressClick.current = false), 0)
// A little inertia after letting go.
st.tx = clamp(st.tx + vx * 220, st.minX, 0)
st.ty = clamp(st.ty + vy * 220, st.minY, 0)
st.dragging = false
kick()
}
}
window.addEventListener("pointermove", move)
window.addEventListener("pointerup", up)
window.addEventListener("pointercancel", up)
}
root.addEventListener("wheel", onWheel, { passive: false })
root.addEventListener("pointermove", onMove)
root.addEventListener("pointerleave", onLeave)
root.addEventListener("pointerdown", onDown)
return () => {
cancelAnimationFrame(raf)
st.running = false
root.removeEventListener("wheel", onWheel)
root.removeEventListener("pointermove", onMove)
root.removeEventListener("pointerleave", onLeave)
root.removeEventListener("pointerdown", onDown)
}
}, [layout, apply])
/* ---------- stop the edge-scroll while the lightbox is open ---------- */
useEffect(() => {
if (lightbox) s.current.mouse = false
}, [lightbox])
/* ---------- Esc closes the lightbox, then the Info panel ---------- */
useEffect(() => {
const onKey = (e: KeyboardEvent) => {
if (e.key !== "Escape") return
if (lightboxOpen.current) setLightbox(null)
else setInfoOpen(false)
}
window.addEventListener("keydown", onKey)
return () => window.removeEventListener("keydown", onKey)
}, [])
/* ---------- keyboard users: focusing a tile moves the camera to it ------
---- */
const focusTile = (t: Tile) => {
if (!layout) return
const st = s.current
st.tx = clamp(vp.w / 2 - (layout.padX + t.x + t.w / 2), st.minX, 0)
st.ty = clamp(vp.h / 2 - (layout.padY + t.y + t.h / 2), st.minY, 0)
kickRef.current()
}
const openLightbox = (index: number, el: HTMLElement) => {
if (suppressClick.current) {
suppressClick.current = false
return
}
const r = el.getBoundingClientRect()
setLightbox({ index, rect: { left: r.left, top: r.top, width: r.width,
height: r.height } })
}
const revealed = phase !== "title"
const ready = phase === "ready"
return (
<>
{/* Text version of the page for search engines and screen readers */}
<div className="sr-only">
<h1>{title}</h1>
{summary ? <p>{summary}</p> : null}
{description.map((p, i) => (
<p key={i}>{p}</p>
))}
<dl>
{meta.map((m) => (
	<div key={m.label}>
	<dt>{m.label}</dt>
	<dd>{m.value}</dd>
	</div>
	))}
	</dl>
	{next ? <p>Next project <Link href={`/projects/${next.slug}`}>{next.title}</Link></p> : null}
	</div>
<div
ref={rootRef}
data-lenis-prevent
className="fixed inset-0 z-[60] touch-none select-none overflow-hidden overscroll-none bg-[#0a0a0a] text-white"
>
{layout && (
<motion.div
className="absolute inset-0"
style={{ pointerEvents: ready ? "auto" : "none", willChange:
"transform" }}
initial={{ scale: reduce ? 1 : INTRO_ZOOM }}
animate={{ scale: revealed ? 1 : reduce ? 1 : INTRO_ZOOM }}
transition={{ duration: reduce ? 0 : 2.6, ease: EASE }}
>
<div
ref={panRef}
className="absolute left-0 top-0"
style={{ width: layout.contentW, height: layout.contentH,
willChange: "transform" }}
>
{/* Giant project name, behind the pictures */}
<div
ref={titleRef}
aria-hidden="true"
className="pointer-events-none absolute z-0"
style={{ left: layout.centerX, top: layout.centerY,
willChange: "transform" }}
>
<motion.div
className="flex -translate-x-1/2 -translate-y-1/2 flex-col items-center"
initial={{ opacity: reduce ? 0.35 : 1 }}
animate={{ opacity: revealed ? 0.35 : 1 }}
transition={{ duration: reduce ? 0 : 1.4, ease: "easeInOut"
}}
>
<div
className="font-serif uppercase text-neutral-300"
style={{ fontSize: layout.titleSize, lineHeight: 1.05,
letterSpacing: "0.12em" }}
>
{layout.titleLines.map((line, li) => (
<div key={li} className="flex justify-center whitespace-nowrap">
{Array.from(line).map((ch, i) => (
<motion.span
key={i}
className="inline-block"
initial={reduce ? false : { opacity: 0, y: 36 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 0.9, delay: 0.25 + (li * 9 + i) * 0.045,
ease: EASE }}
>
{ch === " " ? "\u00A0" : ch}
</motion.span>
))}
</div>
))}
</div>
{summary ? (
<motion.p
className="mt-5 max-w-[28ch] px-2 text-center text-[12px] leading-relaxed text-neutral-400 md:text-[13px]"
initial={reduce ? false : { opacity: 0 }}
animate={{ opacity: revealed ? 0 : 1 }}
transition={{ duration: 0.8, delay: revealed ? 0 : 1.1
}}
>
{summary}
</motion.p>
) : null}
</motion.div>
</div>
{/* Pictures */}
{layout.tiles.map((t) => {
const img = images[t.index]
return (
<div
key={t.index}
ref={(el) => {
tileEls.current[t.index] = el
}}
className="absolute z-10"
style={{
left: layout.padX + t.x,
top: layout.padY + t.y,
width: t.w,
height: t.h,
willChange: "transform",
}}
>
<motion.button
type="button"
data-tile
	aria-label={img.alt}
className="group relative block h-full w-full overflow-hidden outline-none focus-visible:ring-2 focus-visible:ring-white/70"
initial={reduce ? false : { opacity: 0, y: 48, scale:
1.05 }}
animate={revealed ? { opacity: 1, y: 0, scale: 1 } : {
opacity: 0, y: 48, scale: 1.05 }}
transition={{
duration: reduce ? 0 : 1.2,
delay: revealed && !reduce ? 0.2 + Math.min(t.rank, 12) * 0.07 : 0,
ease: EASE,
}}
onClick={(e) => openLightbox(t.index, e.currentTarget)}
onFocus={() => focusTile(t)}
>
{failed.has(t.index) ? (
<span className="absolute inset-0 flex items-center justify-center bg-neutral-900 text-xs text-neutral-500">
Image unavailable
</span>
) : (
<Image
src={img.thumb ?? img.src}
	alt={img.alt}
fill
sizes="(max-width: 767px) 62vw, 26vw"
priority={t.rank < 6}
unoptimized={unoptimized}
draggable={false}
onError={() => markFailed(t.index, img.src)}
className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
/>
)}
</motion.button>
</div>
)
})}
</div>
</motion.div>
)}
{/* Cursor label (desktop only) */}
<div
ref={chipRef}
aria-hidden="true"
className="pointer-events-none fixed left-0 top-0 z-[70] hidden rounded-full bg-white px-3 py-1.5 text-xs font-medium text-black opacity-0 transition-opacity duration-200 md:block"
>
View
</div>
{/* Top bar */}
<div
className="pointer-events-none absolute inset-x-0 top-0 z-[62] flex items-center justify-between p-5 md:p-8"
style={{ paddingTop: "max(1.25rem, env(safe-area-inset-top))" }}
>
<Link
href="/projects"
className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#2a2a2a]/80 px-4 py-2 text-sm text-neutral-100 transition-colors hover:bg-[#3a3a3a] focus-visible:ring-2 focus-visible:ring-white/70"
>
<ArrowLeft className="size-4" aria-hidden="true" />
Back to projects
</Link>
<button
type="button"
aria-expanded={infoOpen}
onClick={() => setInfoOpen((v) => !v)}
aria-hidden={!ready}
tabIndex={ready ? 0 : -1}
style={{ opacity: ready ? 1 : 0, pointerEvents: ready ? "auto" : "none" }}
className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#2a2a2a]/80 px-4 py-2 text-sm text-neutral-100 transition-opacity duration-300 hover:bg-[#3a3a3a] focus-visible:ring-2 focus-visible:ring-white/70"
>
{infoOpen ? <X className="size-4" aria-hidden="true" /> : <Info
className="size-4" aria-hidden="true" />}
{infoOpen ? "Close" : "Info"}
</button>
</div>
{/* Bottom hint + project name */}
<motion.div
className="pointer-events-none absolute inset-x-0 bottom-0 z-[62] flex items-end justify-between p-5 text-xs uppercase tracking-[0.16em] text-neutral-500 md:p-8"
initial={{ opacity: 0 }}
animate={{ opacity: ready ? 1 : 0 }}
transition={{ duration: 0.8, delay: 0.2 }}
style={{ paddingBottom: "max(1.25rem, env(safe-area-inset-bottom))"
}}
>
<span className="hidden md:inline">Move your cursor to explore ·
Click a picture to enlarge</span>
<span className="md:hidden">Drag to explore · Tap a picture</span>
<span className="ml-4 max-w-[55%] truncate text-right text-neutral-300">{title}</span>
</motion.div>
{/* Intro: tap to skip */}
{phase === "title" && (
<p className="pointer-events-none absolute bottom-8 left-1/2 z-[62] -translate-x-1/2 text-[11px] uppercase tracking-[0.2em] text-neutral-600">
Tap to skip
</p>
)}
</div>
<AnimatePresence>
{infoOpen && (
<InfoPanel
title={title}
description={description}
meta={meta}
pdfHref={pdfHref}
next={next}
onClose={() => setInfoOpen(false)}
/>
)}
</AnimatePresence>
<AnimatePresence>
{lightbox && (
<Lightbox
images={images}
unoptimized={unoptimized}
index={lightbox.index}
origin={lightbox.rect}
onIndex={(i) => setLightbox((l) => (l ? { ...l, index: i } : l))}
onClose={() => setLightbox(null)}
/>
)}
</AnimatePresence>
</>
)
}
/* ------------------------------------------------------------------ */
/* Info panel: description, specs, PDF and share */
/* ------------------------------------------------------------------ */
function InfoPanel({
title,
description,
meta,
pdfHref,
next,
onClose,
}: Pick<GalleryProject, "title" | "description" | "meta" | "pdfHref" |
"next"> & { onClose: () => void }) {
const [copied, setCopied] = useState(false)
const copy = async () => {
try {
await navigator.clipboard.writeText(window.location.href)
setCopied(true)
setTimeout(() => setCopied(false), 2000)
} catch {
/* clipboard not available: ignore */
}
}
const buttonClass =
"inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#2a2a2a] px-4 py-2 text-sm text-neutral-100 transition-colors hover:bg-[#3a3a3a] focus-visible:ring-2 focus-visible:ring-white/70"
return (
<motion.aside
	aria-labelledby="project-info-title"
data-lenis-prevent
className="fixed inset-x-0 bottom-0 z-[65] max-h-[72svh] overflow-y-auto rounded-t-2xl border border-white/10 bg-[#0a0a0a]/95 p-6 text-white backdrop-blur-md md:inset-y-0 md:left-0 md:right-auto md:max-h-none md:w-[420px] md:rounded-none md:border-y-0 md:border-l-0 md:p-10"
initial={{ opacity: 0, y: 24 }}
animate={{ opacity: 1, y: 0 }}
exit={{ opacity: 0, y: 24 }}
transition={{ duration: 0.4, ease: EASE }}
>
<button
type="button"
onClick={onClose}
aria-label="Close project information"
className="absolute right-4 top-4 flex size-9 items-center justify-center rounded-full border border-white/20 text-neutral-200 hover:bg-white/10 md:hidden"
>
<X className="size-4" aria-hidden="true" />
</button>
<p className="text-[11px] uppercase tracking-[0.22em] text-neutral-500">Project</p>
	<h2 id="project-info-title" className="mt-3 break-words font-serif text-2xl leading-tight md:mt-4 md:text-3xl">{title}</h2>
<div className="mt-5 space-y-3 text-sm leading-relaxed text-neutral-300 md:text-[15px]">
{description.map((p, i) => (
<p key={i}>{p}</p>
))}
</div>
<dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-white/10 pt-6">
{meta.map((m) => (
<div key={m.label}>
<dt className="text-[11px] uppercase tracking-[0.18em] text-neutral-500">{m.label}</dt>
<dd className="mt-1 text-sm text-neutral-100">{m.value}</dd>
</div>
))}
</dl>
<div className="mt-8 flex flex-wrap gap-3">
<button type="button" onClick={copy} className={buttonClass}>
{copied ? <Check className="size-4" aria-hidden="true" /> : <Link2
className="size-4" aria-hidden="true" />}
{copied ? "Link copied" : "Copy link"}
</button>
{pdfHref ? (
<a href={pdfHref} download className={buttonClass}>
<Download className="size-4" aria-hidden="true" />
Download PDF
</a>
) : null}
</div>
{next ? (
<Link
href={`/projects/${next.slug}`}
className="mt-10 flex items-center justify-between border-t border-white/10 pt-6 text-neutral-100 hover:text-white"
>
<span>
<span className="block text-[11px] uppercase tracking-[0.2em] text-neutral-500">Next project</span>
<span className="mt-1 block font-serif text-xl">{next.title}
</span>
</span>
<ArrowUpRight className="size-5" aria-hidden="true" />
</Link>
) : null}
</motion.aside>
)
}
/* ------------------------------------------------------------------ */
/* Lightbox: the picture grows out of its tile */
/* ------------------------------------------------------------------ */
function Lightbox({
images,
unoptimized,
index,
origin,
onIndex,
onClose,
}: {
images: GalleryImage[]
unoptimized: boolean
index: number
origin: Rect | null
onIndex: (i: number) => void
onClose: () => void
}) {
const [vp, setVp] = useState({ w: window.innerWidth, h: window.innerHeight
})
const [entered, setEntered] = useState(false)
const closeRef = useRef<HTMLButtonElement>(null)
const swipeStart = useRef<number | null>(null)
const [broken, setBroken] = useState<Set<number>>(() => new Set())
const n = images.length
useEffect(() => {
setEntered(true)
closeRef.current?.focus()
const onResize = () => setVp({ w: window.innerWidth, h:
window.innerHeight })
window.addEventListener("resize", onResize)
return () => window.removeEventListener("resize", onResize)
}, [])
const go = useCallback((dir: 1 | -1) => onIndex((index + dir + n) % n),
[index, n, onIndex])
useEffect(() => {
const onKey = (e: KeyboardEvent) => {
if (e.key === "ArrowRight") go(1)
if (e.key === "ArrowLeft") go(-1)
}
window.addEventListener("keydown", onKey)
return () => window.removeEventListener("keydown", onKey)
}, [go])
    // Load the neighbouring pictures in the background so that next/previous
    // feels instant.
    useEffect(() => {
      for (const step of [1, -1]) {
        const neighbour = images[(index + step + n) % n]
        if (neighbour) {
          const preload = new window.Image()
          preload.src = neighbour.src
        }
      }
    }, [index, n, images])

    const img = images[index]
    const mobile = vp.w < 768
const maxW = vp.w - (mobile ? 24 : 160)
const maxH = vp.h - (mobile ? 170 : 150)
const scale = Math.min(maxW / img.width, maxH / img.height)
const w = Math.round(img.width * scale)
const h = Math.round(img.height * scale)
const final = { left: Math.round((vp.w - w) / 2), top: Math.round((vp.h -
h) / 2) - 12, width: w, height: h }
const navButton =
"absolute z-[2] flex size-11 items-center justify-center rounded-full border border-white/20 bg-[#2a2a2a]/80 text-neutral-100 transition-colors hover:bg-[#3a3a3a] focus-visible:ring-2 focus-visible:ring-white/70"
return (
<motion.div
role="dialog"
aria-modal="true"
aria-label="Image viewer"
className="fixed inset-0 z-[80] bg-[#0a0a0a]/95"
initial={{ opacity: 0 }}
animate={{ opacity: 1 }}
exit={{ opacity: 0 }}
transition={{ duration: 0.3 }}
onPointerDown={(e) => (swipeStart.current = e.clientX)}
onPointerUp={(e) => {
if (swipeStart.current === null) return
const dx = e.clientX - swipeStart.current
swipeStart.current = null
if (Math.abs(dx) > 60) go(dx < 0 ? 1 : -1)
else if (e.target === e.currentTarget) onClose()
}}
>
<AnimatePresence>
<motion.div
key={index}
className="absolute overflow-hidden"
style={{ position: "fixed" }}
initial={!entered && origin ? { ...origin, opacity: 1 } : {
...final, opacity: 0 }}
animate={{ ...final, opacity: 1 }}
exit={{ opacity: 0 }}
transition={{ duration: 0.65, ease: EASE }}
>
{broken.has(index) ? (
<span className="absolute inset-0 flex items-center justify-center bg-neutral-900 text-sm text-neutral-500">
Image unavailable
</span>
) : (
<Image
src={img.src}
alt={img.alt}
fill
sizes="100vw"
priority
unoptimized={unoptimized}
draggable={false}
onError={() => {
console.warn("[ProjectGallery] lightbox image failed to load:", img.src)
setBroken((prev) => new Set(prev).add(index))
}}
className="object-cover"
/>
)}
</motion.div>
</AnimatePresence>
<button
ref={closeRef}
type="button"
onClick={onClose}
aria-label="Close image viewer"
className={cn(navButton, "right-4 top-4 md:right-8 md:top-8")}
>
<X className="size-5" aria-hidden="true" />
</button>
<button
type="button"
onClick={() => go(-1)}
aria-label="Previous image"
className={cn(navButton, "bottom-24 left-4 md:bottom-auto md:left-8 md:top-1/2 md:-translate-y-1/2")}
>
<ChevronLeft className="size-5" aria-hidden="true" />
</button>
<button
type="button"
onClick={() => go(1)}
aria-label="Next image"
className={cn(navButton, "bottom-24 right-4 md:bottom-auto md:right-8 md:top-1/2 md:-translate-y-1/2")}
>
<ChevronRight className="size-5" aria-hidden="true" />
</button>
<div className="pointer-events-none absolute inset-x-0 bottom-6 z-[2]
flex flex-col items-center gap-1 px-6 text-center md:bottom-8">
<span className="text-xs tracking-[0.2em] text-neutral-400">
{String(index + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
</span>
<span className="max-w-[60ch] text-sm text-neutral-300">{img.alt}
</span>
</div>
</motion.div>
)
}
