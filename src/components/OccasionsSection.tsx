import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import TiltedCard from "@/components/TiltedCard";
import { OCCASIONS, type MenuCategoryId } from "@/data/dpirosData";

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
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#2F4A36]">
            Ruang &amp; Suasana Acara
          </p>
          <h2 className="mt-3 font-display text-4xl font-semibold leading-[1.1] text-[#1E1712] sm:text-5xl">
            Dirancang Hangat untuk{" "}
            <span className="italic text-[#2F4A36]">Beragam Agenda</span>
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
              className="group flex flex-col overflow-hidden rounded-3xl border border-[#1E1712]/10 bg-[#F3ECE1]/60 p-4 transition-colors hover:border-[#2F4A36]/30 sm:p-5"
            >
              <TiltedCard
                imageSrc={item.image}
                altText={item.title}
                captionText={`Lihat ${item.eyebrow}`}
                containerHeight="260px"
                containerWidth="100%"
                imageHeight="260px"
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
                    <span className="rounded-full border border-white/20 bg-[#1E1712]/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#DFB860] backdrop-blur-md">
                      {item.eyebrow}
                    </span>
                  </div>
                }
              />

              <div className="mt-5 flex flex-1 flex-col justify-between px-1 pb-1">
                <div>
                  <h3 className="font-display text-2xl font-semibold text-[#1E1712] sm:text-3xl">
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
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#2F4A36] transition-colors hover:text-[#1E1712]"
                  >
                    Buka Katalog Terkait
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
