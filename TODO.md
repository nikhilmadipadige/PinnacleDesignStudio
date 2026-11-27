# Pinnacle Design Studio — rebuild delivery checklist

## Preserved foundation
- [x] Preserve the existing projects index, statically generated project detail pages, philosophy section, contact form, footer, route metadata, sitemap, robots, and `/manus-routes.json` routes.
- [x] Keep the existing portal-field component and reuse it in the home/founders atmosphere layers without rewriting its implementation.
- [x] Keep the existing near-black, white, grey, and restrained antique-gold visual system, responsive typography, loading gate, form validation, and server-action seam.

## Phase 1 — home hero gallery
- [x] Rebuild only the home hero as CSS 3D: no WebGL or React Three Fiber; use a centered black card with a centered two-line white headline, eight image cards, perspective transforms, a flat centre card, curved outer cards, a right-edge fade, and a centered caption.
- [x] Provide automatic drift, drag/swipe input, horizontal wheel input, pointer cancellation, and reduced-motion handling without fighting vertical page scroll.
- [x] Verify the gallery at 1440px desktop and 390px mobile: at least five cards are visible on desktop, at least three on mobile, the headline remains centered and legible, the centre card is flat, outer cards curve, the right edge fades, and no WebGL canvas is used.

## Phase 2 — founders infinity globe
- [x] Use the supplied appendix `Infinite Menu` engine and `gl-matrix` implementation as the globe core; do not replace its sphere geometry, shaders, Arcball math, camera/FOV logic, radius, snapping, or render behavior.
- [x] Load the engine through `next/dynamic` with `ssr: false`, use same-origin founder images from `/public/founders/`, and provide a WebGL2-unavailable fallback carousel/list.
- [x] Add only permitted hardening: RAF cancellation, stopped/disposed state, IntersectionObserver pause/resume, Strict Mode cleanup protection, WebGL context-loss stop/cleanup, touch-device DPR capped at 1.5, `touchAction: pan-y`, and pointercancel handling.
- [x] Update the overlay so the founder name and role sit bottom-left and the hairline circular ArrowUpRight control scrolls to founder anchors.
- [x] Verify the globe at 1440px desktop and 390px mobile with the black canvas treatment, draggable/inertial interaction surface, founder caption/action overlay, same-origin assets, and fallback path.

## Phase 3 — polish and delivery
- [x] Add the translucent blurred navigation backdrop and hairline border without changing the existing navigation destinations or mobile menu.
- [x] Make the project detail action visibly read `Download PDF` with a restrained grey treatment while preserving the download asset.
- [x] Run `pnpm typecheck` and `pnpm build`; verify representative routes return HTTP 200 after the managed Preview runtime is restarted.
- [x] Capture desktop and mobile screenshots after runtime stabilization and record the final checkpoint on `origin/main`.
