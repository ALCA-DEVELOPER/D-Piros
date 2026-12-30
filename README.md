# D'Piros Cafe & Resto — Official Landing Page & Menu Showcase

Website resmi **D'Piros Cafe & Resto Purwokerto** yang dirancang sebagai *editorial landing page* dan **katalog menu interaktif (view-only)** untuk membantu pengunjung menjelajahi suasana tempat, memilih hidangan & paket acara secara transparan, serta menghubungi restoran langsung melalui WhatsApp atau Instagram.

> **Catatan Produk (View-Only Showcase):**  
> Website ini secara khusus dibangun **tanpa keranjang belanja (cart), checkout, payment gateway, maupun fitur POS**. Seluruh alur pemesanan dan reservasi diarahkan langsung ke tim D'Piros via WhatsApp atau Instagram.

---

## ✨ Fitur Utama

- **Editorial Hero & Brand Story** — Menampilkan suasana hangat interior kayu & hijau zaitun khas D'Piros di kawasan GOR Satria Purwokerto, lengkap dengan *culinary marquee* dan animasi statistik.
- **Katalog Menu Interaktif (4 Kategori Utama):**
  1. **Food Menu Kiddos** — 8 seri menu anak (*Katsu Don, Nugget & Sosis, Sup Bola Ikan, Ayam Goreng/Bakar, Burger, Spaghetti, Ramen, hingga Pizza Medium*) lengkap dengan info *free drink* & add-on.
  2. **Share Food Menu** — 6 paket rombongan (*D'Piros 1–6*) dengan toggle harga interaktif untuk **5 Orang** & **10 Orang**.
  3. **Menu Prasmanan (Buffet)** — Perbandingan 3 tier (**Paket Hemat 90K**, **Paket Gold 125K**, **Paket Titanium 155K**) beserta info *custom menu* dan fasilitas **Free LCD** (pembelanjaan > Rp 2.000.000).
  4. **Paket Nasi Box** — 3 pilihan paket (**Hemat 40K**, **Premium 50K**, **Sultan 60K**) dengan eksplorasi interaktif 5 pilihan saus (*BBQ, Blackpaper, Asam Manis, Mentega, Bangkok*) dan kebijakan **Minimal 20 Pax Free Ruangan**.
- **Pencarian Menu Real-Time** — Filter cepat lintas item, bahan, dan variasi menu secara instan.
- **Viewer Brosur Asli** — Modal pratinjau brosur menu resmi D'Piros per kategori langsung dari katalog.
- **Inspirasi Acara (Occasions)** — Rekomendasi paket untuk *quality time* keluarga, arisan, rapat/MoU instansi, hingga konsumsi seminar yang terhubung otomatis ke tab menu terkait.
- **Lokasi, Jam Operasional & Kontak Langsung** — Integrasi Google Maps embed, tombol navigasi peta, tautan Instagram `@d.piroscaferesto`, serta tautan WhatsApp reservasi umum & acara/prasmanan.
- **Micro-Interactions & Smooth Scrolling** — Didukung animasi halus dengan Framer Motion, Lenis smooth scroll, dan komponen interaktif (*BlurText, CountUp, Magnet, SpotlightCard, TiltedCard*) yang tetap menghormati preferensi `prefers-reduced-motion`.

---

## 🛠️ Tech Stack

| Kategori | Teknologi |
| :--- | :--- |
| **Framework & Language** | React 19, TypeScript 5.8 |
| **Build Tool** | Vite 6 |
| **Styling** | Tailwind CSS v4 (`@tailwindcss/vite`), `clsx`, `tailwind-merge`, `class-variance-authority` |
| **Animasi & Scroll** | Framer Motion (`framer-motion`, `motion`), GSAP, Lenis |
| **Ikon & Tipografi** | Lucide React, Google Fonts (*Cormorant Garamond* & *Plus Jakarta Sans*) |

---

## 🎨 Identitas Visual

Palet warna yang digunakan pada `src/index.css` terinspirasi dari interior D'Piros Cafe & Resto:

| Token | Kode Hex | Penggunaan |
| :--- | :--- | :--- |
| `cream` | `#FAF6F0` | Latar belakang utama yang hangat |
| `linen` | `#F3ECE1` | Latar belakang seksi katalog & aksen permukaan |
| `espresso` | `#1E1712` | Teks utama & kartu mode gelap |
| `walnut` | `#2C2119` | Teks sekunder & aksen kayu |
| `forest` | `#2F4A36` | Warna aksen utama, tombol, & seleksi |
| `gold` | `#C89B3C` | Aksen elegan & highlight paket premium |
| `terracotta` | `#B85D3B` | Aksen hangat untuk kategori Menu Anak |

---

## 📁 Struktur Proyek

```text
.
├── docs/
│   └── menu-references/        # Referensi brosur menu asli
├── public/
│   ├── images/                 # Foto suasana & hidangan (hero, kiddos, sharefood, buffet, nasibox)
│   └── menus/                  # Aset gambar brosur menu untuk modal "Lihat Brosur Asli"
├── src/
│   ├── components/             # Komponen UI & seksi halaman
│   │   ├── Navbar.tsx
│   │   ├── HeroSection.tsx
│   │   ├── CulinaryMarquee.tsx
│   │   ├── StorySection.tsx
│   │   ├── MenuSection.tsx
│   │   ├── OccasionsSection.tsx
│   │   ├── LocationSection.tsx
│   │   ├── Footer.tsx
│   │   ├── BlurText.tsx        # Animasi teks reveal
│   │   ├── CountUp.tsx         # Animasi angka counter
│   │   ├── Magnet.tsx          # Efek magnet hover
│   │   ├── SpotlightCard.tsx   # Kartu dengan efek spotlight kursor
│   │   └── TiltedCard.tsx      # Kartu interaktif dengan efek tilt 3D
│   ├── data/
│   │   └── dpirosData.ts       # Single source of truth data venue, menu, kebijakan, & acara
│   ├── hooks/
│   │   └── useLenis.ts         # Hook inisialisasi Lenis smooth scrolling
│   ├── lib/
│   │   └── utils.ts            # Helper utility (class merging, dll.)
│   ├── App.tsx                 # Komposisi halaman utama
│   ├── index.css               # Konfigurasi Tailwind v4, theme tokens, & utilitas animasi
│   └── main.tsx                # Entry point aplikasi React
├── index.html                  # HTML utama, metadata SEO, & Google Fonts
├── package.json
├── tsconfig.json
└── vite.config.ts              # Konfigurasi Vite, path alias `@`, & manual chunks
```

---

## 🚀 Memulai Secara Lokal

### Prasyarat
- **Node.js** versi `18+` (disarankan LTS terbaru)
- **npm** (atau package manager kompatibel)

### Instalasi & Menjalankan Server Development

```bash
# 1. Clone repositori
git clone https://github.com/ALCA-DEVELOPER/D-Piros.git
cd D-Piros

# 2. Install dependencies
npm install

# 3. Jalankan development server
npm run dev
```

Aplikasi akan berjalan secara lokal (umumnya di `http://localhost:5173`).

### Script yang Tersedia

| Perintah | Deskripsi |
| :--- | :--- |
| `npm run dev` | Menjalankan server pengembangan Vite dengan Hot Module Replacement (HMR) |
| `npm run build` | Melakukan pengecekan TypeScript (`tsc -b`) dan build produksi ke folder `dist/` |
| `npm run preview` | Menjalankan pratinjau lokal dari hasil build produksi (`dist/`) |

---

## 📝 Pembaruan Data Menu & Informasi Resto

Seluruh data menu, harga, kebijakan ruangan, jam operasional, hingga tautan WhatsApp terpusat di satu file:

- **`src/data/dpirosData.ts`**

Untuk mengubah harga, menambahkan paket baru, atau memperbarui informasi kontak, cukup edit file tersebut tanpa perlu mengubah struktur komponen UI.

---

## 📍 Informasi Venue D'Piros Cafe & Resto

- **Alamat:** Jl. Gelora Indah I, Mangunjaya, Arcawinangun, Kec. Purwokerto Timur, Kabupaten Banyumas, Jawa Tengah *(Kawasan GOR Satria Purwokerto)*
- **WhatsApp Utama:** `0812-2446-6858`
- **WhatsApp Prasmanan / Acara:** `0838-3932-7045`
- **Instagram:** [@d.piroscaferesto](https://www.instagram.com/d.piroscaferesto/)

---

Dibangun dengan penuh perhatian terhadap detail untuk **D'Piros Cafe & Resto Purwokerto**.
