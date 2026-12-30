import { motion } from "framer-motion";
import { Baby, Building2, CheckCircle2, HeartHandshake } from "lucide-react";
import CountUp from "@/components/CountUp";
import TiltedCard from "@/components/TiltedCard";

const HIGHLIGHTS = [
  {
    icon: Baby,
    title: "Kids-Friendly & Nyaman",
    text: "8 seri Food Menu Kiddos lengkap dengan es teh gratis dan pilihan es susu coklat yang ramah di lidah anak.",
  },
  {
    icon: HeartHandshake,
    title: "Satu Meja Untuk Rombongan",
    text: "Paket Share Food 5 & 10 orang memudahkan arisan, reuni, dan makan keluarga tanpa repot memilih satu per satu.",
  },
  {
    icon: Building2,
    title: "Siap Meeting & Acara Instansi",
    text: "Ruang luas bernuansa hangat yang telah dipercaya kampus & perusahaan untuk MoU, seminar, dan jamuan buffet.",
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
          {/* Left Interactive Visual */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <TiltedCard
                imageSrc="/images/dish-sharefood.jpg"
                altText="Hidangan kebersamaan D'Piros Cafe & Resto Purwokerto"
                captionText="Sajian Hangat D'Piros Purwokerto"
                containerHeight="430px"
                containerWidth="100%"
                imageHeight="430px"
                imageWidth="100%"
                rotateAmplitude={9}
                scaleOnHover={1.03}
                radius={28}
                glare={0.35}
                glareColor="#DFB860"
                shadow={0.45}
                showTooltip={true}
                displayOverlayContent={true}
                overlayContent={
                  <div className="flex h-full flex-col justify-between p-6">
                    <span className="w-fit rounded-full border border-[#FAF6F0]/25 bg-[#1E1712]/70 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#DFB860] backdrop-blur-md">
                      GOR Satria • Purwokerto
                    </span>
                    <div className="rounded-2xl border border-white/15 bg-[#1E1712]/75 p-4 text-[#FAF6F0] backdrop-blur-md">
                      <p className="font-display text-xl font-semibold text-[#DFB860]">
                        Nusantara, Asian &amp; Western Fusion
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#FAF6F0]/80">
                        Diracik hangat untuk dinikmati bersama keluarga, sahabat, maupun rekan kerja.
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
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#2F4A36]">
              Tentang D&apos;Piros Cafe &amp; Resto
            </p>
            <h2 className="mt-3 font-display text-4xl font-semibold leading-[1.1] text-[#1E1712] sm:text-5xl">
              Satu Tempat Hangat untuk{" "}
              <span className="italic text-[#2F4A36]">Setiap Momen</span> di
              Purwokerto.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#2C2119]/80">
              Terletak strategis di{" "}
              <strong className="font-semibold text-[#1E1712]">
                Jl. Gelora Indah I (kawasan GOR Satria)
              </strong>
              , D&apos;Piros memadukan interior kayu yang hangat, aksen hijau
              menenangkan, dan tata ruang fleksibel. Baik untuk makan siang
              bersama anak, merayakan kebersamaan 5–10 orang, maupun menyelenggarakan
              pertemuan instansi — semua terasa lebih akrab.
            </p>

            <div className="mt-8 space-y-5">
              {HIGHLIGHTS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.45, delay: idx * 0.1 }}
                    className="flex items-start gap-4 rounded-2xl border border-[#1E1712]/8 bg-[#F3ECE1]/65 p-4 transition-colors hover:border-[#2F4A36]/25"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#2F4A36] text-[#DFB860]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-sans text-base font-semibold text-[#1E1712]">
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

            <div className="mt-6 flex items-center gap-2 text-xs font-medium text-[#2F4A36]">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>
                Website ini khusus sebagai panduan menu &amp; informasi tempat —
                tanpa transaksi online.
              </span>
            </div>
          </motion.div>
        </div>

        {/* Animated Venue Metrics Bar */}
        <div className="mt-16 grid grid-cols-2 gap-4 rounded-3xl border border-[#1E1712]/10 bg-[#1E1712] p-6 text-[#FAF6F0] shadow-xl sm:p-8 lg:grid-cols-4">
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
