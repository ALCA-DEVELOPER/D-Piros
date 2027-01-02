import { motion } from "framer-motion";
import {
  Clock,
  ExternalLink,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import Magnet from "@/components/Magnet";
import { VENUE_INFO } from "@/data/dpirosData";

export default function LocationSection() {
  return (
    <section
      id="lokasi"
      className="relative overflow-hidden bg-[#0A0908] py-20 text-[#FAF6F0] sm:py-28"
    >
      {/* Ambient botanical & gold glow matching IG theme */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 top-10 h-96 w-96 rounded-full bg-[#265938]/30 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-[#D4AF37]/12 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-stretch">
          {/* Left Info Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-between lg:col-span-6"
          >
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#DFB860]">
                Kunjungi D&apos;Piros Purwokerto
              </p>
              <h2 className="mt-3 font-display text-4xl font-semibold leading-[1.08] text-[#FAF6F0] sm:text-5xl">
                Lokasi Strategis di Kawasan{" "}
                <span className="italic text-[#DFB860]">GOR Satria.</span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#FAF6F0]/75 sm:text-base">
                Ingin menanyakan ketersediaan ruang meeting, request menu
                prasmanan, atau langsung berkunjung bersama keluarga? Hubungi
                admin D&apos;Piros secara langsung via WhatsApp atau kunjungi
                lokasi kami.
              </p>

              {/* Details Stack */}
              <div className="mt-8 space-y-4">
                <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#DFB860]" />
                  <div>
                    <h3 className="font-sans text-sm font-semibold text-[#FAF6F0]">
                      Alamat Lengkap
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#FAF6F0]/75">
                      {VENUE_INFO.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#DFB860]" />
                  <div className="w-full">
                    <h3 className="font-sans text-sm font-semibold text-[#FAF6F0]">
                      Jam Operasional
                    </h3>
                    <div className="mt-2 space-y-1.5 text-sm">
                      {VENUE_INFO.hours.map((item) => (
                        <div
                          key={item.days}
                          className="flex flex-wrap items-center justify-between gap-2 text-[#FAF6F0]/80"
                        >
                          <span>{item.days}</span>
                          <span className="font-medium text-[#DFB860] tabular-nums">
                            {item.time}
                          </span>
                        </div>
                      ))}
                    </div>
                    <p className="mt-2.5 text-xs text-[#FAF6F0]/55">
                      *{VENUE_INFO.hoursNote}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#DFB860]" />
                  <div className="space-y-1">
                    <h3 className="font-sans text-sm font-semibold text-[#FAF6F0]">
                      Kontak Admin &amp; Reservasi
                    </h3>
                    <p className="text-sm text-[#FAF6F0]/80 tabular-nums">
                      Admin 1: {VENUE_INFO.whatsappPrimary}
                    </p>
                    <p className="text-sm text-[#FAF6F0]/80 tabular-nums">
                      Admin 2: {VENUE_INFO.whatsappSecondary}
                    </p>
                    <p className="text-sm text-[#FAF6F0]/80 tabular-nums">
                      Acara &amp; Buffet: {VENUE_INFO.whatsappEvent}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Direct Action Buttons (No POS, purely informational/inquiry) */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Magnet padding={45} magnetStrength={4} scale={1.03}>
                <a
                  href={VENUE_INFO.whatsappPrimaryHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#DFB860] px-6 py-3.5 text-sm font-semibold text-[#0A0908] transition-colors hover:bg-[#ecd084]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Tanya via WhatsApp
                </a>
              </Magnet>

              <a
                href={VENUE_INFO.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-5 py-3.5 text-sm font-medium text-[#FAF6F0] transition-colors hover:border-[#DFB860]/60 hover:text-[#DFB860]"
              >
                <Instagram className="h-4 w-4" />
                {VENUE_INFO.instagramHandle}
              </a>
            </div>
          </motion.div>

          {/* Right Map Frame */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="relative z-0 isolate flex flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#141210] shadow-2xl lg:col-span-6"
          >
            <div className="relative min-h-[340px] flex-1">
              <iframe
                title="Peta Lokasi D'Piros Cafe & Resto Purwokerto"
                src={VENUE_INFO.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[340px] w-full border-0 grayscale-[20%] contrast-[1.03]"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#0A0908]/95 px-5 py-4">
              <p className="text-xs text-[#FAF6F0]/75">
                Kawasan GOR Satria • Purwokerto Timur, Banyumas
              </p>
              <a
                href={VENUE_INFO.mapsQueryUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#DFB860] hover:underline"
              >
                Buka di Google Maps
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
