---
name: web-qa-polish
description: >-
  Pre-release verification and quality assurance workflow for the D'Piros Cafe
  & Resto web project. Activate after completing major UI implementation or
  before handing off a build to verify compilation, responsiveness, visual
  integrity, and zero-POS compliance.
---

# Web QA & Polish Checklist

## Verification Steps
1. **Type & Build Integrity:**
   - Run `npm run build` and verify zero TypeScript (`tsc`) or Vite bundling errors.
2. **Zero-POS Compliance Audit:**
   - Confirm no shopping cart, checkout flow, order total calculator for payment, or POS state exists anywhere in the UI.
   - Verify all menu prices and package details match the official D'Piros menu references.
3. **Responsive & Visual Check:**
   - Test across mobile (`375px`), tablet (`768px`), and desktop (`1440px`) viewports.
   - Ensure no horizontal overflow from animated elements, tilted cards, or marquees.
4. **Motion & Performance Audit:**
   - Verify `<MotionConfig reducedMotion="user">` is active.
   - Confirm smooth 60fps scrolling with Lenis and crisp hover/tab transitions on menu cards.
5. **Contact & Navigation Check:**
   - Verify Instagram (`@d.piroscaferesto`), WhatsApp (`081224466858`), and Purwokerto address links are accurate and open cleanly in new tabs where external.
