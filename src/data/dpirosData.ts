export type MenuCategoryId = "kiddos" | "share" | "buffet" | "box";

export interface KiddosItem {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  price: string;
  freeDrink?: string;
  addons?: { label: string; price: string }[];
  variants?: { name: string; price: string }[];
  highlight?: string;
  tags: string[];
}

export interface ShareFoodPackage {
  id: string;
  name: string;
  tagline: string;
  price5: number;
  price10: number;
  price5Label: string;
  price10Label: string;
  courses: string[];
  featured?: boolean;
  tags: string[];
}

export interface BuffetGroup {
  label: string;
  note?: string;
  items: string[];
}

export interface BuffetTier {
  id: string;
  name: string;
  tierBadge: string;
  priceLabel: string;
  priceNumeric: number;
  unit: string;
  summary: string;
  featured?: boolean;
  dark?: boolean;
  groups: BuffetGroup[];
}

export interface NasiBoxTier {
  id: string;
  name: string;
  tierBadge: string;
  priceLabel: string;
  priceNumeric: number;
  summary: string;
  featured?: boolean;
  dark?: boolean;
  includesBeefOption?: boolean;
  includesFruit?: boolean;
  components: {
    category: string;
    note?: string;
    options: string[];
  }[];
}

export const VENUE_INFO = {
  name: "D'Piros Cafe & Resto",
  shortName: "D'piros",
  motto: "Makan Murah di Tempat Mewah",
  tagline: "Hangatnya Rasa, Indahnya Kebersamaan di Purwokerto",
  address:
    "Jl. Gelora Indah I, Mangunjaya, Arcawinangun, Kec. Purwokerto Timur, Kabupaten Banyumas, Jawa Tengah",
  shortAddress: "Jl. Gelora Indah I • Kawasan GOR Satria, Purwokerto",
  instagramHandle: "@d.piroscaferesto",
  instagramUrl: "https://www.instagram.com/d.piroscaferesto/",
  logoCircle: "/images/ig/logo-dpiros.jpg",
  logoWordmark: "/images/ig/logo-wordmark.png",
  whatsappPrimary: "0812-2446-6858 (Fiqi)",
  whatsappPrimaryShort: "0812-2446-6858",
  whatsappPrimaryHref:
    "https://wa.me/6281224466858?text=Halo%20D'Piros%20Cafe%20%26%20Resto%2C%20saya%20ingin%20bertanya%20mengenai%20menu%20dan%20ketersediaan%20tempat.",
  whatsappSecondary: "0822-2023-2663 (Cempaka)",
  whatsappSecondaryHref:
    "https://wa.me/6282220232663?text=Halo%20D'Piros%20Cafe%20%26%20Resto%2C%20saya%20ingin%20bertanya%20mengenai%20menu%20dan%20reservasi.",
  whatsappEvent: "0838-3932-7045 (Prasmanan)",
  whatsappEventHref:
    "https://wa.me/6283839327045?text=Halo%20D'Piros%20Cafe%20%26%20Resto%2C%20saya%20ingin%20bertanya%20mengenai%20paket%20Prasmanan%20atau%20Nasi%20Box.",
  mapsQueryUrl:
    "https://www.google.com/maps/search/?api=1&query=D'Piros+Cafe+Resto+Jl.+Gelora+Indah+I+Purwokerto",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=Jl.%20Gelora%20Indah%20I%20Arcawinangun%20Purwokerto&t=&z=16&ie=UTF8&iwloc=&output=embed",
  hours: [
    { days: "Buka Setiap Hari (Bio IG)", time: "08.00 – 18.00 WIB" },
    { days: "Jam Operasional Reguler / Acara", time: "11.00 – 21.00 WIB" },
  ],
  hoursNote:
    "Jam buka dapat menyesuaikan acara privat, bukber, atau reservasi rombongan — silakan konfirmasi via admin.",
};

export const MENU_CATEGORIES: {
  id: MenuCategoryId;
  label: string;
  shortLabel: string;
  eyebrow: string;
  description: string;
  image: string;
  brochure: string;
  accent: string;
}[] = [
  {
    id: "kiddos",
    label: "Food Menu Kiddos",
    shortLabel: "Menu Anak",
    eyebrow: "Ramah Anak & Keluarga",
    description:
      "Pilihan porsi hangat dan favorit si kecil — mulai dari katsu don, nugget & sosis, sup bola ikan, burger, pasta, ramen, hingga pizza medium.",
    image: "/images/ig/organic-dish-plate.png",
    brochure: "/menus/menu-kiddos.jpg",
    accent: "#B85D3B",
  },
  {
    id: "share",
    label: "Share Food Menu",
    shortLabel: "Paket 5 & 10 Orang",
    eyebrow: "Makan Rombongan & Arisan",
    description:
      "Sajian lengkap di tengah meja untuk 5 atau 10 orang — lengkap dengan lauk utama Nusantara & Asian, sayuran, sup hangat, sambal, soup buah, dan minuman.",
    image: "/images/ig/interior-koi-bar.jpg",
    brochure: "/menus/menu-share-food.jpg",
    accent: "#265938",
  },
  {
    id: "buffet",
    label: "Menu Prasmanan",
    shortLabel: "Prasmanan Buffet",
    eyebrow: "Meeting, MoU & Jamuan Resmi",
    description:
      "Tiga tingkatan prasmanan yang dapat disesuaikan dengan kebutuhan acara Anda. Free LCD untuk pembelanjaan di atas Rp 2.000.000.",
    image: "/images/ig/pavilion-koi.jpg",
    brochure: "/menus/menu-prasmanan-buffet.jpg",
    accent: "#D4AF37",
  },
  {
    id: "box",
    label: "Paket Nasi Box",
    shortLabel: "Paket Nasi Box",
    eyebrow: "Konsumsi Seminar & Acara",
    description:
      "Konsumsi praktis berkualitas resto untuk rapat, seminar, dan acara instansi. Minimal pembelian 20 pax sudah termasuk fasilitas Free Ruangan.",
    image: "/images/ig/menu-box-promo.webp",
    brochure: "/menus/menu-paket-nasi-box.jpg",
    accent: "#1A1714",
  },
];

export const KIDDOS_MENU: KiddosItem[] = [
  {
    id: "kiddos-1",
    code: "D'PIROS KIDDOS 1",
    title: "Rice Butter Katsu Don Teriyaki",
    subtitle:
      "Rice butter katsu don dengan scramble egg lembut, sayuran segar, dan siraman saus teriyaki.",
    price: "40K",
    freeDrink: "Free Ice Tea / Hot Tea",
    addons: [
      { label: "Add-on Ice Susu Coklat Zee", price: "50K" },
      { label: "Ice Cream Coklat / Vanila / Mix", price: "25K" },
    ],
    highlight: "Favorit Anak",
    tags: ["katsu", "teriyaki", "nasi", "scramble egg", "ice cream", "zee"],
  },
  {
    id: "kiddos-2",
    code: "D'PIROS KIDDOS 2",
    title: "Rice Butter Nugget & Sosis",
    subtitle:
      "Pilihan rice butter atau nasi putih disajikan bersama nugget renyah, sosis, dan scramble egg.",
    price: "30K",
    freeDrink: "Free Ice / Hot Tea",
    tags: ["nugget", "sosis", "nasi", "scramble egg", "rice butter"],
  },
  {
    id: "kiddos-3",
    code: "D'PIROS KIDDOS 3",
    title: "Sup Sayur Bola-Bola Ikan",
    subtitle:
      "Nasi putih hangat dengan scramble egg dan sup sayur bening berisi bola-bola ikan yang gurih.",
    price: "30K",
    freeDrink: "Free Ice / Hot Tea",
    addons: [{ label: "Add-on Ice Susu Coklat Zee", price: "40K" }],
    tags: ["sup", "soup", "ikan", "sayur", "nasi", "zee"],
  },
  {
    id: "kiddos-4",
    code: "D'PIROS KIDDOS 4",
    title: "Nasi Ayam Goreng / Bakar",
    subtitle:
      "Nasi putih dengan pilihan ayam goreng atau ayam bakar beserta lalapan segar.",
    price: "35K",
    freeDrink: "Free Es Teh",
    addons: [{ label: "Add-on Ice Susu Coklat Zee", price: "45K" }],
    tags: ["ayam", "ayam goreng", "ayam bakar", "lalapan", "nasi", "zee"],
  },
  {
    id: "kiddos-5",
    code: "D'PIROS KIDDOS 5",
    title: "Burger & Kentang Goreng",
    subtitle:
      "Perpaduan burger lembut dan kentang goreng renyah favorit untuk santai bersama keluarga.",
    price: "40K",
    freeDrink: "Free Ice Tea / Hot Tea",
    addons: [{ label: "Add-on Ice Susu Coklat Zee", price: "50K" }],
    tags: ["burger", "kentang goreng", "fries", "western", "zee"],
  },
  {
    id: "kiddos-6",
    code: "D'PIROS KIDDOS 6",
    title: "Spaghetti Selection",
    subtitle:
      "Pilihan pasta klasik hangat dengan saus kaya rasa yang disukai anak-anak maupun dewasa.",
    price: "40K",
    variants: [
      { name: "Spaghetti Bolognese", price: "40K" },
      { name: "Spaghetti Carbonara", price: "40K" },
      { name: "Spaghetti Aglio Olio", price: "40K" },
    ],
    tags: ["spaghetti", "pasta", "bolognese", "carbonara", "aglio olio"],
  },
  {
    id: "kiddos-7",
    code: "D'PIROS KIDDOS 7",
    title: "Ramen Selection",
    subtitle:
      "Tiga pilihan kuah ramen hangat yang lembut dan kaya rasa, cocok untuk segala suasana.",
    price: "40K",
    freeDrink: "Free Ice / Hot Tea",
    highlight: "Best Seller",
    variants: [
      { name: "Ramen Soyu", price: "40K" },
      { name: "Ramen Paitan", price: "40K" },
      { name: "Ramen Carbonara", price: "40K" },
    ],
    tags: ["ramen", "soyu", "paitan", "carbonara", "mie", "jepang"],
  },
  {
    id: "kiddos-8",
    code: "D'PIROS KIDDOS 8",
    title: "Baked & Shareable Bites",
    subtitle:
      "Pilihan menu panggang hangat — pas untuk dinikmati sendiri atau berbagi satu meja.",
    price: "40K – 65K",
    variants: [
      { name: "Mac n Cheese", price: "40K" },
      { name: "Pizza Medium", price: "65K" },
      { name: "Garlic Bread", price: "40K" },
    ],
    tags: ["mac n cheese", "pizza", "garlic bread", "keju", "western"],
  },
];

export const SHARE_FOOD_MENU: ShareFoodPackage[] = [
  {
    id: "share-1",
    name: "D'PIROS 1",
    tagline: "Klasik Sapi Bestik & Ayam Asam Manis",
    price5: 500000,
    price10: 1000000,
    price5Label: "500K",
    price10Label: "1.000K",
    featured: true,
    courses: [
      "Daging Sapi Bumbu Bestik",
      "Ayam Filet Asam Manis",
      "Cah Pokcoy Jamur",
      "Soup Kimlo",
      "Sambal Tomat",
      "Soup Buah",
      "Hot / Ice Tea",
      "Nasi Putih",
      "Air Mineral",
    ],
    tags: ["sapi", "bestik", "ayam", "asam manis", "pokcoy", "kimlo", "soup buah"],
  },
  {
    id: "share-2",
    name: "D'PIROS 2",
    tagline: "Sapi Lada Hitam & Dorry Krispy",
    price5: 500000,
    price10: 1000000,
    price5Label: "500K",
    price10Label: "1.000K",
    courses: [
      "Daging Sapi Lada Hitam",
      "Dorry Krispy Asam Manis",
      "Cah Pokcoy Jamur",
      "Soup Asparagus",
      "Sambal",
      "Soup Buah",
      "Hot / Ice Tea",
      "Nasi Putih",
      "Air Mineral",
    ],
    tags: ["sapi", "lada hitam", "dorry", "ikan", "pokcoy", "asparagus"],
  },
  {
    id: "share-3",
    name: "D'PIROS 3",
    tagline: "Rendang Sapi & Ayam Filet Mentega",
    price5: 500000,
    price10: 1000000,
    price5Label: "500K",
    price10Label: "1.000K",
    featured: true,
    courses: [
      "Rendang Sapi",
      "Ayam Filet Mentega",
      "Cap Cay",
      "Soup Jagung",
      "Sambal",
      "Soup Buah",
      "Hot / Ice Tea",
      "Nasi Putih",
      "Air Mineral",
    ],
    tags: ["rendang", "sapi", "ayam", "mentega", "capcay", "soup jagung"],
  },
  {
    id: "share-4",
    name: "D'PIROS 4",
    tagline: "Rempah Nusantara Betutu / Woku",
    price5: 500000,
    price10: 950000,
    price5Label: "500K",
    price10Label: "950K",
    courses: [
      "Ayam Betutu / Woku",
      "Bihun",
      "Cap Cay",
      "Soup Sayur",
      "Sambal",
      "Soup Buah",
      "Hot / Ice Tea",
      "Nasi Putih",
      "Air Mineral",
    ],
    tags: ["ayam", "betutu", "woku", "bihun", "capcay", "soup sayur"],
  },
  {
    id: "share-5",
    name: "D'PIROS 5",
    tagline: "Udang Krispy & Sapo Tahu Hangat",
    price5: 450000,
    price10: 900000,
    price5Label: "450K",
    price10Label: "900K",
    courses: [
      "Udang Krispy",
      "Ayam Mentega / Richa",
      "Sapo Tahu",
      "Soup Asparagus",
      "Sambal",
      "Soup Buah",
      "Hot / Ice Tea",
      "Nasi Putih",
      "Air Mineral",
    ],
    tags: ["udang", "seafood", "ayam", "mentega", "richa", "sapo tahu", "asparagus"],
  },
  {
    id: "share-6",
    name: "D'PIROS 6",
    tagline: "Cumi Krispy & Ayam Merah",
    price5: 450000,
    price10: 900000,
    price5Label: "450K",
    price10Label: "900K",
    courses: [
      "Cumi Krispy",
      "Ayam Merah",
      "Saute Mix Vegetable",
      "Soup Sayur",
      "Sambal",
      "Soup Buah",
      "Hot / Ice Tea",
      "Nasi Putih",
      "Air Mineral",
    ],
    tags: ["cumi", "seafood", "ayam merah", "sayur", "soup sayur"],
  },
];

export const BUFFET_TIERS: BuffetTier[] = [
  {
    id: "buffet-hemat",
    name: "Paket Hemat",
    tierBadge: "Esensial Acara",
    priceLabel: "90K",
    priceNumeric: 90000,
    unit: "/ pax",
    summary:
      "Pilihan prasmanan hangat dan lengkap untuk rapat rutin, kumpul komunitas, hingga arisan.",
    groups: [
      {
        label: "Pilihan Nasi",
        note: "Pilih 1 jenis",
        items: ["Nasi Putih", "Nasi Daun Jeruk", "Nasi Liwet"],
      },
      {
        label: "Pilihan Mie",
        items: ["Bihun Goreng", "Bakmi Goreng", "Kwetiau Goreng"],
      },
      {
        label: "Pilihan Sayur",
        note: "Pilih 1 jenis",
        items: [
          "Cah Brokoli Bawang Putih",
          "Cah Pokcoy",
          "Tumis Buncis Jagung Jamur",
          "CapCay",
          "Sapo Tahu",
        ],
      },
      {
        label: "Pilihan Lauk",
        note: "Pilih 1 jenis",
        items: [
          "Ayam Krispi aneka sauce (BBQ, Blackpaper, Asam Manis, Teriyaki, Mentega)",
          "Ayam dengan Tulang aneka bumbu (Woku-woku, Betutu, Kecap, Rempah)",
        ],
      },
      {
        label: "Snack, Minum & Buah",
        items: [
          "Snack Asin (1 jenis) & Manis (1 jenis)",
          "Teh Panas / Es Teh & Air Mineral Gelas",
          "Buah Potong 2 jenis (Nanas & Pepaya)",
        ],
      },
    ],
  },
  {
    id: "buffet-gold",
    name: "Paket Gold",
    tierBadge: "Paling Populer",
    priceLabel: "125K",
    priceNumeric: 125000,
    unit: "/ pax",
    featured: true,
    summary:
      "Lauk lebih variatif dengan opsi Dorry Krispy & olahan Beef, bisa mix 2 jenis lauk serta kopi/teh.",
    groups: [
      {
        label: "Pilihan Nasi",
        note: "Pilih 1 jenis",
        items: ["Nasi Putih", "Nasi Daun Jeruk", "Nasi Liwet"],
      },
      {
        label: "Pilihan Sayur",
        note: "Pilih 1 jenis",
        items: [
          "Cah Brokoli Bawang Putih",
          "Cah Pokcoy",
          "Tumis Buncis Jagung Jamur",
          "CapCay",
          "Sapo Tahu",
        ],
      },
      {
        label: "Pilihan Mie",
        items: ["Bihun Goreng", "Bakmi Goreng", "Kwetiau Goreng"],
      },
      {
        label: "Pilihan Lauk",
        note: "Pilih 1 atau mix 2 jenis",
        items: [
          "Ayam Krispi aneka sauce (BBQ, Blackpaper, Asam Manis, Teriyaki, Mentega)",
          "Ayam dengan Tulang aneka bumbu (Woku-woku, Betutu, Kecap, Rempah)",
          "Ikan Dorry Krispy",
          "Beef Blackpaper / Beef Yakiniku / Beef Teriyaki",
        ],
      },
      {
        label: "Snack, Minum & Buah",
        items: [
          "Snack Asin (1 jenis) & Manis (1 jenis)",
          "Teh / Kopi (bisa mix) & Air Mineral 330ml",
          "Buah Potong 3 jenis (Nanas, Pepaya, Semangka)",
        ],
      },
    ],
  },
  {
    id: "buffet-titanium",
    name: "Paket Titanium",
    tierBadge: "Jamuan Istimewa",
    priceLabel: "155K",
    priceNumeric: 155000,
    unit: "/ pax",
    dark: true,
    summary:
      "Sajian tertinggi untuk MoU, jamuan tamu kehormatan, & resepsi — nasi bisa mix, 2 jenis sayur, 4 jenis snack, dan lauk signature.",
    groups: [
      {
        label: "Pilihan Nasi",
        note: "Pilih 1 atau bisa mix",
        items: ["Nasi Putih", "Nasi Daun Jeruk", "Nasi Liwet"],
      },
      {
        label: "Pilihan Sayur",
        note: "Pilih 2 jenis",
        items: [
          "Cah Brokoli Bawang Putih",
          "Cah Pokcoy",
          "Tumis Buncis Jagung Jamur",
          "CapCay",
          "Sapo Tahu",
          "Tumis Sosis Tahu Jagung Muda",
          "Balado Kentang Rempela Ati",
        ],
      },
      {
        label: "Pilihan Mie",
        items: ["Bihun Goreng", "Bakmi Goreng", "Kwetiau Goreng"],
      },
      {
        label: "Pilihan Lauk Signature",
        note: "Pilih 1 atau mix 2 jenis",
        items: [
          "Ayam Krispi aneka sauce & Ayam Tulang aneka bumbu",
          "Ikan Dorry Krispy",
          "Beef Blackpaper / Yakiniku / Teriyaki",
          "Sate Bebek, Ayam Kalio, & Ayam Kungpao",
        ],
      },
      {
        label: "Snack, Minum & Buah",
        items: [
          "Snack Asin (2 jenis) & Manis (2 jenis)",
          "Teh / Kopi (bisa mix) & Air Mineral 330ml",
          "Buah Potong 3 jenis (Nanas, Pepaya, Semangka)",
        ],
      },
    ],
  },
];

export const BUFFET_PERKS = [
  "Semua menu prasmanan dapat diubah sesuai request & kebutuhan acara Anda.",
  "Free LCD Proyektor untuk pembelanjaan prasmanan di atas Rp 2.000.000.",
];

export const NASI_BOX_SAUCES = [
  "BBQ",
  "Blackpaper",
  "Asam Manis",
  "Mentega",
  "Bangkok",
];

export const NASI_BOX_TIERS: NasiBoxTier[] = [
  {
    id: "box-hemat",
    name: "Paket Hemat",
    tierBadge: "Praktis & Lengkap",
    priceLabel: "40K",
    priceNumeric: 40000,
    summary:
      "Kombinasi lengkap nasi, sayur, mie, dan lauk ayam/dorry dengan pilihan 5 saus favorit.",
    components: [
      {
        category: "Nasi",
        note: "Pilih satu",
        options: ["Nasi Putih", "Nasi Daun Jeruk"],
      },
      {
        category: "Sayur",
        note: "Pilih satu",
        options: [
          "Tumis Wortel Jagung Buncis",
          "Tumis Brokoli Jamur",
          "Capcay",
        ],
      },
      {
        category: "Mie",
        note: "Pilih satu",
        options: ["Bakmi Goreng", "Bihun Goreng", "Kwetiau"],
      },
      {
        category: "Lauk & Sauce",
        note: "Pilih satu lauk + 1 sauce",
        options: [
          "Ayam Tanpa Tulang (Krispi / Goreng)",
          "Ayam Pakai Tulang (Krispi / Goreng)",
          "Ikan Dorry (Krispi)",
        ],
      },
      {
        category: "Pelengkap",
        options: ["Kerupuk", "Air Mineral Gelas"],
      },
    ],
  },
  {
    id: "box-premium",
    name: "Paket Premium",
    tierBadge: "Dengan Buah Segar",
    priceLabel: "50K",
    priceNumeric: 50000,
    featured: true,
    includesFruit: true,
    summary:
      "Seluruh pilihan lengkap Paket Hemat ditambah kesegaran buah potong dalam setiap box.",
    components: [
      {
        category: "Nasi",
        note: "Pilih satu",
        options: ["Nasi Putih", "Nasi Daun Jeruk"],
      },
      {
        category: "Sayur",
        note: "Pilih satu",
        options: [
          "Tumis Wortel Jagung Buncis",
          "Tumis Brokoli Jamur",
          "Capcay",
        ],
      },
      {
        category: "Mie",
        note: "Pilih satu",
        options: ["Bakmi Goreng", "Bihun Goreng", "Kwetiau"],
      },
      {
        category: "Lauk & Sauce",
        note: "Pilih satu lauk + 1 sauce",
        options: [
          "Ayam Tanpa Tulang (Krispi / Goreng)",
          "Ayam Pakai Tulang (Krispi / Goreng)",
          "Ikan Dorry (Krispi)",
        ],
      },
      {
        category: "Pelengkap",
        options: ["Buah Potong Segar", "Kerupuk", "Air Mineral Gelas"],
      },
    ],
  },
  {
    id: "box-sultan",
    name: "Paket Sultan",
    tierBadge: "Termasuk Olahan Sapi",
    priceLabel: "60K",
    priceNumeric: 60000,
    dark: true,
    includesFruit: true,
    includesBeefOption: true,
    summary:
      "Pilihan paling prestisius untuk tamu VIP & instansi dengan tambahan opsi Olahan Sapi.",
    components: [
      {
        category: "Nasi",
        note: "Pilih satu",
        options: ["Nasi Putih", "Nasi Daun Jeruk"],
      },
      {
        category: "Sayur",
        note: "Pilih satu",
        options: [
          "Tumis Wortel Jagung Buncis",
          "Tumis Brokoli Jamur",
          "Capcay",
        ],
      },
      {
        category: "Mie",
        note: "Pilih satu",
        options: ["Bakmi Goreng", "Bihun Goreng", "Kwetiau"],
      },
      {
        category: "Lauk Istimewa",
        note: "Pilih satu olahan + 1 sauce",
        options: [
          "Olahan Sapi (pilih satu olahan)",
          "Ayam Tanpa Tulang",
          "Ayam Pakai Tulang",
          "Ikan Dorry",
        ],
      },
      {
        category: "Pelengkap",
        options: ["Buah Potong Segar", "Kerupuk", "Air Mineral Gelas"],
      },
    ],
  },
];

export const VENUE_POLICIES = [
  {
    title: "Minimal 20 Pax Free Ruangan",
    detail:
      "Nikmati ruang makan / meeting privat tanpa biaya sewa ruangan untuk pemesanan mulai 20 pax.",
  },
  {
    title: "Di Bawah 20 Pax",
    detail:
      "Untuk pemakaian ruangan di bawah 20 pax dikenakan charge ruangan Rp 100.000 per jam.",
  },
  {
    title: "Informasi Pajak",
    detail: "Seluruh harga paket yang tertera belum termasuk pajak resto 10%.",
  },
];

export const OCCASIONS = [
  {
    title: "Quality Time Keluarga & Si Kecil",
    eyebrow: "Kids-Friendly Dining",
    description:
      "Suasana bersih, nyaman, dengan 8 seri Food Menu Kiddos mulai dari Katsu Don, Ramen, Pasta, hingga Pizza Medium agar seluruh anggota keluarga betah.",
    image: "/images/ig/organic-dish-plate.png",
    menuTab: "kiddos" as MenuCategoryId,
  },
  {
    title: "Arisan & Makan Rombongan",
    eyebrow: "Share Food 5 & 10 Orang",
    description:
      "Satu meja hangat di samping kolam koi & paviliun semi-outdoor — paket D'Piros 1 hingga 6 menyajikan lauk Nusantara & Asian, sup, sambal, dan soup buah segar.",
    image: "/images/ig/interior-koi-bar.jpg",
    menuTab: "share" as MenuCategoryId,
  },
  {
    title: "MoU, Seminar & Rapat Instansi",
    eyebrow: "VIP Room & Prasmanan Buffet",
    description:
      "Dipercaya kampus dan instansi di Purwokerto. Dilengkapi kolom marmer elegan, pencahayaan hangat, opsi custom menu prasmanan, serta Free LCD (> 2 juta).",
    image: "/images/ig/pavilion-koi.jpg",
    menuTab: "buffet" as MenuCategoryId,
  },
  {
    title: "Konsumsi Praktis Berkelas Resto",
    eyebrow: "Paket Nasi Box Hemat – Sultan",
    description:
      "Tiga tingkatan Nasi Box mulai 40K–60K dengan pilihan Nasi Daun Jeruk, 5 saus khas, buah potong, hingga olahan sapi pilihan.",
    image: "/images/ig/menu-box-promo.webp",
    menuTab: "box" as MenuCategoryId,
  },
];

export const INSTAGRAM_GALLERY = [
  {
    src: "/images/ig/pavilion-koi.jpg",
    caption: "Paviliun Semi-Outdoor & Kolam Koi",
    href: "https://www.instagram.com/d.piroscaferesto/reel/DKRh1QwP3mS/",
  },
  {
    src: "/images/ig/slat-signage.jpg",
    caption: "Fasad Kisi Kayu Ikonik D'Piros",
    href: "https://www.instagram.com/d.piroscaferesto/reel/DIyPwUTvm1t/",
  },
  {
    src: "/images/ig/interior-koi-bar.jpg",
    caption: "Area Bar & Meja Makan Hangat",
    href: "https://www.instagram.com/d.piroscaferesto/reel/DHvxuU_vY9L/",
  },
  {
    src: "/images/ig/organic-dish-plate.png",
    caption: "Sajian Hangat Langsung dari Dapur",
    href: "https://www.instagram.com/d.piroscaferesto/reel/DEO6cLIv_tC/",
  },
  {
    src: "/images/ig/patio-garden.jpg",
    caption: "Teras Taman Tropis GOR Satria",
    href: "https://www.instagram.com/d.piroscaferesto/reel/DIGWxKGyubs/",
  },
  {
    src: "/images/ig/slat-night.jpg",
    caption: "Suasana Malam Backlit D'Piros",
    href: "https://www.instagram.com/d.piroscaferesto/reel/DHSIHk5vbSA/",
  },
];
