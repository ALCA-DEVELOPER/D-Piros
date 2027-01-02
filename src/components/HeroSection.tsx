import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowDownRight,
  Instagram,
  MapPin,
  Sparkles,
  UtensilsCrossed,
} from "lucide-react";
import BlurText from "@/components/BlurText";
import Magnet from "@/components/Magnet";
import { VENUE_INFO } from "@/data/dpirosData";

export default function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const colLeftY = useTransform(scrollYProgress, [0, 1], [0, -28]);
  const colRightY = useTransform(scrollYProgress, [0, 1], [0, 32]);

  return (
    <section
      id="beranda"
      ref={containerRef}
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-[#0A0908] pb-16 pt-28 sm:pb-20 sm:pt-32"
    >
      {/* Subtle Architectural Teak Slats & Warm Obsidian Ambient Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(212,175,55,0.12)_0%,transparent_52%),radial-gradient(ellipse_at_bottom_right,rgba(38,89,56,0.22)_0%,transparent_55%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, #D4AF37 0px, #D4AF37 1px, transparent 1px, transparent 42px)",
        }}
      />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Editorial Brand Column */}
        <div className="lg:col-span-6">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="mb-5 inline-flex flex-wrap items-center gap-2 rounded-full border border-[#D4AF37]/30 bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-[#FAF6F0]/90 backdrop-blur-md"
          >
            <MapPin className="h-3.5 w-3.5 text-[#DFB860]" />
            <span>{VENUE_INFO.shortAddress}</span>
          </motion.div>

          {/* Official Instagram Wordmark Accent */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="mb-4 flex items-center gap-3"
          >
            <span className="h-px w-8 bg-[#D4AF37]/60" />
            <span className="text-xs font-semibold uppercase tracking-[0.26em] text-[#DFB860]">
              &ldquo;{VENUE_INFO.motto}&rdquo;
            </span>
          </motion.div>

          <h1 className="font-display text-5xl font-semibold leading-[1.03] tracking-tight text-[#FAF6F0] sm:text-6xl xl:text-[68px]">
            <BlurText
              text="Hangatnya Rasa, Indahnya Kebersamaan"
              delay={70}
              animateBy="words"
              direction="bottom"
              effect="blur"
              trigger="load"
              stepDuration={0.4}
              className="font-display text-[#FAF6F0]"
            />
            <motion.span
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.45 }}
              className="mt-1 block font-display italic text-[#DFB860]"
            >
              di D&apos;Piros Purwokerto.
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.55 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-[#FAF6F0]/75 sm:text-lg"
          >
            Paviliun kayu semi-outdoor dengan kolam koi ikonik di kawasan GOR
            Satria. Jelajahi menu ramah anak{" "}
            <strong className="text-[#FAF6F0]">Kiddos</strong>, paket rombongan{" "}
            <strong className="text-[#FAF6F0]">Share Food 5 &amp; 10 Orang</strong>,{" "}
            <strong className="text-[#FAF6F0]">Prasmanan Buffet</strong>, hingga{" "}
            <strong className="text-[#FAF6F0]">Paket Nasi Box</strong> — siap
            menemani setiap momen kebersamaan Anda.
          </motion.p>

          {/* CTA Row */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.7 }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <Magnet padding={55} magnetStrength={3.5} scale={1.04}>
              <a
                href="#menu"
                className="group inline-flex items-center gap-3 rounded-full bg-[#DFB860] px-7 py-4 text-sm font-semibold text-[#0A0908] shadow-[0_18px_38px_-14px_rgba(223,184,96,0.55)] transition-colors hover:bg-[#ecd084]"
              >
                <UtensilsCrossed className="h-4 w-4" />
                Jelajahi Katalog Menu
                <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
            </Magnet>

            <a
              href={VENUE_INFO.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#FAF6F0]/20 bg-white/[0.04] px-6 py-4 text-sm font-medium text-[#FAF6F0] backdrop-blur-md transition-colors hover:border-[#DFB860]/60 hover:text-[#DFB860]"
            >
              <Instagram className="h-4 w-4" />
              {VENUE_INFO.instagramHandle}
            </a>
          </motion.div>

          {/* Quick Digest Strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.65, delay: 0.85 }}
            className="mt-9 grid max-w-md grid-cols-3 gap-3 border-t border-white/10 pt-6"
          >
            <div>
              <p className="font-display text-2xl font-semibold text-[#DFB860] tabular-nums">
                25K
              </p>
              <p className="text-[11px] text-[#FAF6F0]/60">Mulai Menu Anak</p>
            </div>
            <div>
              <p className="font-display text-2xl font-semibold text-[#DFB860]">
                Free Room
              </p>
              <p className="text-[11px] text-[#FAF6F0]/60">Min. 20 Pax</p>
            </div>
            <div>
              <p className="font-display text-2xl font-semibold text-[#DFB860]">
                4 Kategori
              </p>
              <p className="text-[11px] text-[#FAF6F0]/60">Kiddos s/d Buffet</p>
            </div>
          </motion.div>
        </div>

        {/* Right Editorial Organic Instagram Collage (Native Portrait Aspect Ratios!) */}
        <div className="lg:col-span-6">
          <div className="relative mx-auto grid max-w-lg grid-cols-12 items-center gap-3.5 sm:gap-4 lg:max-w-none">
            {/* Main Tall Real Pavilion + Koi Pond Photo */}
            <motion.div
              style={{ y: colLeftY }}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.25 }}
              className="col-span-7"
            >
              <div className="group relative overflow-hidden rounded-3xl border border-[#D4AF37]/25 bg-[#141210] shadow-[0_24px_70px_-20px_rgba(0,0,0,0.85)]">
                <img
                  src="/images/ig/pavilion-koi.jpg"
                  alt="Paviliun kayu semi-outdoor dan kolam koi asli D'Piros Cafe & Resto Purwokerto"
                  className="aspect-[9/14] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0908]/85 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/35 bg-[#0A0908]/75 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#DFB860] backdrop-blur-md">
                    <Sparkles className="h-3 w-3" />
                    @d.piroscaferesto
                  </span>
                  <p className="mt-2 font-display text-xl font-semibold text-[#FAF6F0]">
                    Paviliun &amp; Kolam Koi
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Stacked Right Column: Real 3D Wood Slat Sign + Real Interior Bar */}
            <motion.div
              style={{ y: colRightY }}
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="col-span-5 flex flex-col gap-3.5 sm:gap-4"
            >
              <div className="group relative overflow-hidden rounded-3xl border border-white/15 bg-[#141210] shadow-xl">
                <img
                  src="/images/ig/slat-signage.jpg"
                  alt="Signage 3D D'piros di dinding kisi kayu tropis"
                  className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0908]/70 via-transparent to-transparent" />
                <p className="absolute bottom-3 left-3 text-[11px] font-semibold text-[#FAF6F0]/90">
                  Kisi Kayu D&apos;piros
                </p>
              </div>

              <div className="group relative overflow-hidden rounded-3xl border border-[#265938]/40 bg-[#141210] shadow-xl">
                <img
                  src="/images/ig/interior-koi-bar.jpg"
                  alt="Interior bar marmer hitam dan meja makan D'Piros"
                  className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0908]/75 via-transparent to-transparent" />
                <p className="absolute bottom-3 left-3 text-[11px] font-semibold text-[#FAF6F0]/90">
                  Suasana Malam &amp; Bar
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
