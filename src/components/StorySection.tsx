import { motion } from "framer-motion";
import { Baby, Building2, CheckCircle2, HeartHandshake } from "lucide-react";
import CountUp from "@/components/CountUp";
import TiltedCard from "@/components/TiltedCard";

const HIGHLIGHTS = [
  {
    icon: Baby,
    title: "Kids-Friendly & Nyaman",
    text: "8 seri Food Menu Kiddos lengkap dengan es teh gratis dan pilihan es susu coklat yang ramah di lidah anak — plus kolam koi yang bikin si kecil betah.",
  },
  {
    icon: HeartHandshake,
    title: "Satu Meja Untuk Rombongan",
    text: "Paket Share Food 5 & 10 orang memudahkan arisan, reuni, dan makan keluarga tanpa repot memilih satu per satu.",
  },
  {
    icon: Building2,
    title: "Siap Meeting & Acara Instansi",
    text: "Ruang luas bernuansa kayu & marmer hitam yang telah dipercaya kampus & instansi Purwokerto untuk MoU, seminar, hingga jamuan buffet.",
  },
];

const STATS = [
  { value: 4, suffix: "", label: "Kategori Katalog Menu" },
  { value: 20, suffix: "+", label: "Paket & Pilihan Sajian" },
  { value: 20, suffix: " Pax", label: "Minimal Free Ruangan" },
  { value: 100, suffix: "%", label: "Buffet Bisa Request" },
];

export default function StorySection() {
  return (
    <section
      id="tentang"
      className="relative overflow-hidden bg-[#FAF6F0] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Interactive Organic IG Visual */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-sm lg:max-w-none">
              <TiltedCard
                imageSrc="/images/ig/slat-signage.jpg"
                altText="Signage 3D D'piros di dinding kayu tropis Purwokerto"
                captionText="Asli dari @d.piroscaferesto"
                containerHeight="460px"
                containerWidth="100%"
                imageHeight="460px"
                imageWidth="100%"
                rotateAmplitude={9}
                scaleOnHover={1.03}
                radius={28}
                glare={0.32}
                glareColor="#DFB860"
                shadow={0.45}
                showTooltip={true}
                displayOverlayContent={true}
                overlayContent={
                  <div className="flex h-full flex-col justify-between p-6">
                    <span className="w-fit rounded-full border border-[#DFB860]/35 bg-[#0A0908]/75 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#DFB860] backdrop-blur-md">
                      GOR Satria • Purwokerto
                    </span>
                    <div className="rounded-2xl border border-white/15 bg-[#0A0908]/80 p-4 text-[#FAF6F0] backdrop-blur-md">
                      <p className="font-display text-xl font-semibold text-[#DFB860]">
                        Makan Murah di Tempat Mewah
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#FAF6F0]/80">
                        Dinding kisi kayu hangat, kolom marmer hitam, kolam koi
                        berair terjun, dan taman tropis asli di jantung Purwokerto.
                      </p>
                    </div>
                  </div>
                }
              />
            </div>
          </motion.div>

          {/* Right Narrative Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="lg:col-span-7"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#265938]">
              Tentang D&apos;Piros Cafe &amp; Resto
            </p>
            <h2 className="mt-3 font-display text-4xl font-semibold leading-[1.1] text-[#141210] sm:text-5xl">
              Satu Tempat Hangat untuk{" "}
              <span className="italic text-[#265938]">Setiap Momen</span> di
              Purwokerto.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#2C2119]/80">
              Terletak strategis di{" "}
              <strong className="font-semibold text-[#141210]">
                Jl. Gelora Indah I (kawasan GOR Satria)
              </strong>
              , D&apos;Piros menghadirkan suasana paviliun kayu semi-outdoor
              dengan kolam ikan koi, pencahayaan hangat, serta ruang pertemuan
              yang rapi. Baik untuk makan siang bersama keluarga, arisan 5–10
              orang, maupun acara instansi — semua terasa lebih akrab.
            </p>

            <div className="mt-8 space-y-4">
              {HIGHLIGHTS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.45, delay: idx * 0.1 }}
                    className="flex items-start gap-4 rounded-2xl border border-[#1E1712]/8 bg-[#F3ECE1]/65 p-4 transition-colors hover:border-[#265938]/30"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0A0908] text-[#DFB860]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-sans text-base font-semibold text-[#141210]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#2C2119]/75">
                        {item.text}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <div className="mt-6 flex items-center gap-2 text-xs font-medium text-[#265938]">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>
                Website ini khusus sebagai panduan menu &amp; informasi tempat —
                tanpa sistem POS atau transaksi online.
              </span>
            </div>
          </motion.div>
        </div>

        {/* Animated Venue Metrics Bar (Obsidian & Gold matching IG Logo) */}
        <div className="mt-16 grid grid-cols-2 gap-4 rounded-3xl border border-[#D4AF37]/20 bg-[#0A0908] p-6 text-[#FAF6F0] shadow-xl sm:p-8 lg:grid-cols-4">
          {STATS.map((stat, idx) => (
            <div
              key={stat.label}
              className={`flex flex-col justify-between p-2 ${
                idx !== STATS.length - 1
                  ? "lg:border-r lg:border-[#FAF6F0]/10 lg:pr-6"
                  : ""
              }`}
            >
              <div className="font-display text-4xl font-semibold text-[#DFB860] sm:text-5xl">
                <CountUp
                  to={stat.value}
                  duration={1.6}
                  delay={idx * 0.12}
                  suffix={stat.suffix}
                  mode="count"
                  easing="expo"
                />
              </div>
              <p className="mt-2 text-xs font-medium uppercase tracking-[0.16em] text-[#FAF6F0]/75">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
