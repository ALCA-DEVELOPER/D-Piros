import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  ChefHat,
  Coffee,
  Eye,
  Flame,
  Info,
  Package,
  Search,
  Sparkles,
  Users,
  Utensils,
  X,
} from "lucide-react";
import BlurText from "@/components/BlurText";
import SpotlightCard from "@/components/SpotlightCard";
import {
  BUFFET_PERKS,
  BUFFET_TIERS,
  KIDDOS_MENU,
  MENU_CATEGORIES,
  NASI_BOX_SAUCES,
  NASI_BOX_TIERS,
  SHARE_FOOD_MENU,
  VENUE_POLICIES,
  type MenuCategoryId,
} from "@/data/dpirosData";

interface MenuSectionProps {
  activeTab: MenuCategoryId;
  onChangeTab: (tab: MenuCategoryId) => void;
}

const SAUCE_NOTES: Record<string, string> = {
  BBQ: "Manis gurih dengan aroma smokey yang pas untuk ayam krispi maupun goreng.",
  Blackpaper: "Hangat lada hitam aromatik, favorit untuk rapat dan makan siang kantor.",
  "Asam Manis": "Segar, manis-asam seimbang — paling cocok dipadukan dengan Ikan Dorry Krispi.",
  Mentega: "Gurih wangi saus mentega klasik yang disukai semua kalangan.",
  Bangkok: "Segar sedikit pedas-manis khas saus Bangkok yang menggugah selera.",
};

export default function MenuSection({
  activeTab,
  onChangeTab,
}: MenuSectionProps) {
  const [sharePax, setSharePax] = useState<5 | 10>(5);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSauce, setSelectedSauce] = useState<string>(NASI_BOX_SAUCES[0]);
  const [brochureOpen, setBrochureOpen] = useState<MenuCategoryId | null>(null);

  const activeCategory = useMemo(
    () =>
      MENU_CATEGORIES.find((cat) => cat.id === activeTab) ?? MENU_CATEGORIES[0],
    [activeTab]
  );

  const query = searchQuery.trim().toLowerCase();

  const filteredKiddos = useMemo(() => {
    if (!query) return KIDDOS_MENU;
    return KIDDOS_MENU.filter(
      (item) =>
        item.title.toLowerCase().includes(query) ||
        item.code.toLowerCase().includes(query) ||
        item.subtitle.toLowerCase().includes(query) ||
        item.tags.some((t) => t.toLowerCase().includes(query)) ||
        item.variants?.some((v) => v.name.toLowerCase().includes(query))
    );
  }, [query]);

  const filteredShare = useMemo(() => {
    if (!query) return SHARE_FOOD_MENU;
    return SHARE_FOOD_MENU.filter(
      (pkg) =>
        pkg.name.toLowerCase().includes(query) ||
        pkg.tagline.toLowerCase().includes(query) ||
        pkg.courses.some((c) => c.toLowerCase().includes(query)) ||
        pkg.tags.some((t) => t.toLowerCase().includes(query))
    );
  }, [query]);

  const filteredBuffet = useMemo(() => {
    if (!query) return BUFFET_TIERS;
    return BUFFET_TIERS.filter(
      (tier) =>
        tier.name.toLowerCase().includes(query) ||
        tier.summary.toLowerCase().includes(query) ||
        tier.groups.some((g) =>
          g.items.some((item) => item.toLowerCase().includes(query))
        )
    );
  }, [query]);

  const filteredBox = useMemo(() => {
    if (!query) return NASI_BOX_TIERS;
    return NASI_BOX_TIERS.filter(
      (tier) =>
        tier.name.toLowerCase().includes(query) ||
        tier.summary.toLowerCase().includes(query) ||
        tier.components.some((c) =>
          c.options.some((opt) => opt.toLowerCase().includes(query))
        ) ||
        NASI_BOX_SAUCES.some((s) => s.toLowerCase().includes(query))
    );
  }, [query]);

  const activeBrochureMeta = brochureOpen
    ? MENU_CATEGORIES.find((cat) => cat.id === brochureOpen)
    : null;

  return (
    <section
      id="menu"
      className="relative bg-[#F3ECE1] bg-editorial-grain py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#2F4A36]">
              Katalog Menu Resmi D&apos;Piros
            </p>
            <h2 className="mt-3 font-display text-4xl font-semibold leading-[1.08] text-[#1E1712] sm:text-5xl lg:text-6xl">
              <BlurText
                text="Jelajahi Sajian & Paket Kami"
                delay={65}
                animateBy="words"
                direction="bottom"
                stepDuration={0.35}
                className="font-display text-[#1E1712]"
              />
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#2C2119]/75 sm:text-base">
              Pilih kategori di bawah ini untuk melihat rincian lengkap menu anak,
              paket makan rombongan 5–10 orang, prasmanan buffet, dan paket nasi
              box. Katalog ini khusus untuk eksplorasi &amp; referensi sebelum
              berkunjung.
            </p>
          </div>

          {/* Search & Original Flyer Action */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#2C2119]/50" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari ramen, rendang, dorry..."
                aria-label="Cari menu D'Piros"
                className="w-full rounded-full border border-[#1E1712]/12 bg-[#FAF6F0] py-2.5 pl-10 pr-9 text-sm text-[#1E1712] placeholder:text-[#2C2119]/45 focus:border-[#2F4A36] focus:outline-none sm:w-64"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Hapus pencarian"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#2C2119]/50 hover:text-[#1E1712]"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => setBrochureOpen(activeTab)}
              className="inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#2F4A36]/25 bg-[#FAF6F0] px-4 py-2.5 text-xs font-semibold text-[#2F4A36] transition-colors hover:bg-[#2F4A36] hover:text-[#FAF6F0]"
            >
              <Eye className="h-3.5 w-3.5" />
              Lihat Brosur Asli
            </button>
          </div>
        </div>

        {/* Category Tabs Bar */}
        <div
          role="tablist"
          aria-label="Kategori Menu D'Piros"
          className="no-scrollbar mt-10 flex gap-2 overflow-x-auto rounded-3xl border border-[#1E1712]/10 bg-[#FAF6F0]/90 p-2 shadow-sm backdrop-blur-md"
        >
          {MENU_CATEGORIES.map((category) => {
            const isActive = category.id === activeTab;
            return (
              <button
                key={category.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => onChangeTab(category.id)}
                className={`relative flex shrink-0 flex-1 items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-sm font-semibold transition-colors ${
                  isActive
                    ? "text-[#FAF6F0]"
                    : "text-[#2C2119]/75 hover:text-[#1E1712]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeMenuTabPill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-2xl bg-[#1E1712] shadow-md"
                  />
                )}
                <span className="relative z-10 whitespace-nowrap">
                  {category.shortLabel}
                </span>
              </button>
            );
          })}
        </div>

        {/* Category Editorial Banner */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="mt-8"
          >
            <div className="grid overflow-hidden rounded-3xl border border-[#1E1712]/10 bg-[#FAF6F0] shadow-[0_18px_50px_-30px_rgba(30,23,18,0.3)] lg:grid-cols-12">
              <div className="relative h-56 overflow-hidden sm:h-64 lg:col-span-5 lg:h-auto">
                <img
                  src={activeCategory.image}
                  alt={activeCategory.label}
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1E1712]/65 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#1E1712]/15" />
                <span className="absolute bottom-4 left-4 rounded-full border border-white/25 bg-[#1E1712]/70 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#DFB860] backdrop-blur-md">
                  {activeCategory.eyebrow}
                </span>
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#2F4A36]">
                    Kategori Aktif
                  </span>
                  <h3 className="mt-1 font-display text-3xl font-semibold text-[#1E1712] sm:text-4xl">
                    {activeCategory.label}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#2C2119]/80 sm:text-base">
                    {activeCategory.description}
                  </p>
                </div>

                {/* Contextual Controls per Tab */}
                {activeTab === "share" && (
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#1E1712]/10 bg-[#F3ECE1] p-3.5">
                    <div className="flex items-center gap-2.5 text-xs font-semibold text-[#1E1712] sm:text-sm">
                      <Users className="h-4 w-4 text-[#2F4A36]" />
                      <span>Tampilkan Harga Paket Untuk:</span>
                    </div>
                    <div className="inline-flex rounded-full bg-[#1E1712]/8 p-1">
                      {([5, 10] as const).map((pax) => {
                        const selected = sharePax === pax;
                        return (
                          <button
                            key={pax}
                            type="button"
                            onClick={() => setSharePax(pax)}
                            className={`relative rounded-full px-4 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                              selected ? "text-[#FAF6F0]" : "text-[#2C2119]/75"
                            }`}
                          >
                            {selected && (
                              <motion.span
                                layoutId="sharePaxIndicator"
                                transition={{
                                  type: "spring",
                                  stiffness: 420,
                                  damping: 30,
                                }}
                                className="absolute inset-0 rounded-full bg-[#2F4A36]"
                              />
                            )}
                            <span className="relative z-10">{pax} Orang</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {activeTab === "buffet" && (
                  <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
                    {BUFFET_PERKS.map((perk) => (
                      <div
                        key={perk}
                        className="flex items-start gap-2.5 rounded-2xl border border-[#C89B3C]/30 bg-[#C89B3C]/10 p-3 text-xs leading-relaxed text-[#2C2119]"
                      >
                        <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#9c721a]" />
                        <span>{perk}</span>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === "box" && (
                  <div className="mt-6 rounded-2xl border border-[#1E1712]/10 bg-[#F3ECE1] p-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#2F4A36]">
                        <Flame className="h-3.5 w-3.5" />5 Pilihan Saus Lauk:
                      </span>
                      {NASI_BOX_SAUCES.map((sauce) => (
                        <button
                          key={sauce}
                          type="button"
                          onClick={() => setSelectedSauce(sauce)}
                          className={`rounded-full px-3 py-1 text-xs font-semibold transition-all ${
                            selectedSauce === sauce
                              ? "bg-[#1E1712] text-[#DFB860] shadow-sm"
                              : "bg-[#FAF6F0] text-[#2C2119]/75 hover:bg-[#1E1712]/10"
                          }`}
                        >
                          {sauce}
                        </button>
                      ))}
                    </div>
                    <p className="mt-2.5 text-xs text-[#2C2119]/75">
                      <strong className="text-[#1E1712]">
                        Saus {selectedSauce}:
                      </strong>{" "}
                      {SAUCE_NOTES[selectedSauce]}
                    </p>
                  </div>
                )}

                {activeTab === "kiddos" && (
                  <div className="mt-6 flex flex-wrap gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#B85D3B]/12 px-3.5 py-1.5 text-xs font-semibold text-[#9a4627]">
                      <Coffee className="h-3.5 w-3.5" />
                      Sebagian besar paket sudah Free Ice / Hot Tea
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2F4A36]/10 px-3.5 py-1.5 text-xs font-semibold text-[#2F4A36]">
                      Tersedia Add-on Ice Susu Coklat Zee &amp; Ice Cream
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* ================= TAB 1: MENU KIDDOS ================= */}
            {activeTab === "kiddos" && (
              <div className="mt-8">
                {filteredKiddos.length === 0 ? (
                  <EmptySearchState
                    query={searchQuery}
                    onClear={() => setSearchQuery("")}
                  />
                ) : (
                  <div className="grid gap-5 md:grid-cols-2">
                    {filteredKiddos.map((item, idx) => (
                      <motion.div
                        key={item.id}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.35, delay: idx * 0.04 }}
                      >
                        <SpotlightCard
                          theme="light"
                          spotlightColor="#C89B3C"
                          intensity={0.22}
                          borderGlow={0.45}
                          className="h-full !rounded-3xl !p-6"
                          style={
                            {
                              "--spotlight-card-surface": "#FAF6F0",
                              "--spotlight-card-border":
                                "rgba(30, 23, 18, 0.09)",
                            } as React.CSSProperties
                          }
                        >
                          <div className="flex h-full flex-col justify-between gap-4">
                            <div>
                              <div className="flex items-start justify-between gap-3">
                                <div>
                                  <div className="flex flex-wrap items-center gap-2">
                                    <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#B85D3B]">
                                      {item.code}
                                    </span>
                                    {item.highlight && (
                                      <span className="rounded-full bg-[#B85D3B]/15 px-2.5 py-0.5 text-[10px] font-semibold text-[#9a4627]">
                                        {item.highlight}
                                      </span>
                                    )}
                                  </div>
                                  <h4 className="mt-1 font-display text-2xl font-semibold text-[#1E1712]">
                                    {item.title}
                                  </h4>
                                </div>
                                <span className="shrink-0 rounded-2xl bg-[#1E1712] px-3.5 py-1.5 font-display text-xl font-semibold text-[#DFB860] tabular-nums">
                                  {item.price}
                                </span>
                              </div>

                              <p className="mt-2.5 text-sm leading-relaxed text-[#2C2119]/78">
                                {item.subtitle}
                              </p>

                              {/* Variants list (for Kiddos 6, 7, 8) */}
                              {item.variants && (
                                <div className="mt-4 space-y-2 rounded-2xl border border-[#1E1712]/8 bg-[#F3ECE1]/80 p-3.5">
                                  {item.variants.map((variant) => (
                                    <div
                                      key={variant.name}
                                      className="flex items-center justify-between text-sm"
                                    >
                                      <span className="font-medium text-[#1E1712]">
                                        {variant.name}
                                      </span>
                                      <span className="font-semibold text-[#2F4A36] tabular-nums">
                                        {variant.price}
                                      </span>
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>

                            {/* Free drink & add-ons */}
                            <div className="space-y-2 border-t border-[#1E1712]/8 pt-3.5">
                              {item.freeDrink && (
                                <div className="inline-flex items-center gap-1.5 rounded-full bg-[#2F4A36]/10 px-3 py-1 text-xs font-semibold text-[#2F4A36]">
                                  <Check className="h-3.5 w-3.5" />
                                  {item.freeDrink}
                                </div>
                              )}

                              {item.addons && (
                                <div className="space-y-1.5 pt-1">
                                  {item.addons.map((addon) => (
                                    <div
                                      key={addon.label}
                                      className="flex items-center justify-between text-xs text-[#2C2119]/75"
                                    >
                                      <span>+ {addon.label}</span>
                                      <span className="font-semibold text-[#1E1712] tabular-nums">
                                        {addon.price}
                                      </span>
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>
                          </div>
                        </SpotlightCard>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* ================= TAB 2: SHARE FOOD ================= */}
            {activeTab === "share" && (
              <div className="mt-8">
                {filteredShare.length === 0 ? (
                  <EmptySearchState
                    query={searchQuery}
                    onClear={() => setSearchQuery("")}
                  />
                ) : (
                  <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {filteredShare.map((pkg, idx) => {
                      const activePrice =
                        sharePax === 5 ? pkg.price5Label : pkg.price10Label;
                      const perPerson = Math.round(
                        (sharePax === 5 ? pkg.price5 : pkg.price10) /
                          sharePax /
                          1000
                      );

                      return (
                        <motion.div
                          key={pkg.id}
                          initial={{ opacity: 0, y: 18 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.35, delay: idx * 0.05 }}
                        >
                          <SpotlightCard
                            theme="light"
                            spotlightColor="#2F4A36"
                            intensity={0.22}
                            borderGlow={0.5}
                            className="h-full !rounded-3xl !p-6"
                            style={
                              {
                                "--spotlight-card-surface": "#FAF6F0",
                                "--spotlight-card-border": pkg.featured
                                  ? "rgba(200, 155, 60, 0.45)"
                                  : "rgba(30, 23, 18, 0.09)",
                              } as React.CSSProperties
                            }
                          >
                            <div className="flex h-full flex-col justify-between">
                              <div>
                                <div className="flex items-start justify-between gap-2">
                                  <div>
                                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2F4A36] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#DFB860]">
                                      {pkg.name}
                                    </span>
                                    {pkg.featured && (
                                      <span className="ml-2 text-[11px] font-semibold text-[#9c721a]">
                                        ★ Pilihan Favorit
                                      </span>
                                    )}
                                  </div>
                                  <span className="rounded-full bg-[#F3ECE1] px-2.5 py-1 text-[11px] font-semibold text-[#2C2119]/75">
                                    {sharePax} Pax
                                  </span>
                                </div>

                                <h4 className="mt-3 font-display text-2xl font-semibold leading-snug text-[#1E1712]">
                                  {pkg.tagline}
                                </h4>

                                {/* Dynamic animated price */}
                                <div className="mt-4 flex items-baseline justify-between rounded-2xl bg-[#1E1712] px-4 py-3 text-[#FAF6F0]">
                                  <div>
                                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#FAF6F0]/60">
                                      Paket {sharePax} Orang
                                    </p>
                                    <motion.p
                                      key={`${pkg.id}-${sharePax}`}
                                      initial={{ opacity: 0, y: 6 }}
                                      animate={{ opacity: 1, y: 0 }}
                                      transition={{ duration: 0.25 }}
                                      className="font-display text-3xl font-semibold text-[#DFB860] tabular-nums"
                                    >
                                      Rp {activePrice}
                                    </motion.p>
                                  </div>
                                  <span className="rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[11px] font-medium text-[#FAF6F0]/85 tabular-nums">
                                    ~{perPerson}K / org
                                  </span>
                                </div>

                                {/* Full 9-item course breakdown */}
                                <div className="mt-5">
                                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#2C2119]/55">
                                    Sudah Termasuk ({pkg.courses.length} Sajian)
                                  </p>
                                  <ul className="mt-2.5 space-y-1.5">
                                    {pkg.courses.map((course, cIdx) => (
                                      <li
                                        key={course}
                                        className="flex items-start gap-2 text-sm text-[#2C2119]/85"
                                      >
                                        <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#2F4A36]/12 text-[10px] font-bold text-[#2F4A36]">
                                          {cIdx + 1}
                                        </span>
                                        <span
                                          className={
                                            cIdx < 2
                                              ? "font-semibold text-[#1E1712]"
                                              : ""
                                          }
                                        >
                                          {course}
                                        </span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              </div>

                              <div className="mt-5 flex items-center justify-between border-t border-[#1E1712]/8 pt-3 text-xs text-[#2C2119]/65 tabular-nums">
                                <span>5 Pax: {pkg.price5Label}</span>
                                <span>10 Pax: {pkg.price10Label}</span>
                              </div>
                            </div>
                          </SpotlightCard>
                        </motion.div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* ================= TAB 3: PRASMANAN BUFFET ================= */}
            {activeTab === "buffet" && (
              <div className="mt-8">
                {filteredBuffet.length === 0 ? (
                  <EmptySearchState
                    query={searchQuery}
                    onClear={() => setSearchQuery("")}
                  />
                ) : (
                  <div className="grid gap-6 lg:grid-cols-3">
                    {filteredBuffet.map((tier, idx) => (
                      <motion.div
                        key={tier.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: idx * 0.08 }}
                      >
                        <SpotlightCard
                          theme={tier.dark ? "dark" : "light"}
                          spotlightColor={tier.dark ? "#DFB860" : "#C89B3C"}
                          intensity={tier.dark ? 0.18 : 0.22}
                          borderGlow={0.55}
                          className="h-full !rounded-3xl !p-7"
                          style={
                            {
                              "--spotlight-card-surface": tier.dark
                                ? "#1E1712"
                                : "#FAF6F0",
                              "--spotlight-card-border": tier.featured
                                ? "rgba(200, 155, 60, 0.7)"
                                : tier.dark
                                  ? "rgba(223, 184, 96, 0.25)"
                                  : "rgba(30, 23, 18, 0.1)",
                            } as React.CSSProperties
                          }
                        >
                          <div className="flex h-full flex-col justify-between">
                            <div>
                              <div className="flex items-center justify-between gap-2">
                                <span
                                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] ${
                                    tier.dark
                                      ? "bg-[#DFB860] text-[#1E1712]"
                                      : tier.featured
                                        ? "bg-[#2F4A36] text-[#DFB860]"
                                        : "bg-[#1E1712]/8 text-[#2C2119]"
                                  }`}
                                >
                                  <ChefHat className="h-3.5 w-3.5" />
                                  {tier.tierBadge}
                                </span>
                              </div>

                              <h4
                                className={`mt-4 font-display text-3xl font-semibold ${
                                  tier.dark ? "text-[#FAF6F0]" : "text-[#1E1712]"
                                }`}
                              >
                                {tier.name}
                              </h4>

                              <div className="mt-2 flex items-baseline gap-1.5">
                                <span
                                  className={`font-display text-4xl font-bold tabular-nums ${
                                    tier.dark
                                      ? "text-[#DFB860]"
                                      : "text-[#2F4A36]"
                                  }`}
                                >
                                  Rp {tier.priceLabel}
                                </span>
                                <span
                                  className={`text-xs font-medium ${
                                    tier.dark
                                      ? "text-[#FAF6F0]/65"
                                      : "text-[#2C2119]/60"
                                  }`}
                                >
                                  {tier.unit}
                                </span>
                              </div>

                              <p
                                className={`mt-3 text-xs leading-relaxed sm:text-sm ${
                                  tier.dark
                                    ? "text-[#FAF6F0]/75"
                                    : "text-[#2C2119]/75"
                                }`}
                              >
                                {tier.summary}
                              </p>

                              {/* Groups breakdown */}
                              <div className="mt-6 space-y-4">
                                {tier.groups.map((group) => (
                                  <div
                                    key={group.label}
                                    className={`rounded-2xl border p-3.5 ${
                                      tier.dark
                                        ? "border-white/10 bg-white/5"
                                        : "border-[#1E1712]/8 bg-[#F3ECE1]/70"
                                    }`}
                                  >
                                    <div className="flex flex-wrap items-center justify-between gap-1">
                                      <span
                                        className={`text-xs font-bold uppercase tracking-[0.14em] ${
                                          tier.dark
                                            ? "text-[#DFB860]"
                                            : "text-[#2F4A36]"
                                        }`}
                                      >
                                        {group.label}
                                      </span>
                                      {group.note && (
                                        <span
                                          className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                                            tier.dark
                                              ? "bg-[#DFB860]/15 text-[#DFB860]"
                                              : "bg-[#2F4A36]/10 text-[#2F4A36]"
                                          }`}
                                        >
                                          {group.note}
                                        </span>
                                      )}
                                    </div>
                                    <ul className="mt-2 space-y-1">
                                      {group.items.map((entry) => (
                                        <li
                                          key={entry}
                                          className={`flex items-start gap-2 text-xs leading-relaxed ${
                                            tier.dark
                                              ? "text-[#FAF6F0]/85"
                                              : "text-[#2C2119]/85"
                                          }`}
                                        >
                                          <Utensils className="mt-1 h-3 w-3 shrink-0 opacity-60" />
                                          <span>{entry}</span>
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        </SpotlightCard>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* ================= TAB 4: PAKET NASI BOX ================= */}
            {activeTab === "box" && (
              <div className="mt-8 space-y-6">
                {filteredBox.length === 0 ? (
                  <EmptySearchState
                    query={searchQuery}
                    onClear={() => setSearchQuery("")}
                  />
                ) : (
                  <div className="grid gap-6 lg:grid-cols-3">
                    {filteredBox.map((tier, idx) => (
                      <motion.div
                        key={tier.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: idx * 0.08 }}
                      >
                        <SpotlightCard
                          theme={tier.dark ? "dark" : "light"}
                          spotlightColor={tier.dark ? "#DFB860" : "#2F4A36"}
                          intensity={tier.dark ? 0.18 : 0.2}
                          borderGlow={0.5}
                          className="h-full !rounded-3xl !p-7"
                          style={
                            {
                              "--spotlight-card-surface": tier.dark
                                ? "#1E1712"
                                : "#FAF6F0",
                              "--spotlight-card-border": tier.featured
                                ? "rgba(47, 74, 54, 0.45)"
                                : tier.dark
                                  ? "rgba(223, 184, 96, 0.3)"
                                  : "rgba(30, 23, 18, 0.1)",
                            } as React.CSSProperties
                          }
                        >
                          <div className="flex h-full flex-col justify-between">
                            <div>
                              <span
                                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] ${
                                  tier.dark
                                    ? "bg-[#DFB860] text-[#1E1712]"
                                    : tier.featured
                                      ? "bg-[#2F4A36] text-[#FAF6F0]"
                                      : "bg-[#1E1712]/8 text-[#2C2119]"
                                }`}
                              >
                                <Package className="h-3.5 w-3.5" />
                                {tier.tierBadge}
                              </span>

                              <h4
                                className={`mt-4 font-display text-3xl font-semibold ${
                                  tier.dark ? "text-[#FAF6F0]" : "text-[#1E1712]"
                                }`}
                              >
                                {tier.name}
                              </h4>

                              <div className="mt-2 flex items-baseline gap-1.5">
                                <span
                                  className={`font-display text-4xl font-bold tabular-nums ${
                                    tier.dark
                                      ? "text-[#DFB860]"
                                      : "text-[#2F4A36]"
                                  }`}
                                >
                                  Rp {tier.priceLabel}
                                </span>
                                <span
                                  className={`text-xs font-medium ${
                                    tier.dark
                                      ? "text-[#FAF6F0]/65"
                                      : "text-[#2C2119]/60"
                                  }`}
                                >
                                  / box
                                </span>
                              </div>

                              <p
                                className={`mt-3 text-xs leading-relaxed sm:text-sm ${
                                  tier.dark
                                    ? "text-[#FAF6F0]/75"
                                    : "text-[#2C2119]/75"
                                }`}
                              >
                                {tier.summary}
                              </p>

                              <div className="mt-6 space-y-3.5">
                                {tier.components.map((comp) => (
                                  <div
                                    key={comp.category}
                                    className={`rounded-2xl border p-3.5 ${
                                      tier.dark
                                        ? "border-white/10 bg-white/5"
                                        : "border-[#1E1712]/8 bg-[#F3ECE1]/70"
                                    }`}
                                  >
                                    <div className="flex items-center justify-between gap-2">
                                      <span
                                        className={`text-xs font-bold uppercase tracking-[0.14em] ${
                                          tier.dark
                                            ? "text-[#DFB860]"
                                            : "text-[#2F4A36]"
                                        }`}
                                      >
                                        {comp.category}
                                      </span>
                                      {comp.note && (
                                        <span
                                          className={`text-[10px] font-semibold ${
                                            tier.dark
                                              ? "text-[#FAF6F0]/65"
                                              : "text-[#2C2119]/60"
                                          }`}
                                        >
                                          {comp.note}
                                        </span>
                                      )}
                                    </div>
                                    <div className="mt-2 flex flex-wrap gap-1.5">
                                      {comp.options.map((opt) => (
                                        <span
                                          key={opt}
                                          className={`rounded-full px-2.5 py-1 text-xs ${
                                            tier.dark
                                              ? "bg-white/10 text-[#FAF6F0]/90"
                                              : "bg-[#FAF6F0] text-[#1E1712] ring-1 ring-[#1E1712]/8"
                                          }`}
                                        >
                                          {opt}
                                        </span>
                                      ))}
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        </SpotlightCard>
                      </motion.div>
                    ))}
                  </div>
                )}

                {/* Venue Room & Tax Policy Callout */}
                <div className="rounded-3xl border border-[#2F4A36]/20 bg-[#2F4A36] p-6 text-[#FAF6F0] sm:p-8">
                  <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#DFB860]">
                    <Info className="h-4 w-4" />
                    Ketentuan Fasilitas Ruangan &amp; Pajak Resto
                  </div>
                  <div className="mt-5 grid gap-4 md:grid-cols-3">
                    {VENUE_POLICIES.map((policy) => (
                      <div
                        key={policy.title}
                        className="rounded-2xl border border-white/12 bg-white/6 p-4"
                      >
                        <h5 className="font-sans text-sm font-semibold text-[#DFB860]">
                          {policy.title}
                        </h5>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#FAF6F0]/80">
                          {policy.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Original Brochure Preview Modal */}
      <AnimatePresence>
        {activeBrochureMeta && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setBrochureOpen(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#1E1712]/85 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#1E1712] text-[#FAF6F0] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#DFB860]">
                    Brosur Resmi D&apos;Piros
                  </p>
                  <h4 className="font-display text-2xl font-semibold">
                    {activeBrochureMeta.label}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setBrochureOpen(null)}
                  aria-label="Tutup preview brosur"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-[#FAF6F0] transition-colors hover:bg-white/10"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Switcher inside modal */}
              <div className="flex gap-2 overflow-x-auto border-b border-white/10 px-5 py-2.5">
                {MENU_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setBrochureOpen(cat.id)}
                    className={`shrink-0 rounded-full px-3.5 py-1 text-xs font-semibold transition-colors ${
                      cat.id === activeBrochureMeta.id
                        ? "bg-[#DFB860] text-[#1E1712]"
                        : "bg-white/8 text-[#FAF6F0]/75 hover:bg-white/15"
                    }`}
                  >
                    {cat.shortLabel}
                  </button>
                ))}
              </div>

              <div className="overflow-y-auto p-4 sm:p-6">
                <img
                  src={activeBrochureMeta.brochure}
                  alt={`Brosur asli ${activeBrochureMeta.label} D'Piros`}
                  className="mx-auto max-h-[65vh] w-auto rounded-2xl object-contain shadow-lg"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function EmptySearchState({
  query,
  onClear,
}: {
  query: string;
  onClear: () => void;
}) {
  return (
    <div className="rounded-3xl border border-[#1E1712]/10 bg-[#FAF6F0] p-10 text-center">
      <p className="font-display text-2xl font-semibold text-[#1E1712]">
        Tidak ada item untuk &ldquo;{query}&rdquo; di kategori ini
      </p>
      <p className="mt-2 text-sm text-[#2C2119]/70">
        Coba ganti kategori tab lain atau hapus kata kunci pencarian.
      </p>
      <button
        type="button"
        onClick={onClear}
        className="mt-5 rounded-full bg-[#1E1712] px-5 py-2.5 text-xs font-semibold text-[#FAF6F0] hover:bg-[#2F4A36]"
      >
        Reset Pencarian
      </button>
    </div>
  );
}
