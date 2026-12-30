import { Instagram, MapPin, MessageCircle } from "lucide-react";
import { VENUE_INFO } from "@/data/dpirosData";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#15100C] py-12 text-[#FAF6F0]/80">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#DFB860]/40 bg-[#2F4A36] font-display text-2xl font-bold text-[#DFB860]">
                D
              </span>
              <div>
                <p className="font-display text-2xl font-semibold text-[#FAF6F0]">
                  D&apos;Piros Cafe &amp; Resto
                </p>
                <p className="text-xs tracking-[0.18em] uppercase text-[#DFB860]">
                  Purwokerto • Jawa Tengah
                </p>
              </div>
            </div>
            <p className="mt-3 max-w-md text-xs leading-relaxed text-[#FAF6F0]/60">
              Website ini adalah etalase informasi dan katalog menu resmi (view-only)
              untuk membantu tamu melihat pilihan menu &amp; paket acara sebelum
              berkunjung ke D&apos;Piros Cafe &amp; Resto.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={VENUE_INFO.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/12 px-4 py-2 text-xs font-medium text-[#FAF6F0]/85 transition-colors hover:border-[#DFB860]/50 hover:text-[#DFB860]"
            >
              <Instagram className="h-3.5 w-3.5" />
              {VENUE_INFO.instagramHandle}
            </a>
            <a
              href={VENUE_INFO.whatsappPrimaryHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/12 px-4 py-2 text-xs font-medium text-[#FAF6F0]/85 transition-colors hover:border-[#DFB860]/50 hover:text-[#DFB860]"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              {VENUE_INFO.whatsappPrimary}
            </a>
            <a
              href={VENUE_INFO.mapsQueryUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/12 px-4 py-2 text-xs font-medium text-[#FAF6F0]/85 transition-colors hover:border-[#DFB860]/50 hover:text-[#DFB860]"
            >
              <MapPin className="h-3.5 w-3.5" />
              GOR Satria
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-2 border-t border-white/10 pt-6 text-xs text-[#FAF6F0]/45 sm:flex-row">
          <p>© {year} D&apos;Piros Cafe &amp; Resto Purwokerto. All rights reserved.</p>
          <p>Harga belum termasuk pajak resto 10% sesuai ketentuan yang berlaku.</p>
        </div>
      </div>
    </footer>
  );
}
