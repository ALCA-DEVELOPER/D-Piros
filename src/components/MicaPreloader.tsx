import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

interface MicaPreloaderProps {
  onComplete: () => void;
}

const EASE_LIQUID: [number, number, number, number] = [0.65, 0, 0.35, 1];
const EASE_CURTAIN: [number, number, number, number] = [0.76, 0, 0.24, 1];

/**
 * Awwwards MICA-inspired modular block-to-letter negative-space morphing preloader,
 * tailored to D'Piros Cafe & Resto's official Instagram identity:
 * pure obsidian black (#080808), metallic heritage gold (#DFB860 / #C89B3C),
 * and botanical emerald green (#2D6A43) echoing the leaf motif in D'Piros's logo.
 *
 * Choreography:
 * 1. "blocks"  — Crisp 2x3 modular solid rectangular blocks separated by pure black gutters.
 * 2. "carve"   — Pure black negative-space cutouts smoothly expand & pinch into each solid
 *                block simultaneously to sculpt ultra-bold stacked "D P I" / "R O S".
 * 3. "crest"   — Clean morph hold transitioning seamlessly into the official circular
 *                Instagram D'piros logo emblem with warm golden aura.
 * 4. "exit"    — Sleek full-screen obsidian curtain lifts upward to reveal the live site.
 */
export default function MicaPreloader({ onComplete }: MicaPreloaderProps) {
  const [phase, setPhase] = useState<"blocks" | "carve" | "crest" | "exit">(
    "blocks"
  );

  useEffect(() => {
    const prefersReduced = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      const fast = window.setTimeout(onComplete, 250);
      return () => window.clearTimeout(fast);
    }

    // Lock scroll during preloader
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const t1 = window.setTimeout(() => setPhase("carve"), 420);
    const t2 = window.setTimeout(() => setPhase("crest"), 1950);
    const t3 = window.setTimeout(() => setPhase("exit"), 2750);
    const t4 = window.setTimeout(() => {
      document.body.style.overflow = prevOverflow;
      onComplete();
    }, 3450);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
      window.clearTimeout(t4);
    };
  }, [onComplete]);

  const carved = phase === "carve" || phase === "crest" || phase === "exit";

  return (
    <AnimatePresence>
      {phase !== "exit" && (
        <motion.div
          key="mica-preloader"
          initial={{ y: "0%" }}
          exit={{
            y: "-100%",
            transition: { duration: 0.72, ease: EASE_CURTAIN },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#080808]"
          aria-label="Memuat D'Piros Cafe & Resto"
          role="status"
        >
          {/* Subtle warm ambient gold & botanical aura matching D'Piros evening mood */}
          <motion.div
            aria-hidden="true"
            animate={{
              opacity: phase === "crest" ? 0.32 : 0.14,
              scale: phase === "crest" ? 1.15 : 0.92,
            }}
            transition={{ duration: 0.9, ease: EASE_LIQUID }}
            className="pointer-events-none absolute h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.45)_0%,rgba(45,106,67,0.22)_45%,transparent_72%)] blur-3xl"
          />

          {/* Center Stage: MICA Modular Block-to-Logo Morph -> Official IG Crest */}
          <div className="relative flex h-56 w-56 items-center justify-center sm:h-64 sm:w-64">
            {/* Layer 1: MICA 2x3 Modular Blocks Carving into DPI / ROS */}
            <motion.div
              animate={{
                opacity: phase === "crest" ? 0 : 1,
                scale: phase === "crest" ? 0.86 : 1,
                filter: phase === "crest" ? "blur(8px)" : "blur(0px)",
              }}
              transition={{ duration: 0.55, ease: EASE_LIQUID }}
              className="absolute inset-0 flex items-center justify-center"
            >
              <svg
                viewBox="0 0 264 196"
                className="h-44 w-56 sm:h-52 sm:w-64"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  {/* Warm metallic gold gradient matching D'Piros Instagram logo */}
                  <linearGradient
                    id="dpirosGold"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#F0D483" />
                    <stop offset="50%" stopColor="#D4AF37" />
                    <stop offset="100%" stopColor="#A97E24" />
                  </linearGradient>

                  {/* Botanical emerald-gold tint for the iconic "D" block */}
                  <linearGradient
                    id="dpirosBotanical"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="#3D8A57" />
                    <stop offset="48%" stopColor="#265938" />
                    <stop offset="100%" stopColor="#D4AF37" />
                  </linearGradient>

                  {/* Negative-space carving masks — pure MICA liquid cutout technique */}
                  <mask id="mask-D">
                    <rect x="0" y="0" width="264" height="196" fill="white" />
                    {/* Outer right corners softly round into ultra-bold D */}
                    <motion.path
                      initial={{
                        d: "M 102 0 L 102 0 L 102 0 C 102 0 102 0 102 0 Z",
                      }}
                      animate={{
                        d: carved
                          ? "M 58 0 L 102 0 L 102 44 C 102 18 84 0 58 0 Z"
                          : "M 102 0 L 102 0 L 102 0 C 102 0 102 0 102 0 Z",
                      }}
                      transition={{ duration: 0.85, ease: EASE_LIQUID }}
                      fill="black"
                    />
                    <motion.path
                      initial={{
                        d: "M 102 90 L 102 90 L 102 90 C 102 90 102 90 102 90 Z",
                      }}
                      animate={{
                        d: carved
                          ? "M 58 90 L 102 90 L 102 46 C 102 72 84 90 58 90 Z"
                          : "M 102 90 L 102 90 L 102 90 C 102 90 102 90 102 90 Z",
                      }}
                      transition={{ duration: 0.85, ease: EASE_LIQUID }}
                      fill="black"
                    />
                    {/* Interior circular counter expands cleanly at the heart of D */}
                    <motion.circle
                      cx="48"
                      cy="45"
                      initial={{ r: 0 }}
                      animate={{ r: carved ? 18 : 0 }}
                      transition={{
                        duration: 0.85,
                        delay: 0.05,
                        ease: EASE_LIQUID,
                      }}
                      fill="black"
                    />
                  </mask>

                  <mask id="mask-P">
                    <rect x="0" y="0" width="264" height="196" fill="white" />
                    {/* Top-right curve of P */}
                    <motion.path
                      initial={{
                        d: "M 206 0 L 206 0 L 206 0 C 206 0 206 0 206 0 Z",
                      }}
                      animate={{
                        d: carved
                          ? "M 178 0 L 206 0 L 206 28 C 206 11 194 0 178 0 Z"
                          : "M 206 0 L 206 0 L 206 0 C 206 0 206 0 206 0 Z",
                      }}
                      transition={{ duration: 0.85, ease: EASE_LIQUID }}
                      fill="black"
                    />
                    {/* Lower-right stem cutout slides inward from right edge */}
                    <motion.rect
                      y="56"
                      height="36"
                      rx="8"
                      initial={{ x: 208, width: 0 }}
                      animate={
                        carved ? { x: 150, width: 58 } : { x: 208, width: 0 }
                      }
                      transition={{
                        duration: 0.85,
                        delay: 0.08,
                        ease: EASE_LIQUID,
                      }}
                      fill="black"
                    />
                    {/* Upper circular counter of P */}
                    <motion.circle
                      cx="164"
                      cy="29"
                      initial={{ r: 0 }}
                      animate={{ r: carved ? 13 : 0 }}
                      transition={{
                        duration: 0.8,
                        delay: 0.1,
                        ease: EASE_LIQUID,
                      }}
                      fill="black"
                    />
                  </mask>

                  <mask id="mask-R">
                    <rect x="0" y="0" width="264" height="196" fill="white" />
                    {/* Top-right round corner of R */}
                    <motion.path
                      initial={{
                        d: "M 80 106 L 80 106 L 80 106 C 80 106 80 106 80 106 Z",
                      }}
                      animate={{
                        d: carved
                          ? "M 54 106 L 80 106 L 80 132 C 80 117 69 106 54 106 Z"
                          : "M 80 106 L 80 106 L 80 106 C 80 106 80 106 80 106 Z",
                      }}
                      transition={{ duration: 0.85, ease: EASE_LIQUID }}
                      fill="black"
                    />
                    {/* Upper circular counter of R */}
                    <motion.circle
                      cx="40"
                      cy="132"
                      initial={{ r: 0 }}
                      animate={{ r: carved ? 12 : 0 }}
                      transition={{
                        duration: 0.8,
                        delay: 0.12,
                        ease: EASE_LIQUID,
                      }}
                      fill="black"
                    />
                    {/* Bottom arched leg cutout rising upward (pure MICA 'A' style) */}
                    <motion.path
                      initial={{
                        d: "M 28 196 C 28 196 52 196 52 196 L 52 196 L 28 196 Z",
                      }}
                      animate={{
                        d: carved
                          ? "M 28 196 C 28 164 52 164 52 196 L 52 196 L 28 196 Z"
                          : "M 28 196 C 28 196 52 196 52 196 L 52 196 L 28 196 Z",
                      }}
                      transition={{
                        duration: 0.85,
                        delay: 0.08,
                        ease: EASE_LIQUID,
                      }}
                      fill="black"
                    />
                    {/* Right mid notch separating R bowl and leg */}
                    <motion.circle
                      cx="82"
                      cy="157"
                      initial={{ r: 0 }}
                      animate={{ r: carved ? 11 : 0 }}
                      transition={{
                        duration: 0.8,
                        delay: 0.12,
                        ease: EASE_LIQUID,
                      }}
                      fill="black"
                    />
                  </mask>

                  <mask id="mask-O">
                    <rect x="0" y="0" width="264" height="196" fill="white" />
                    {/* Central circular negative-space hole expanding inside O */}
                    <motion.circle
                      cx="132"
                      cy="151"
                      initial={{ r: 0 }}
                      animate={{ r: carved ? 20 : 0 }}
                      transition={{
                        duration: 0.85,
                        delay: 0.06,
                        ease: EASE_LIQUID,
                      }}
                      fill="black"
                    />
                  </mask>

                  <mask id="mask-S">
                    <rect x="0" y="0" width="264" height="196" fill="white" />
                    {/* Upper-right pill cutout carving into S from the right */}
                    <motion.rect
                      y="129"
                      height="14"
                      rx="7"
                      initial={{ x: 266, width: 0 }}
                      animate={
                        carved ? { x: 214, width: 54 } : { x: 266, width: 0 }
                      }
                      transition={{
                        duration: 0.85,
                        delay: 0.1,
                        ease: EASE_LIQUID,
                      }}
                      fill="black"
                    />
                    {/* Lower-left pill cutout carving into S from the left */}
                    <motion.rect
                      y="160"
                      height="14"
                      rx="7"
                      initial={{ x: 182, width: 0 }}
                      animate={
                        carved ? { x: 182, width: 54 } : { x: 182, width: 0 }
                      }
                      transition={{
                        duration: 0.85,
                        delay: 0.1,
                        ease: EASE_LIQUID,
                      }}
                      fill="black"
                    />
                  </mask>
                </defs>

                {/* ROW 1: D  P  I  (Modular MICA proportions with crisp 14px gutters) */}
                {/* Block D (Botanical Emerald-Gold) */}
                <rect
                  x="0"
                  y="0"
                  width="102"
                  height="90"
                  rx="4"
                  fill="url(#dpirosBotanical)"
                  mask="url(#mask-D)"
                />

                {/* Block P (Warm Heritage Gold) */}
                <rect
                  x="116"
                  y="0"
                  width="90"
                  height="90"
                  rx="4"
                  fill="url(#dpirosGold)"
                  mask="url(#mask-P)"
                />

                {/* Block I (Stationary vertical pillar — pure MICA signature) */}
                <rect
                  x="220"
                  y="0"
                  width="44"
                  height="90"
                  rx="4"
                  fill="url(#dpirosGold)"
                />

                {/* ROW 2: R  O  S */}
                {/* Block R */}
                <rect
                  x="0"
                  y="106"
                  width="80"
                  height="90"
                  rx="4"
                  fill="url(#dpirosGold)"
                  mask="url(#mask-R)"
                />

                {/* Block O (Smoothly rounds corners from block -> geometric O) */}
                <motion.rect
                  x="92"
                  y="106"
                  width="80"
                  height="90"
                  initial={{ rx: 4 }}
                  animate={{ rx: carved ? 38 : 4 }}
                  transition={{ duration: 0.85, ease: EASE_LIQUID }}
                  fill="url(#dpirosGold)"
                  mask="url(#mask-O)"
                />

                {/* Block S (Smoothly rounds corners & carves S) */}
                <motion.rect
                  x="184"
                  y="106"
                  width="80"
                  height="90"
                  initial={{ rx: 4 }}
                  animate={{ rx: carved ? 24 : 4 }}
                  transition={{ duration: 0.85, ease: EASE_LIQUID }}
                  fill="url(#dpirosGold)"
                  mask="url(#mask-S)"
                />
              </svg>
            </motion.div>

            {/* Layer 2: Official D'Piros Instagram Emblem Reveal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.84 }}
              animate={{
                opacity: phase === "crest" ? 1 : 0,
                scale: phase === "crest" ? 1 : 0.84,
              }}
              transition={{ duration: 0.55, ease: EASE_LIQUID }}
              className="absolute inset-0 flex flex-col items-center justify-center"
            >
              <div className="relative overflow-hidden rounded-full border border-[#DFB860]/35 bg-black p-2 shadow-[0_0_60px_-10px_rgba(212,175,55,0.45)]">
                <img
                  src="/images/ig/logo-dpiros.jpg"
                  alt="Logo resmi D'Piros Cafe & Resto"
                  className="h-32 w-32 rounded-full object-cover sm:h-36 sm:w-36"
                />
              </div>
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{
                  opacity: phase === "crest" ? 1 : 0,
                  y: phase === "crest" ? 0 : 8,
                }}
                transition={{ duration: 0.45, delay: 0.12 }}
                className="mt-4 text-[11px] font-medium uppercase tracking-[0.34em] text-[#DFB860]/85"
              >
                Purwokerto
              </motion.p>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
