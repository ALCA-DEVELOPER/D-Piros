---
name: motion-and-react-bits
description: >-
  Interactive animation choreography using Framer Motion, React Bits components,
  GSAP, and Lenis smooth scrolling. Activate when building hero entrances,
  scroll-driven storytelling, interactive menu cards, hover micro-interactions,
  or installing/integrating React Bits components.
---

# Motion & React Bits Choreography

## Stack Overview
- **Framer Motion (`framer-motion`):** Layout animations (`layoutId` for active menu tabs & pill indicators), spring-based modals/drawers, staggered card reveals, and `useScroll` / `useTransform` parallax depth.
- **React Bits (`src/components/reactbits/`):** Owned, customizable interactive UI primitives installed via `shadcn` CLI (`@react-bits/<Name>-TS-TW`), such as:
  - `BlurText` / `SplitText` for expressive hero & section headlines
  - `SpotlightCard` for tactile menu package cards with cursor-following glow
  - `TiltedCard` for signature dish & venue photo showcases
  - `Magnet` for playful magnetic CTA buttons (WhatsApp / Explore Menu)
  - `CountUp` for venue stats (e.g. menu choices, seating capacity, pax packages)
- **Lenis (`lenis`):** Smooth inertial scrolling synced cleanly with scroll listeners and disabled automatically when `prefers-reduced-motion: reduce` is active.

## Motion Design Rules
1. **Purposeful Choreography:** Every animation must clarify hierarchy or delight interaction—never block reading or delay content visibility beyond ~0.5s.
2. **GPU-Composited Properties Only:** Animate `transform`, `opacity`, and `clip-path`. Avoid animating `width`, `height`, `top`, or `left` directly (use Framer Motion `layout` instead).
3. **Shared-Element Transitions:** Use `layoutId` for menu category tabs and the 5-pax / 10-pax toggle so switching feels fluid and tactile.
4. **Viewport Triggers:** Use `viewport={{ once: true, amount: 0.2 }}` so below-the-fold sections animate once smoothly without flickering on scroll-back.
5. **Accessibility First:** Respect `prefers-reduced-motion` via Framer Motion's `<MotionConfig reducedMotion="user">` wrapper at app root.
