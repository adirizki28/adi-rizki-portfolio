export type Locale = "id" | "en";

export interface ProjectItem {
  slug: string;
  featured?: boolean;
  image?: string;
  thumbBg: string;
  thumbBorder: string;
  thumbText: string;
  client: string;
  duration: Record<Locale, string>;
  category: Record<Locale, string>;
  title: Record<Locale, string>;
  summary: Record<Locale, string>;
  about: Record<Locale, string>;
  challenge: Record<Locale, string>;
  process: Record<Locale, string>;
  result: Record<Locale, string>;
  quote: Record<Locale, string>;
  responsibilities: Record<Locale, string>;
  tools: string[];
}

export interface ExperienceItem {
  company: string;
  role: Record<Locale, string>;
  description: Record<Locale, string>;
  period: Record<Locale, string>;
}

export interface ProcessStep {
  number: number;
  title: Record<Locale, string>;
  description: Record<Locale, string>;
}

export interface FaqItem {
  question: Record<Locale, string>;
  answer: Record<Locale, string>;
}

export interface ExplorationItem {
  id: string;
  title: Record<Locale, string>;
  category: Record<Locale, string>;
  caption: Record<Locale, string>;
  imageUrl: string;
  externalUrl?: string;
}

export const skillsList: string[] = [
  "UI Design",
  "UX Design",
  "Design System",
  "Figma Variables",
  "Auto-Layout",
  "Prototyping",
  "Responsive Web",
  "Mobile Apps",
  "Wireframing",
  "Front-End Basics",
  "Visual Branding",
  "Design Handoff",
  "Accessibility",
];

export const trustItems: string[] = [
  "Adobe Certified",
  "Diskominfosan",
  "PLN Indonesia Power",
  "Kota Sukabumi",
  "Remote Global",
];

export const processSteps: ProcessStep[] = [
  {
    number: 1,
    title: {
      id: "Diskusi & Riset Kebutuhan",
      en: "Discovery & Alignment",
    },
    description: {
      id: "Dimulai dari berdiskusi memahami kebutuhan bisnis, target pengguna, serta batasan teknis sebelum menyusun arah desain.",
      en: "Starting with a focused conversation to understand business goals, user needs, and technical constraints before designing.",
    },
  },
  {
    number: 2,
    title: {
      id: "Arsitektur Informasi & Wireframe",
      en: "Information Architecture & Wireframe",
    },
    description: {
      id: "Menyusun alur navigasi, hierarki visual, dan kerangka Desktop serta Mobile agar informasi mudah dipahami tanpa membingungkan.",
      en: "Structuring navigation flows, visual hierarchy, and Desktop/Mobile wireframes so content stays intuitive and clear.",
    },
  },
  {
    number: 3,
    title: {
      id: "Design System, Komponen & UI",
      en: "Design System, Components & UI",
    },
    description: {
      id: "Membangun UI final dengan variables warna/tipografi, komponen reusable, dan auto-layout responsif yang rapi.",
      en: "Crafting final UI using color/type variables, reusable components, and responsive auto-layout for visual consistency.",
    },
  },
  {
    number: 4,
    title: {
      id: "Handoff Developer & Evaluasi",
      en: "Developer Handoff & Review",
    },
    description: {
      id: "Menyiapkan dokumentasi terstruktur agar developer tidak perlu menebak-nebak detail spacing maupun perilaku responsif saat koding.",
      en: "Delivering organized handoff specs so front-end developers never have to guess spacing or responsive behavior.",
    },
  },
];

export const projectsData: ProjectItem[] = [
  {
    slug: "bms-wifi-connect",
    featured: true,
    image: "/images/bms-wifi.png",
    thumbBg: "#EDF3FF",
    thumbBorder: "#D5E2FF",
    thumbText: "#1E4B9E",
    client: "BMS Wifi (B2C ISP & B2B SaaS)",
    duration: { id: "3–4 Minggu", en: "3–4 Weeks" },
    category: {
      id: "UI/UX Design • Responsive Web & Mobile",
      en: "UI/UX Design • Responsive Web & Mobile",
    },
    title: {
      id: "BMS Wifi & BMS Connect",
      en: "BMS Wifi & BMS Connect",
    },
    summary: {
      id: "Halaman informasi layanan B2C dan platform B2B SaaS responsif yang memudahkan akses info pemasangan serta pengelolaan bisnis WiFi.",
      en: "A B2C ISP landing page and B2B SaaS platform designed responsively to simplify installation info and WiFi business management.",
    },
    about: {
      id: "BMS Wifi merupakan layanan penyedia internet (ISP) rumah tangga sekaligus mengembangkan platform B2B SaaS bernama BMS Connect untuk membantu agen mengelola bisnis WiFi dan cetak voucher secara otomatis melalui aplikasi serta printer Bluetooth thermal. Proyek ini mencakup perancangan landing page B2C, halaman produk B2B SaaS, dan versi mobile yang responsif.",
      en: "BMS Wifi is a local ISP serving households while offering BMS Connect—a B2B SaaS platform enabling resellers to manage WiFi hotspots and print vouchers via Bluetooth thermal printers. The scope covered a B2C landing page, B2B SaaS product page, and responsive mobile layouts.",
    },
    challenge: {
      id: "Dari sisi pengguna, tantangan utamanya adalah menyederhanakan informasi teknis layanan, daftar paket harga, dan keunggulan BMS dibanding kompetitor. Dari sisi developer, halaman harus menampung dua segmen berbeda (B2C & B2B) dalam satu sistem visual konsisten dan responsif.",
      en: "For users, the challenge was simplifying technical ISP specs, tiered pricing, and competitive differentiators. For developers, both B2C and B2B pages needed to share a consistent, responsive visual system without guesswork.",
    },
    process: {
      id: "Proses dimulai dari menyusun arsitektur informasi dan wireframe Desktop serta Mobile. Setelah disetujui, seluruh elemen dibangun menggunakan Design System, Variables warna/tipografi, komponen reusable (kartu harga, tombol, testimoni), serta Auto-Layout penuh.",
      en: "I began with information architecture and Desktop/Mobile wireframes, then built the complete interface using a Design System, color/type variables, reusable components (pricing cards, buttons, testimonials), and responsive Auto-Layout.",
    },
    result: {
      id: "Dua landing page terpadu (BMS Wifi B2C & BMS Connect B2B SaaS) lengkap dengan versi mobile responsif. Publik lebih mudah mengakses informasi pemasangan dan membandingkan paket, sementara developer dapat langsung mengikuti struktur file Figma dengan efisien.",
      en: "Two unified responsive landing pages (B2C & B2B SaaS) plus mobile views. Visitors can easily compare plans and installation details, while developers benefit from an organized, ready-to-code Figma file.",
    },
    quote: {
      id: "Dirancang agar pengguna langsung paham dalam hitungan detik, sekaligus disusun dengan komponen & auto-layout yang siap diikuti developer tanpa perlu menebak-nebak.",
      en: "Designed for instant user clarity, and structured with components and auto-layout so developers can ship without guesswork.",
    },
    responsibilities: {
      id: "Information Architecture, Wireframing, UI Design, Design System, Responsive Auto-Layout, Handoff Developer",
      en: "Information Architecture, Wireframing, UI Design, Design System, Responsive Auto-Layout, Developer Handoff",
    },
    tools: ["Figma", "Variables", "Auto-Layout", "Components"],
  },
  {
    slug: "keysha-kebaya",
    featured: true,
    image: "/images/keysha-kebaya.png",
    thumbBg: "#F7F3EC",
    thumbBorder: "#E8DFD1",
    thumbText: "#7D6240",
    client: "Keysha Kebaya (Fashion D2C)",
    duration: { id: "4–5 Minggu", en: "4–5 Weeks" },
    category: {
      id: "Branding & End-to-End UI/UX (21+ Layar)",
      en: "Branding & End-to-End UI/UX (21+ Screens)",
    },
    title: {
      id: "Keysha Kebaya",
      en: "Keysha Kebaya",
    },
    summary: {
      id: "Identitas brand mandiri dan sistem e-commerce lengkap (Customer + Admin) agar pengelolaan barang lebih simpel dibanding marketplace besar.",
      en: "A standalone brand identity and complete e-commerce system (Customer + Admin) simplifying inventory compared to large marketplaces.",
    },
    about: {
      id: "Keysha Kebaya adalah usaha fashion lokal yang sebelumnya bergantung pada marketplace besar seperti Shopee. Proyek ini membangun identitas visual mandiri sekaligus merancang sistem toko online lengkap yang mencakup 21+ layar untuk sisi pelanggan maupun dashboard pengelola toko.",
      en: "Keysha Kebaya is a boutique fashion brand moving beyond crowded marketplaces. This project crafted its standalone visual identity and a complete 21+ screen e-commerce system spanning both the customer storefront and merchant admin panel.",
    },
    challenge: {
      id: "Membuat pengalaman belanja fashion yang elegan dan mudah digunakan pelanggan, sekaligus menyederhanakan alur pengelolaan stok, pesanan, banner promo, dan voucher bagi pemilik toko.",
      en: "Balancing an elevated, effortless shopping experience for buyers while streamlining order tracking, inventory updates, promo banners, and voucher management for store owners.",
    },
    process: {
      id: "Menyusun palet warna editorial hangat (off-white, taupe, charcoal), memetakan user flow lengkap (Login, Katalog, Checkout, QRIS/Transfer), lalu membangun komponen UI konsisten antara aplikasi pelanggan dan dashboard admin.",
      en: "Defined a warm editorial palette (off-white, taupe, charcoal), mapped end-to-end flows (Login, Catalog, Checkout, Payment Verification), and built shared UI components across both customer and admin interfaces.",
    },
    result: {
      id: "Brand memiliki rumah digital sendiri dengan alur transaksi yang rapi dan pengelolaan toko yang jauh lebih ringkas, lengkap dengan struktur file Figma yang siap dikembangkan menjadi aplikasi produksi.",
      en: "The brand gained an independent digital storefront with clear checkout flows and simplified store management, backed by a developer-ready Figma component library.",
    },
    quote: {
      id: "Kesederhanaan alur membuat pemilik toko fokus pada produk dan pelanggan, bukan terjebak kerumitan dashboard marketplace.",
      en: "Streamlined workflows let business owners focus on products and customers rather than complex marketplace dashboards.",
    },
    responsibilities: {
      id: "Visual Branding, User Flow, Customer App UI, Admin Dashboard UI, Design System",
      en: "Visual Branding, User Flow, Customer App UI, Admin Dashboard UI, Design System",
    },
    tools: ["Figma", "Design System", "Auto-Layout", "Prototyping"],
  },
  {
    slug: "ebook-kaigo-jepang",
    featured: true,
    image: "/images/kaigo-jepang.png",
    thumbBg: "#FDF1F3",
    thumbBorder: "#F3D9DE",
    thumbText: "#B04659",
    client: "Penulis Independen — Panduan Kaigo",
    duration: { id: "2 Minggu", en: "2 Weeks" },
    category: {
      id: "UI/UX Design • Responsive Landing Page",
      en: "UI/UX Design • Responsive Landing Page",
    },
    title: {
      id: "Landing Page E-Book Kaigo Jepang",
      en: "Japan Kaigo E-Book Landing Page",
    },
    summary: {
      id: "Desain responsif Desktop & Mobile dengan visual tematik yang memudahkan publik membaca preview dan mengunduh PDF panduan.",
      en: "Responsive Desktop & Mobile landing page with thematic Japanese art direction for easy book previews and PDF downloads.",
    },
    about: {
      id: "Landing page ini dibuat untuk memperkenalkan buku panduan pengalaman bekerja sebagai kaigo (perawat lansia) di Jepang agar dapat diakses dan diunduh dengan mudah oleh calon pekerja Indonesia.",
      en: "A dedicated landing page showcasing a firsthand guide to working as a kaigo caregiver in Japan, making it simple for prospective Indonesian applicants to preview and download the PDF.",
    },
    challenge: {
      id: "Menghadirkan nuansa Jepang yang kuat dan ramah namun tetap menjaga keterbacaan informasi utama, alur preview halaman buku, serta kejelasan tombol unduhan di perangkat mobile maupun desktop.",
      en: "Conveying an authentic, welcoming Japanese atmosphere while maintaining sharp readability, interactive book previews, and prominent download CTAs across desktop and mobile.",
    },
    process: {
      id: "Menerapkan konsep visual jendela kayu shoji dan bunga sakura pada hero, menyusun bagian informasi buku, poin pembelajaran, carousel preview isi buku, serta profil penulis dengan grid responsif auto-layout.",
      en: "Used a shoji window and sakura hero concept, paired with book highlights, learning outcomes, an interior spread preview carousel, and an author credibility section built with responsive auto-layout.",
    },
    result: {
      id: "Publik dapat memahami isi e-book dan mengunduh panduan PDF dengan cepat melalui tampilan yang konsisten, hangat, dan responsif di Desktop maupun Mobile.",
      en: "Visitors can quickly explore the guide and download the PDF via a warm, cohesive, and fully responsive Desktop and Mobile experience.",
    },
    quote: {
      id: "Art direction yang tepat membantu audiens langsung merasakan cerita di balik produk sejak detik pertama.",
      en: "Thoughtful art direction helps visitors connect emotionally with the product from the very first scroll.",
    },
    responsibilities: {
      id: "Art Direction, UI/UX Design, Responsive Layout (Desktop & Mobile), Visual Mockup",
      en: "Art Direction, UI/UX Design, Responsive Layout (Desktop & Mobile), Visual Mockup",
    },
    tools: ["Figma", "Auto-Layout", "Responsive Design", "Visual Direction"],
  },
  {
    slug: "desa-pasirsuren",
    featured: true,
    thumbBg: "#F0F5F2",
    thumbBorder: "#D5E4DB",
    thumbText: "#2E6A4A",
    client: "Desa Pasirsuren (Civic Tech)",
    duration: { id: "3 Minggu", en: "3 Weeks" },
    category: {
      id: "UI/UX & Konsep Produk Digital",
      en: "UI/UX & Digital Product Concept",
    },
    title: {
      id: "Aplikasi Desa Pasirsuren",
      en: "Pasirsuren Village App",
    },
    summary: {
      id: "Rancangan aplikasi untuk mendekatkan generasi muda dengan informasi desa. Turut dipresentasikan di Diskominfosan.",
      en: "A civic mobile app concept connecting younger residents with village updates. Presented at Diskominfosan.",
    },
    about: {
      id: "Inovasi rancangan aplikasi mobile untuk membantu pemerintah desa menyampaikan informasi dan layanan secara lebih dekat kepada generasi muda melalui media digital yang sederhana.",
      en: "A civic mobile app concept bridging local village administration and younger citizens through accessible, modern digital communication.",
    },
    challenge: {
      id: "Komunikasi desa sebelumnya masih bersifat konvensional sehingga kurang menjangkau generasi muda yang terbiasa mengakses informasi lewat smartphone.",
      en: "Traditional village communication channels struggled to reach younger residents accustomed to fast, mobile-first information access.",
    },
    process: {
      id: "Memetakan kebutuhan informasi utama warga muda, merancang alur sederhana untuk berita, pengumuman, dan layanan desa, lalu menyusun antarmuka mobile yang ramah dan mudah diakses.",
      en: "Mapped core resident information needs, streamlined flows for news and public announcements, and designed an approachable mobile interface.",
    },
    result: {
      id: "Konsep dan rancangan aplikasi berhasil dipresentasikan di hadapan Diskominfosan sebagai langkah modernisasi komunikasi publik tingkat desa.",
      en: "Successfully presented to the Regional Department of Communication and Informatics (Diskominfosan) as a village digitalization initiative.",
    },
    quote: {
      id: "Digitalisasi publik yang baik dimulai dari empati terhadap kebiasaan pengguna sehari-hari.",
      en: "Effective civic digitalization starts with empathy for how residents actually communicate every day.",
    },
    responsibilities: {
      id: "Product Concept, User Flow, Mobile UI/UX Design, Stakeholder Presentation",
      en: "Product Concept, User Flow, Mobile UI/UX Design, Stakeholder Presentation",
    },
    tools: ["Figma", "User Flow", "Mobile UI", "Prototyping"],
  },
  {
    slug: "showroom-bati-jaya",
    thumbBg: "#F5F2EB",
    thumbBorder: "#E6DFD2",
    thumbText: "#6F5A3B",
    client: "Showroom Bati Jaya",
    duration: { id: "2 Minggu", en: "2 Weeks" },
    category: {
      id: "Branding & Visual Identity",
      en: "Branding & Visual Identity",
    },
    title: {
      id: "Showroom Bati Jaya",
      en: "Showroom Bati Jaya",
    },
    summary: {
      id: "Identitas visual unik yang keluar dari desain template percetakan biasa sehingga showroom tampil lebih menonjol.",
      en: "A distinctive visual identity moving away from generic print-shop templates so the showroom stands out.",
    },
    about: {
      id: "Proyek perancangan ulang identitas visual bagi Showroom Bati Jaya agar memiliki citra merek yang lebih profesional, unik, dan mudah diingat oleh calon pelanggan.",
      en: "A visual identity refresh for Showroom Bati Jaya aimed at building a memorable, credible presence distinct from ordinary template designs.",
    },
    challenge: {
      id: "Banyak usaha sejenis tampil seragam dengan desain template percetakan biasa sehingga sulit membedakan kualitas layanan dan menarik perhatian pelanggan baru.",
      en: "Competing showrooms relied heavily on generic print templates, making it harder to stand out and signal quality to new customers.",
    },
    process: {
      id: "Mengeksplorasi arah visual orisinal, menyusun tipografi serta warna yang berkarakter, dan menyiapkan panduan penerapan pada media promosi showroom.",
      en: "Explored original visual directions, refined typography and brand colors, and delivered cohesive application guidelines for showroom media.",
    },
    result: {
      id: "Showroom tampil jauh lebih menonjol dibanding kompetitor sekitar dan lebih banyak dilirik oleh pelanggan baru.",
      en: "The showroom established a stronger visual presence and attracted noticeably more attention from prospective customers.",
    },
    quote: {
      id: "Identitas visual yang otentik membangun kepercayaan bahkan sebelum pelanggan mulai bertanya harga.",
      en: "An authentic visual identity builds trust before a customer ever asks about price.",
    },
    responsibilities: {
      id: "Brand Strategy, Visual Identity, Typography & Color System, Promotional Assets",
      en: "Brand Strategy, Visual Identity, Typography & Color System, Promotional Assets",
    },
    tools: ["Adobe Illustrator", "Adobe Photoshop", "Brand Guidelines"],
  },
  {
    slug: "thickr-logo",
    thumbBg: "#EFF2F7",
    thumbBorder: "#D9E0EC",
    thumbText: "#364A6E",
    client: "THICKR (International Remote)",
    duration: { id: "1–2 Minggu", en: "1–2 Weeks" },
    category: {
      id: "Logo Design • Klien Luar Negeri",
      en: "Logo Design • International Client",
    },
    title: {
      id: "THICKR",
      en: "THICKR",
    },
    summary: {
      id: "Identitas logo modern dan bersih untuk aplikasi kesehatan rambut di pasar internasional (remote).",
      en: "A clean, modern logo identity crafted for an international hair-loss health-tech application.",
    },
    about: {
      id: "Kolaborasi jarak jauh (remote) bersama klien internasional untuk merancang identitas logo aplikasi kesehatan rambut bernama THICKR agar tampil modern, bersih, dan terpercaya.",
      en: "An international remote collaboration creating the logo identity for THICKR, a hair-loss health-tech mobile application seeking a clean, trustworthy look.",
    },
    challenge: {
      id: "Mewujudkan logo yang terasa percaya diri dan relevan untuk industri men's wellness / health-tech global tanpa terlihat kaku atau terlalu klinis.",
      en: "Creating a confident, approachable emblem suited for the global men's wellness and health-tech market without feeling overly clinical.",
    },
    process: {
      id: "Eksplorasi tipografi tegas dan simbol geometris sederhana yang tetap tajam ketika diterapkan sebagai ikon aplikasi di ukuran kecil maupun besar.",
      en: "Explored bold wordmarks and clean geometric marks ensuring crisp legibility from tiny app icons to large marketing placements.",
    },
    result: {
      id: "Menghasilkan identitas logo yang fleksibel, modern, dan siap digunakan di seluruh ekosistem aplikasi THICKR.",
      en: "Delivered a versatile, modern logo system ready for deployment across THICKR's mobile app and marketing touchpoints.",
    },
    quote: {
      id: "Logo yang baik harus tetap jelas dan berkarakter bahkan saat diperkecil menjadi ikon aplikasi.",
      en: "A strong logo remains unmistakable even scaled down to a mobile app icon.",
    },
    responsibilities: {
      id: "Logo Concept, Geometric Mark Exploration, Typography, Brand Export Package",
      en: "Logo Concept, Geometric Mark Exploration, Typography, Brand Export Package",
    },
    tools: ["Adobe Illustrator", "Figma", "Brand Identity"],
  },
];

export const experiencesData: ExperienceItem[] = [
  {
    company: "Kotoba Digital Printing",
    role: { id: "Graphic Designer", en: "Graphic Designer" },
    description: {
      id: "Merancang kebutuhan identitas visual dan materi promosi cetak maupun digital sesuai standar produksi.",
      en: "Designed visual identity assets and print/digital promotional materials meeting production standards.",
    },
    period: { id: "Agustus – Oktober 2026", en: "Aug – Oct 2026" },
  },
  {
    company: "Mangcoding",
    role: { id: "Graphic & UI/UX Designer", en: "Graphic & UI/UX Designer" },
    description: {
      id: "Merancang antarmuka web dan aplikasi responsif lengkap dengan design system, komponen, serta auto-layout.",
      en: "Designed responsive web and app interfaces with design systems, reusable components, and auto-layout.",
    },
    period: { id: "Sept 2025 – Januari 2026", en: "Sep 2025 – Jan 2026" },
  },
  {
    company: "PLN Indonesia Power",
    role: { id: "Graphic Designer", en: "Graphic Designer" },
    description: {
      id: "Mendukung kebutuhan komunikasi visual internal serta dipercaya sebagai juri tamu di UBP JPR2.",
      en: "Supported internal visual communication needs and served as a guest judge at UBP JPR2.",
    },
    period: { id: "Sept 2025 – Januari 2026", en: "Sep 2025 – Jan 2026" },
  },
  {
    company: "Freelance",
    role: { id: "Graphic & UI/UX Designer", en: "Graphic & UI/UX Designer" },
    description: {
      id: "Membantu bisnis lokal dan klien remote luar negeri dalam branding, logo, dan produk digital end-to-end.",
      en: "Helped local businesses and international remote clients with branding, logos, and end-to-end UI/UX.",
    },
    period: { id: "Sept 2025 – Januari 2026", en: "Sep 2025 – Jan 2026" },
  },
];

export const faqsData: FaqItem[] = [
  {
    question: {
      id: "Bagaimana cara Anda memastikan desain mudah diimplementasikan developer?",
      en: "How do you ensure your designs are easy for developers to implement?",
    },
    answer: {
      id: "Karena memahami dasar front-end, saya menyusun file Figma menggunakan variables warna/tipografi, komponen reusable, penamaan layer rapi, dan auto-layout responsif sehingga developer dapat langsung mengikuti spesifikasi tanpa menebak-nebak.",
      en: "With a front-end foundation, I structure Figma files using color/type variables, reusable components, clean naming, and responsive auto-layout so developers can follow exact specs without guesswork.",
    },
  },
  {
    question: {
      id: "Apakah seluruh file Figma sudah menerapkan design system dan auto-layout?",
      en: "Do all your Figma files follow design system and auto-layout best practices?",
    },
    answer: {
      id: "Ya. Untuk proyek UI/UX web maupun aplikasi, saya membiasakan membuat komponen inti, state tombol, dan grid auto-layout agar konsistensi tetap terjaga saat ukuran layar berubah.",
      en: "Yes. For web and mobile UI/UX projects, I establish core components, interactive states, and auto-layout grids to maintain consistency across breakpoints.",
    },
  },
  {
    question: {
      id: "Apakah Anda tersedia untuk posisi full-time di Sukabumi atau kerja remote?",
      en: "Are you available for full-time roles in Sukabumi or remote work?",
    },
    answer: {
      id: "Ya, saya terbuka untuk peluang kerja penuh waktu di Sukabumi, kolaborasi proyek, maupun kerja remote bersama tim lokal maupun internasional.",
      en: "Yes, I am open to full-time UI/UX roles in Sukabumi, project collaborations, and remote engagements with local or global teams.",
    },
  },
  {
    question: {
      id: "Bahasa dan perangkat lunak apa saja yang biasa Anda gunakan?",
      en: "Which languages and tools do you work with regularly?",
    },
    answer: {
      id: "Saya berkomunikasi dalam Bahasa Indonesia dan Bahasa Inggris. Tools utama meliputi Figma (Design System, Variables, Auto-Layout), Adobe Illustrator, Photoshop, serta pemahaman HTML, CSS, Tailwind CSS, dan dasar Next.js.",
      en: "I communicate in Indonesian and English. Core tools include Figma (Design Systems, Variables, Auto-Layout), Adobe Illustrator, Photoshop, plus working knowledge of HTML, CSS, Tailwind CSS, and Next.js basics.",
    },
  },
];
