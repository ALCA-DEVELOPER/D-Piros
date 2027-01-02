import { motion } from "framer-motion";
import { ArrowUpRight, Instagram } from "lucide-react";
import TiltedCard from "@/components/TiltedCard";
import {
  INSTAGRAM_GALLERY,
  OCCASIONS,
  VENUE_INFO,
  type MenuCategoryId,
} from "@/data/dpirosData";

interface OccasionsSectionProps {
  onSelectMenuTab: (tab: MenuCategoryId) => void;
}

export default function OccasionsSection({
  onSelectMenuTab,
}: OccasionsSectionProps) {
  const handleJumpToMenu = (tab: MenuCategoryId) => {
    onSelectMenuTab(tab);
    const menuEl = document.getElementById("menu");
    if (menuEl) {
      menuEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="acara"
      className="relative overflow-hidden bg-[#FAF6F0] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#265938]">
            Ruang &amp; Suasana Acara
          </p>
          <h2 className="mt-3 font-display text-4xl font-semibold leading-[1.1] text-[#141210] sm:text-5xl">
            Dirancang Hangat untuk{" "}
            <span className="italic text-[#265938]">Beragam Agenda</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#2C2119]/75 sm:text-base">
            Dari makan santai bersama si kecil hingga penandatanganan MoU dan
            jamuan prasmanan instansi — klik momen di bawah ini untuk langsung
            melihat katalog paket yang paling pas.
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {OCCASIONS.map((item, idx) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="group flex flex-col overflow-hidden rounded-3xl border border-[#1E1712]/10 bg-[#F3ECE1]/60 p-4 transition-colors hover:border-[#265938]/30 sm:p-5"
            >
              <TiltedCard
                imageSrc={item.image}
                altText={item.title}
                captionText={`Lihat ${item.eyebrow}`}
                containerHeight="280px"
                containerWidth="100%"
                imageHeight="280px"
                imageWidth="100%"
                rotateAmplitude={8}
                scaleOnHover={1.03}
                radius={20}
                glare={0.28}
                glareColor="#DFB860"
                shadow={0.35}
                showTooltip={true}
                onClick={() => handleJumpToMenu(item.menuTab)}
                displayOverlayContent={true}
                overlayContent={
                  <div className="flex h-full items-start justify-between p-4">
                    <span className="rounded-full border border-[#D4AF37]/30 bg-[#0A0908]/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#DFB860] backdrop-blur-md">
                      {item.eyebrow}
                    </span>
                  </div>
                }
              />

              <div className="mt-5 flex flex-1 flex-col justify-between px-1 pb-1">
                <div>
                  <h3 className="font-display text-2xl font-semibold text-[#141210] sm:text-3xl">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#2C2119]/78">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5">
                  <button
                    type="button"
                    onClick={() => handleJumpToMenu(item.menuTab)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#265938] transition-colors hover:text-[#141210]"
                  >
                    Buka Katalog Terkait
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Organic Real Instagram Moments Strip */}
        <div className="mt-20">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#265938]">
                Momen Asli di Lokasi
              </p>
              <h3 className="mt-1.5 font-display text-3xl font-semibold text-[#141210] sm:text-4xl">
                Langsung dari{" "}
                <span className="italic text-[#265938]">
                  {VENUE_INFO.instagramHandle}
                </span>
              </h3>
            </div>
            <a
              href={VENUE_INFO.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-fit items-center gap-2 rounded-full border border-[#141210]/15 bg-[#0A0908] px-5 py-2.5 text-xs font-semibold text-[#DFB860] transition-colors hover:bg-[#265938] hover:text-[#FAF6F0]"
            >
              <Instagram className="h-3.5 w-3.5" />
              Ikuti Instagram Kami
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="mt-7 grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-6">
            {INSTAGRAM_GALLERY.map((photo, idx) => (
              <motion.a
                key={photo.src}
                href={photo.href}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="group relative aspect-[3/4] overflow-hidden rounded-2xl border border-[#1E1712]/10 bg-[#0A0908]"
              >
                <img
                  src={photo.src}
                  alt={photo.caption}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-108"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0908]/85 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-100" />
                <div className="absolute bottom-2.5 left-2.5 right-2.5">
                  <p className="text-[11px] font-medium leading-snug text-[#FAF6F0]">
                    {photo.caption}
                  </p>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
