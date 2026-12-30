import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowDownRight,
  MapPin,
  Sparkles,
  Users,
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

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.14]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.35]);

  return (
    <section
      id="beranda"
      ref={containerRef}
      className="relative flex min-h-[100svh] items-end overflow-hidden bg-[#1E1712] pb-14 pt-32 sm:items-center sm:pb-20 sm:pt-36"
    >
      {/* Parallax Architectural Backdrop */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="pointer-events-none absolute inset-0"
      >
        <img
          src="/images/hero-ambience.jpg"
          alt="Suasana interior hangat D'Piros Cafe & Resto Purwokerto"
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1E1712] via-[#1E1712]/65 to-[#1E1712]/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1E1712]/85 via-[#1E1712]/45 to-transparent" />
      </motion.div>

      {/* Subtle warm radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/3 h-80 w-80 rounded-full bg-[#C89B3C]/20 blur-[120px]"
      />

      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-10 mx-auto grid w-full max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:items-end"
      >
        {/* Left Editorial Column */}
        <div className="lg:col-span-8">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="mb-6 inline-flex flex-wrap items-center gap-2 rounded-full border border-[#DFB860]/30 bg-[#1E1712]/60 px-4 py-1.5 text-xs font-medium text-[#FAF6F0]/90 backdrop-blur-md"
          >
            <MapPin className="h-3.5 w-3.5 text-[#DFB860]" />
            <span>{VENUE_INFO.shortAddress}</span>
          </motion.div>

          <h1 className="font-display text-5xl font-semibold leading-[1.03] tracking-tight text-[#FAF6F0] sm:text-6xl lg:text-7xl">
            <BlurText
              text="Hangatnya Rasa, Indahnya Kebersamaan"
              delay={75}
              animateBy="words"
              direction="bottom"
              effect="blur"
              trigger="load"
              stepDuration={0.42}
              className="font-display text-[#FAF6F0]"
            />
            <motion.span
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.45 }}
              className="mt-1 block font-display italic text-[#DFB860]"
            >
              di D&apos;Piros Purwokerto.
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.6 }}
            className="mt-6 max-w-2xl text-base leading-relaxed text-[#FAF6F0]/80 sm:text-lg"
          >
            Ruang makan dan kafe bernuansa kayu hangat di kawasan GOR Satria.
            Temukan menu ramah anak <strong className="text-[#FAF6F0]">Kiddos</strong>,
            paket makan rombongan <strong className="text-[#FAF6F0]">Share Food 5 &amp; 10 Orang</strong>,
            <strong className="text-[#FAF6F0]"> Prasmanan Buffet</strong>, hingga{" "}
            <strong className="text-[#FAF6F0]">Paket Nasi Box</strong> — semua bisa Anda
            jelajahi di sini sebelum berkunjung.
          </motion.p>

          {/* CTA Row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.75 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Magnet padding={55} magnetStrength={3.5} scale={1.04}>
              <a
                href="#menu"
                className="group inline-flex items-center gap-3 rounded-full bg-[#DFB860] px-7 py-4 text-sm font-semibold text-[#1E1712] shadow-[0_18px_38px_-14px_rgba(223,184,96,0.65)] transition-colors hover:bg-[#ecd084]"
              >
                <UtensilsCrossed className="h-4 w-4" />
                Jelajahi Katalog Menu
                <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
            </Magnet>

            <a
              href="#acara"
              className="inline-flex items-center gap-2 rounded-full border border-[#FAF6F0]/25 bg-white/5 px-6 py-4 text-sm font-medium text-[#FAF6F0] backdrop-blur-md transition-colors hover:border-[#DFB860]/60 hover:bg-white/10"
            >
              Lihat Ruang &amp; Fasilitas
            </a>
          </motion.div>
        </div>

        {/* Right Floating Venue Digest Card */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.85 }}
          className="lg:col-span-4"
        >
          <div className="rounded-3xl border border-[#FAF6F0]/15 bg-[#1E1712]/70 p-6 text-[#FAF6F0] shadow-2xl backdrop-blur-xl">
            <div className="flex items-center justify-between border-b border-[#FAF6F0]/12 pb-4">
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#DFB860]">
                Katalog Digital
              </span>
              <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#2F4A36]/80 px-3 py-1 text-[11px] font-medium text-[#FAF6F0]">
                <Sparkles className="h-3 w-3 text-[#DFB860]" />
                View-Only Showcase
              </span>
            </div>

            <div className="mt-4 space-y-3.5 text-sm">
              <div className="flex items-start gap-3">
                <Users className="mt-0.5 h-4 w-4 shrink-0 text-[#DFB860]" />
                <div>
                  <p className="font-semibold text-[#FAF6F0]">
                    Keluarga, Arisan &amp; Instansi
                  </p>
                  <p className="text-xs leading-relaxed text-[#FAF6F0]/70">
                    Dari makan santai bareng anak hingga MoU, rapat, &amp; jamuan buffet.
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2.5 pt-2">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
                  <p className="text-[11px] uppercase tracking-wider text-[#FAF6F0]/60">
                    Mulai Dari
                  </p>
                  <p className="mt-0.5 font-display text-2xl font-semibold text-[#DFB860] tabular-nums">
                    25K
                  </p>
                  <p className="text-[11px] text-[#FAF6F0]/70">Menu Kiddos</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
                  <p className="text-[11px] uppercase tracking-wider text-[#FAF6F0]/60">
                    Fasilitas Acara
                  </p>
                  <p className="mt-0.5 font-display text-2xl font-semibold text-[#DFB860] tabular-nums">
                    Free Room
                  </p>
                  <p className="text-[11px] text-[#FAF6F0]/70">Min. 20 Pax</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
