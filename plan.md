# Pinnacle Design Studio — implementation plan

## Product direction

Build a dark-first architecture studio portfolio that feels like a quiet, cinematic archive: image-led, editorial, precise, and deliberately paced. The site should make project proof easy to retrieve and share while preserving the atmosphere of a high-end studio portfolio.

## Design system

Three candidate directions were considered: **Cinematic editorial minimalism** (0.06), **Monochrome museum catalogue** (0.04), and **Quiet brutalist archive** (0.03). The selected direction is **Cinematic editorial minimalism**.

### Design movement
A restrained architecture-editorial system with near-black surfaces, hairline rules, oversized serif statements, compact grotesk metadata, and slow transform/opacity motion.

### Core principles
1. Let the work occupy the page: images are large, copy is concise, and layout provides generous negative space.
2. Treat navigation and metadata as an instrument panel: small, uppercase, letter-spaced, and always legible.
3. Use motion as spatial choreography: reveals, image scale, and shared-looking transitions should feel eased and intentional.
4. Keep monochrome as the base language; reserve the founders/contact glow for a faint atmospheric accent.

### Color philosophy
Near-black (#0a0a0a) gives the photography room to breathe and makes white typography feel architectural rather than decorative. Grey text establishes hierarchy without introducing a second visual mood. A muted gold is used only for founder/contact eyebrows and small status cues, while the portal glow is kept low-contrast and atmospheric.

### Layout paradigm
Use a vertical editorial spine with full-bleed or edge-to-edge image moments, offset metadata rails, and asymmetric project rows instead of a centered card grid. On smaller screens, collapse to a single reading column while preserving the offset feeling through inset media and rules.

### Signature elements
- A persistent top nav with a thin progress/section line and small mono-like labels.
- Project tiles that combine oversized imagery with an indexed title and typology metadata.
- Faint portal-field atmosphere behind founders/contact headers, with a CSS fallback for low-power or reduced-motion contexts.

### Interaction philosophy
Interactions should feel tactile and reversible. Hover expands the visual field and reveals secondary metadata; drag/scroll gestures are captured only inside their canvases; every interaction has a keyboard-visible equivalent or a simple fallback carousel/list.

### Animation
Use Motion for opacity, transform, clip-path, and scale. Prefer 500–900ms cubic-bezier easings for editorial reveals, 120–220ms for control feedback, and no continuous animation when reduced motion is enabled. The loading screen is gated by actual hero-image readiness and skipped after the first session view.

### Typography system
Use Instrument Serif for display headlines and project titles, with Inter Tight for navigation, metadata, buttons, and forms. Display headings are large but allowed to wrap naturally; body copy is compact and breathable. Small labels use uppercase with 0.14–0.2em tracking.

### Brand essence
Pinnacle is a spatial design studio that turns rigorous architecture into memorable, shareable proof of craft. Personality: measured, exacting, atmospheric.

### Brand voice
Headlines are short and assured. CTAs are direct, never salesy. Example lines: “A considered record of spaces made.” and “Send the work that matters.”

### Wordmark and logo
Use a compact two-line placeholder wordmark with a tiny square mark: “PINNACLE / DESIGN STUDIO”. The mark is a simple outlined square with one offset corner, suggesting a plan drawing without competing with project imagery.

### Signature brand color
Muted antique gold (#b79b6c), used sparingly as an editorial index rather than a decorative accent.

## Implementation approach

Use a hand-authored Next.js App Router + TypeScript project with Tailwind CSS, Motion, Lenis, lucide-react, react-hook-form, zod, and a minimal server action boundary for the contact form. Keep all project and founder content in typed `/data` modules. Use `next/image` with stable Unsplash image URLs and a remote pattern in `next.config.mjs`.

The home page contains the cinematic loading gate, a lightweight curved gallery built with CSS transforms, featured projects, a studio intro, and an editorial founders preview. `/projects` provides typology filters and a grid/list toggle. `/projects/[slug]` is statically generated with specs, a gallery, copy-link/download actions, and a next-project link. `/philosophy`, `/founders`, and `/contact` provide dedicated views while the shared nav anchors the experience.

The founders experience is implemented as a progressive enhancement: a drag-responsive CSS sphere of founder discs on capable devices and a semantic swipeable/stacked founder list fallback. The portal-field component is integrated as an isolated iframe effect with a static-gradient fallback. The contact form validates with zod and exposes a clear server-action seam; Resend wiring is left environment-driven so the site remains runnable without a key.

## Project structure

- `app/`: routes, metadata, layout, sitemap, robots, and server actions.
- `components/`: shared navigation, loading gate, hero gallery, project cards, founders globe/fallback, portal wrapper, forms, and UI primitives.
- `data/`: typed project, founder, and philosophy content.
- `public/`: logo, placeholder project PDF, and route manifest.
- `lib/`: shared utilities, content helpers, and validation.
- `styles/`: Tailwind/global styling and design tokens.

## Delivery workflow

1. Scaffold dependencies and app shell.
2. Build the shared visual language, navigation, loading gate, and home hero.
3. Add projects index and statically generated project details with proof-of-work controls.
4. Add founders and portal-field progressive enhancement.
5. Add philosophy and validated contact flow.
6. Run diagnostics/build, start the platform-managed preview server, and inspect representative desktop/mobile routes.
