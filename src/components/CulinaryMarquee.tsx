import { Sparkles } from "lucide-react";

const ITEMS = [
  "Food Menu Kiddos (25K – 65K)",
  "Share Food Paket 5 & 10 Orang",
  "Menu Prasmanan Hemat • Gold • Titanium",
  "Paket Nasi Box 40K • 50K • 60K",
  "Free Ruangan Minimal 20 Pax",
  "Free LCD Pembelanjaan > Rp 2 Juta",
  "Jl. Gelora Indah I • Kawasan GOR Satria Purwokerto",
];

export default function CulinaryMarquee() {
  return (
    <div
      aria-label="Highlight D'Piros"
      className="relative overflow-hidden border-y border-[#DFB860]/20 bg-[#2F4A36] py-3.5 text-[#FAF6F0]"
    >
      <div className="animate-marquee items-center gap-8">
        {[...ITEMS, ...ITEMS].map((item, idx) => (
          <div
            key={`${item}-${idx}`}
            className="flex shrink-0 items-center gap-8 text-xs font-medium uppercase tracking-[0.2em] text-[#FAF6F0]/90 sm:text-sm"
          >
            <span>{item}</span>
            <Sparkles className="h-3.5 w-3.5 text-[#DFB860]" />
          </div>
        ))}
      </div>
    </div>
  );
}
