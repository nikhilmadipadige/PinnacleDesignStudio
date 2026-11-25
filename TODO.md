# Pinnacle Design Studio — delivery checklist

## Shared foundation and visual system
- [ ] Create a working Next.js App Router + TypeScript project with Tailwind CSS and shadcn-style `/components/ui` structure.
- [ ] Configure Motion from `motion/react`, Lenis, lucide-react, next/font typography, responsive design tokens, and the near-black/white/grey palette with restrained antique-gold accents.
- [ ] Add persistent navigation with desktop links, mobile full-screen overlay, an Enquire CTA, footer, visible focus states, and touch-safe interactions.
- [ ] Add `/manus-routes.json` covering `/`, `/projects`, `/projects/:slug`, `/philosophy`, `/founders`, and `/contact`.

## Loading screen and home
- [ ] Add a cinematic loading screen whose progress reflects real hero-asset readiness, remains under roughly 2.5 seconds in normal conditions, causes no layout shift, and is skipped on repeat visits via sessionStorage.
- [ ] Build the dark home hero with an image-led curved gallery whose cards flatten at the centre, fade at the edges, and respond to scroll/drag without fighting page scroll.
- [ ] Add featured projects, a short studio introduction, and an obvious Projects path below the hero.

## Projects and proof-of-work details
- [ ] Add eight typed projects across Residential, Commercial, Hospitality, and Interiors, with stable placeholder architecture imagery and all copy kept in `/data`.
- [ ] Build `/projects` with immersive project tiles, hover/scroll reveals, typology filters, and grid/list toggle controls.
- [ ] Build statically generated `/projects/[slug]` pages with a full-bleed hero, project specs, gallery, story, next-project link, Copy link control, and Download project PDF control.
- [ ] Ensure unknown project slugs return a real not-found response and detail-page metadata reflects the loaded project.

## Philosophy, founders, and atmosphere
- [ ] Add `/philosophy` with large statements that reveal word-by-word/on-scroll, principles, a pinned/parallax-style section, and a restrained 3D-inspired accent.
- [ ] Add typed founder data for Julian Croft, Marcus Thorne, Clara Sterling, Alexander Vance, and Elena Rostova, including role, image, link, and description.
- [ ] Add the founders infinity-globe experience with draggable/inertial presentation, nearest-founder snap, caption/action controls, black canvas treatment, and a swipeable fallback when WebGL/reduced-motion conditions require it.
- [ ] Integrate the provided portal-field component at most twice with a monochrome-capable/static-gradient fallback and lazy mounting behavior.

## Contact and quality
- [ ] Add `/contact` with name, email, phone, project type, budget range, and message fields; validate with zod; show success/error states; and keep the Resend server-action seam environment-driven.
- [ ] Add accessible labels, keyboard navigation, descriptive alt text, reduced-motion behavior, and responsive mobile layouts targeting smooth performance.
- [ ] Add route-level metadata, Open Graph/Twitter metadata where a real public origin is configured, sitemap, robots, and a placeholder project PDF.
- [ ] Confirm typecheck/build and representative desktop/mobile route rendering before checkpointing.
