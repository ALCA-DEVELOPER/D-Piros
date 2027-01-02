import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Instagram, Menu, MessageCircle, RotateCcw, X } from "lucide-react";
import Magnet from "@/components/Magnet";
import { VENUE_INFO } from "@/data/dpirosData";

interface NavbarProps {
  onReplayIntro?: () => void;
}

const NAV_LINKS = [
  { label: "Beranda", href: "#beranda" },
  { label: "Tentang", href: "#tentang" },
  { label: "Daftar Menu", href: "#menu" },
  { label: "Ruang & Acara", href: "#acara" },
  { label: "Lokasi", href: "#lokasi" },
];

export default function Navbar({ onReplayIntro }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
        <div
          className={`mx-auto flex max-w-6xl items-center justify-between rounded-full border px-4 py-2 transition-all duration-500 sm:px-6 ${
            scrolled
              ? "border-[#1E1712]/12 bg-[#FAF6F0]/92 shadow-[0_14px_40px_-18px_rgba(12,11,10,0.3)] backdrop-blur-xl"
              : "border-[#D4AF37]/20 bg-[#0A0908]/70 text-[#FAF6F0] backdrop-blur-xl"
          }`}
        >
          {/* Official Instagram Logo */}
          <a
            href="#beranda"
            className="group flex items-center gap-3 focus:outline-none"
          >
            <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-[#D4AF37]/45 bg-black shadow-sm transition-transform duration-300 group-hover:scale-105">
              <img
                src={VENUE_INFO.logoCircle}
                alt="Logo resmi D'Piros Cafe & Resto"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="leading-none">
              <span
                className={`font-display text-2xl font-semibold tracking-tight transition-colors ${
                  scrolled ? "text-[#141210]" : "text-[#FAF6F0]"
                }`}
              >
                D&apos;piros
              </span>
              <span
                className={`block text-[10px] font-medium uppercase tracking-[0.22em] transition-colors ${
                  scrolled ? "text-[#265938]" : "text-[#DFB860]"
                }`}
              >
                Cafe &amp; Resto
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Navigasi utama"
            className="hidden items-center gap-1 lg:flex"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  scrolled
                    ? "text-[#2C2119]/80 hover:bg-[#265938]/10 hover:text-[#141210]"
                    : "text-[#FAF6F0]/85 hover:bg-white/10 hover:text-white"
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden items-center gap-2 lg:flex">
            {onReplayIntro && (
              <button
                type="button"
                onClick={onReplayIntro}
                title="Putar ulang animasi loading logo"
                aria-label="Putar ulang animasi loading logo"
                className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
                  scrolled
                    ? "border-[#1E1712]/12 text-[#2C2119]/75 hover:border-[#265938] hover:text-[#265938]"
                    : "border-white/20 text-[#FAF6F0]/80 hover:border-[#DFB860] hover:text-[#DFB860]"
                }`}
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            )}
            <a
              href={VENUE_INFO.instagramUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram D'Piros Cafe & Resto"
              className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
                scrolled
                  ? "border-[#1E1712]/12 text-[#2C2119] hover:border-[#265938] hover:text-[#265938]"
                  : "border-white/20 text-[#FAF6F0] hover:border-[#DFB860] hover:text-[#DFB860]"
              }`}
            >
              <Instagram className="h-4 w-4" />
            </a>
            <Magnet padding={40} magnetStrength={4} scale={1.03}>
              <a
                href={VENUE_INFO.whatsappPrimaryHref}
                target="_blank"
                rel="noreferrer"
                className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-colors ${
                  scrolled
                    ? "bg-[#141210] text-[#DFB860] hover:bg-[#265938] hover:text-[#FAF6F0]"
                    : "bg-[#DFB860] text-[#141210] hover:bg-[#ecd084]"
                }`}
              >
                <MessageCircle className="h-3.5 w-3.5" />
                Info &amp; Reservasi
              </a>
            </Magnet>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Tutup navigasi" : "Buka navigasi"}
            className={`flex h-10 w-10 items-center justify-center rounded-full border transition-colors lg:hidden ${
              scrolled
                ? "border-[#1E1712]/15 text-[#141210]"
                : "border-white/25 text-[#FAF6F0]"
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed inset-x-4 top-20 z-40 rounded-3xl border border-[#1E1712]/10 bg-[#FAF6F0]/95 p-6 shadow-2xl backdrop-blur-xl lg:hidden"
          >
            <nav className="flex flex-col gap-2">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-2xl px-4 py-3 text-base font-medium text-[#141210] transition-colors hover:bg-[#265938]/10"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="mt-5 flex flex-col gap-2.5 border-t border-[#1E1712]/10 pt-5">
              <a
                href={VENUE_INFO.whatsappPrimaryHref}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 rounded-2xl bg-[#141210] px-4 py-3 text-sm font-semibold text-[#DFB860]"
              >
                <MessageCircle className="h-4 w-4" />
                Hubungi WhatsApp ({VENUE_INFO.whatsappPrimaryShort})
              </a>
              <a
                href={VENUE_INFO.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 rounded-2xl border border-[#1E1712]/15 px-4 py-3 text-sm font-medium text-[#141210]"
              >
                <Instagram className="h-4 w-4" />
                Instagram {VENUE_INFO.instagramHandle}
              </a>
              {onReplayIntro && (
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onReplayIntro();
                  }}
                  className="flex items-center justify-center gap-2 rounded-2xl border border-[#1E1712]/12 px-4 py-2.5 text-xs font-semibold text-[#2C2119]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Putar Ulang Animasi Loading
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
