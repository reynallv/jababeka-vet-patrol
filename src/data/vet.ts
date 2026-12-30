export type PetModeId = "grooming" | "clinic" | "vaccine" | "hotel";

export interface PetHotspot {
  id: string;
  label: string;
  title: string;
  detail: string;
  x: number;
  y: number;
}

export interface PetMode {
  id: PetModeId;
  shortLabel: string;
  name: string;
  code: string;
  accent: string;
  accentSoft: string;
  badge: string;
  image: string;
  imageAlt: string;
  heroEyebrow: string;
  heroHeadline: string;
  heroLead: string;
  chapter2Title: string;
  specsLeft: [
    { label: string; value: string; sub: string },
    { label: string; value: string; sub: string }
  ];
  specsRight: [
    { label: string; value: string; sub: string },
    { label: string; value: string; sub: string }
  ];
  chapter3Eyebrow: string;
  chapter3Headline: string;
  chapter3Body: string;
  chapter3Pills: string[];
  chapter4Eyebrow: string;
  chapter4Headline: string;
  chapter4Sub: string;
  hotspots: PetHotspot[];
  bookingTitle: string;
  bookingNote: string;
  variants: { label: string; duration: string }[];
}

export const VET_BUSINESS = {
  name: "Jababeka Vet Patrol Express",
  shortName: "vet patrol.",
  tagline: "Veterinary Clinic, Pet Grooming & Pet Hotel · Ruko Monaco, Jababeka",
  locationShort: "Ruko Monaco, Jl. Sport City No. 23, Jababeka",
  address:
    "Ruko Monaco, Jl. Sport City No. 23 Blok A, Jatireja, Cikarang Timur, Kabupaten Bekasi, Jawa Barat 17530",
  hours: "Senin – Minggu, 08:00 – 21:00 WIB",
  whatsappDisplay: "+62 857-7791-1026",
  whatsappHref: "https://wa.me/6285777911026",
  mapsQuery: "Klinik Hewan Jababeka Vet Patrol Express Ruko Monaco Sport City Cikarang",
  mapsLink:
    "https://www.google.com/maps/search/?api=1&query=Jababeka+Vet+Patrol+Express+Ruko+Monaco+Cikarang",
};

export const PET_TYPES = [
  { id: "cat", label: "Kucing / Cat", desc: "Domestik, Persia, British, dll." },
  { id: "small-dog", label: "Anjing Kecil", desc: "Poodle, Pom, Shih Tzu, Chihuahua" },
  { id: "med-dog", label: "Anjing Sedang/Besar", desc: "Corgi, Golden, Husky, dll." },
  { id: "medical", label: "Konsultasi Medis", desc: "Sakit kulit, nafsu makan, cek rutin" },
];

export const PET_MODES: PetMode[] = [
  {
    id: "grooming",
    shortLabel: "Pet Grooming",
    name: "Gentle Pet Grooming",
    code: "01",
    accent: "#0D8A7B",
    accentSoft: "rgba(13, 138, 123, 0.16)",
    badge: "Vet Supervised",
    image: "/images/pet-grooming.jpg",
    imageAlt: "Perawatan salon hewan dan mandi lembut di Jababeka Vet Patrol Express",
    heroEyebrow: "01 — SALON HEWAN DI BAWAH PENGAWASAN DOKTER",
    heroHeadline: "Anabul bersih, wangi, dan tetap tenang.",
    heroLead:
      "Layanan pet grooming sabar dan higienis di Ruko Monaco Jababeka — lengkap dengan pengecekan kondisi kulit, mandi anti-jamur/kutu, potong kuku, serta pengeringan nyaman.",
    chapter2Title: "SPESIFIKASI GROOMING",
    specsLeft: [
      { label: "PENGAWASAN", value: "VET CHECK", sub: "Cek kulit, telinga & bulu sebelum mandi" },
      { label: "SHAMPOO", value: "PET SAFE", sub: "Formula lembut, anti-kutu & anti-jamur" },
    ],
    specsRight: [
      { label: "DURASI", value: "60–90 MNT", sub: "Sabar tanpa membuat anabul stres" },
      { label: "RATING", value: "5.0 ★", sub: "Dipercaya pet parents Jababeka" },
    ],
    chapter3Eyebrow: "03 — STRESS-FREE GROOMING",
    chapter3Headline: "Ditangani groomer sabar dengan standar klinik.",
    chapter3Body:
      "Setiap peralatan disterilkan setelah pemakaian dan tersedia pilihan mandi sehat rutin, mandi obat jamur/scabies, hingga cukur rapi sesuai jenis bulu anabul.",
    chapter3Pills: ["Cek Telinga & Kuku", "Mandi Jamur & Kutu", "Blow Dry Lembut", "Alat Steril Klinik"],
    chapter4Eyebrow: "04 — AREA PERAWATAN GROOMING",
    chapter4Headline: "Detail menyeluruh dari telinga hingga telapak kaki.",
    chapter4Sub: "Klik titik detail untuk melihat tahapan grooming di Jababeka Vet Patrol Express.",
    hotspots: [
      {
        id: "ear",
        label: "Telinga & Mata",
        title: "Ear Cleaning & Tear Stain Care",
        detail: "Pembersihan kotoran telinga dan area sekitar mata secara hati-hati untuk mencegah infeksi.",
        x: 38,
        y: 34,
      },
      {
        id: "coat",
        label: "Kulit & Bulu",
        title: "Deep Coat Wash & Detangling",
        detail: "Pencucian menyeluruh sesuai kebutuhan kulit (sensitif, berminyak, kutu, atau jamur).",
        x: 62,
        y: 48,
      },
      {
        id: "paw",
        label: "Kuku & Paw Pad",
        title: "Nail Trim & Sanitary Clip",
        detail: "Pemotongan ujung kuku aman dan perapian bulu sela telapak kaki agar tidak licin.",
        x: 46,
        y: 70,
      },
    ],
    bookingTitle: "Booking Pet Grooming.",
    bookingNote:
      "Pilih jenis anabul dan paket grooming, lalu kirim jadwal kunjungan ke WhatsApp Jababeka Vet Patrol Express.",
    variants: [
      { label: "Grooming Sehat (Mandi + Kuku + Telinga)", duration: "60 mnt" },
      { label: "Grooming Obat (Anti-Jamur / Anti-Kutu)", duration: "75 mnt" },
      { label: "Full Grooming + Styling / Cukur Rapi", duration: "90 mnt" },
    ],
  },
  {
    id: "clinic",
    shortLabel: "Vet Clinic",
    name: "Klinik & Dokter Hewan",
    code: "02",
    accent: "#2255D6",
    accentSoft: "rgba(34, 85, 214, 0.16)",
    badge: "08:00 – 21:00",
    image: "/images/pet-clinic.jpg",
    imageAlt: "Pemeriksaan kesehatan anabul bersama dokter hewan berpengalaman",
    heroEyebrow: "02 — VETERINARY CARE & CONSULTATION",
    heroHeadline: "Pemeriksaan teliti. Penanganan cepat.",
    heroLead:
      "Konsultasi dokter hewan berpengalaman untuk cek kesehatan rutin, penanganan masalah kulit/scabies, pencernaan, flu kucing, hingga tindakan medis ringan setiap hari hingga 21:00 WIB.",
    chapter2Title: "SPESIFIKASI KLINIK",
    specsLeft: [
      { label: "JAM BUKA", value: "08:00–21:00", sub: "Buka setiap hari Senin – Minggu" },
      { label: "FOKUS", value: "DIAGNOSA", sub: "Kulit, scabies, pencernaan & umum" },
    ],
    specsRight: [
      { label: "TIM MEDIS", value: "DOKTER HEWAN", sub: "Teliti, komunikatif & ramah anabul" },
      { label: "AKSES", value: "RUKO MONACO", sub: "Jl. Sport City No. 23, Jababeka" },
    ],
    chapter3Eyebrow: "03 — COMPASSIONATE CARE",
    chapter3Headline: "Penjelasan medis jelas agar pet parents tenang.",
    chapter3Body:
      "Dokter menjelaskan kondisi anabul secara transparan beserta rencana pengobatan dan perawatan lanjutan di rumah, dengan jam buka panjang yang ramah pekerja Jababeka.",
    chapter3Pills: ["Cek Fisik Lengkap", "Terapi Kulit & Scabies", "Pengobatan Flu & Pencernaan", "Buka Sampai 21:00"],
    chapter4Eyebrow: "04 — PEMERIKSAAN KLINIS",
    chapter4Headline: "Evaluasi menyeluruh dari suhu hingga kondisi kulit.",
    chapter4Sub: "Klik titik detail untuk melihat standar pemeriksaan dokter hewan.",
    hotspots: [
      {
        id: "vitals",
        label: "Cek Vital",
        title: "Suhu, Gigi & Jantung",
        detail: "Pemeriksaan suhu tubuh, kondisi gusi/gigi, serta detak jantung dan pernapasan anabul.",
        x: 42,
        y: 36,
      },
      {
        id: "skin",
        label: "Kulit & Bulu",
        title: "Screening Jamur & Scabies",
        detail: "Identifikasi dini iritasi kulit, jamur, tungau telinga, atau alergi pakan.",
        x: 64,
        y: 52,
      },
      {
        id: "rx",
        label: "Terapi & Obat",
        title: "Dosis Terukur & Follow-Up",
        detail: "Resep obat sesuai berat badan aktual disertai panduan pemberian obat yang mudah di rumah.",
        x: 48,
        y: 70,
      },
    ],
    bookingTitle: "Jadwalkan Konsultasi Dokter.",
    bookingNote:
      "Untuk keluhan mendesak atau cek rutin sepulang kerja, hubungi WhatsApp klinik agar tim kami siap menyambut.",
    variants: [
      { label: "Konsultasi & Pemeriksaan Umum", duration: "20–30 mnt" },
      { label: "Penanganan Masalah Kulit / Scabies", duration: "30 mnt" },
      { label: "Cek Kesehatan Rutin & Obat Cacing", duration: "20 mnt" },
    ],
  },
  {
    id: "vaccine",
    shortLabel: "Vaksin & Steril",
    name: "Vaksinasi & Program Steril",
    code: "03",
    accent: "#D95F2B",
    accentSoft: "rgba(217, 95, 43, 0.16)",
    badge: "Preventive Care",
    image: "/images/pet-vaccine.jpg",
    imageAlt: "Program vaksinasi lengkap dan steril aman untuk kucing dan anjing",
    heroEyebrow: "03 — LONG-TERM PET PROTECTION",
    heroHeadline: "Cegah penyakit. Jaga usia panjang anabul.",
    heroLead:
      "Layanan vaksinasi berkala dengan buku vaksin resmi, pemberian obat cacing, hingga program sterilisasi aman dengan pemantauan medis sebelum dan sesudah tindakan.",
    chapter2Title: "SPESIFIKASI PREVENTIF",
    specsLeft: [
      { label: "VAKSIN", value: "BUKU RESMI", sub: "F3 / F4 kucing & vaksin anjing lengkap" },
      { label: "STERIL", value: "SAFE PROTOCOL", sub: "Cek kesehatan wajib pra-tindakan" },
    ],
    specsRight: [
      { label: "KONTROL", value: "MONITORED", sub: "Pemantauan pemulihan oleh dokter" },
      { label: "PENGINGAT", value: "TERJADWAL", sub: "Panduan jadwal booster berikutnya" },
    ],
    chapter3Eyebrow: "03 — PREVENTIVE HEALTH",
    chapter3Headline: "Perlindungan sejak dini jauh lebih tenang.",
    chapter3Body:
      "Sebelum vaksin atau steril dilakukan, dokter selalu memastikan suhu tubuh, berat badan, dan kebugaran anabul benar-benar layak demi keamanan maksimal.",
    chapter3Pills: ["Vaksin Kucing & Anjing", "Buku Vaksin Resmi", "Steril Jantan & Betina", "Obat Cacing & Tetes Kutu"],
    chapter4Eyebrow: "04 — PROTOKOL KEAMANAN",
    chapter4Headline: "Langkah terukur sebelum dan sesudah tindakan.",
    chapter4Sub: "Klik titik detail untuk melihat protokol vaksinasi & steril.",
    hotspots: [
      {
        id: "precheck",
        label: "Pra-Cek",
        title: "Screening Fit-to-Vaccinate",
        detail: "Hanya anabul yang sehat, bebas demam, dan berat badan cukup yang diberikan vaksin.",
        x: 38,
        y: 38,
      },
      {
        id: "book",
        label: "Buku Vaksin",
        title: "Catatan Medis & Jadwal Booster",
        detail: "Riwayat vaksin dicatat rapi sebagai syarat penting untuk pet hotel maupun perjalanan.",
        x: 64,
        y: 50,
      },
      {
        id: "recovery",
        label: "Pemulihan",
        title: "Panduan Pasca-Steril",
        detail: "Edukasi perawatan luka, pemakaian collar, dan kontrol pemulihan bersama dokter.",
        x: 48,
        y: 70,
      },
    ],
    bookingTitle: "Daftar Vaksin / Steril.",
    bookingNote:
      "Informasikan usia, jenis hewan, dan riwayat vaksin sebelumnya via WhatsApp agar dokter bisa merekomendasikan jadwal tepat.",
    variants: [
      { label: "Vaksinasi Kucing (F3 / F4 / Rabies)", duration: "20 mnt" },
      { label: "Vaksinasi Anjing Tahunan", duration: "20 mnt" },
      { label: "Konsultasi & Jadwal Steril", duration: "By appointment" },
    ],
  },
  {
    id: "hotel",
    shortLabel: "Pet Hotel",
    name: "Clean & Vet-Monitored Pet Hotel",
    code: "04",
    accent: "#7C4278",
    accentSoft: "rgba(124, 66, 120, 0.16)",
    badge: "Daily Update",
    image: "/images/pet-hotel.jpg",
    imageAlt: "Fasilitas pet hotel bersih dan terpantau dokter hewan di Jababeka",
    heroEyebrow: "04 — SAFE BOARDING & PET SHOP",
    heroHeadline: "Bepergian tenang. Anabul terpantau dokter.",
    heroLead:
      "Penitipan hewan bersih, ber-AC nyaman, jadwal makan teratur, serta keunggulan utama: terpantau langsung oleh tim klinik dokter hewan di Ruko Monaco Jababeka.",
    chapter2Title: "SPESIFIKASI PET HOTEL",
    specsLeft: [
      { label: "KEBERSIHAN", value: "DISINFECTED", sub: "Kandang dibersihkan rutin tiap hari" },
      { label: "PENGAWASAN", value: "VET ON-SITE", sub: "Lebih tenang jika ada keluhan mendadak" },
    ],
    specsRight: [
      { label: "LAPORAN", value: "WA UPDATE", sub: "Foto/video aktivitas & nafsu makan" },
      { label: "PETSHOP", value: "LENGKAP", sub: "Pakan, pasir, vitamin & aksesori" },
    ],
    chapter3Eyebrow: "03 — HOME AWAY FROM HOME",
    chapter3Headline: "Nyaman saat Anda dinas luar kota atau liburan.",
    chapter3Body:
      "Tersedia juga area petshop untuk kebutuhan pakan harian, vitamin, dan pasir sehingga Anda bisa sekaligus melengkapi kebutuhan anabul saat penjemputan.",
    chapter3Pills: ["Kandang Bersih & Nyaman", "Pantauan Dokter", "Update Foto/Video", "Tersedia Petshop"],
    chapter4Eyebrow: "04 — STANDAR PET HOTEL",
    chapter4Headline: "Kebersihan, pakan, dan pantauan harian terjaga.",
    chapter4Sub: "Klik titik detail untuk melihat fasilitas penitipan anabul.",
    hotspots: [
      {
        id: "room",
        label: "Ruang Bersih",
        title: "Sanitized Boarding Space",
        detail: "Ruangan ber-AC terpisah untuk menjaga kenyamanan dan sirkulasi udara tetap segar.",
        x: 40,
        y: 36,
      },
      {
        id: "meal",
        label: "Jadwal Makan",
        title: "Pakan Terukur & Air Segar",
        detail: "Pemberian pakan sesuai kebiasaan di rumah agar pencernaan anabul tetap stabil.",
        x: 62,
        y: 52,
      },
      {
        id: "update",
        label: "Update Harian",
        title: "Laporan via WhatsApp",
        detail: "Pet parents menerima kabar kondisi, nafsu makan, dan foto anabul secara berkala.",
        x: 48,
        y: 70,
      },
    ],
    bookingTitle: "Reservasi Pet Hotel.",
    bookingNote:
      "Sangat disarankan booking kamar lebih awal untuk akhir pekan dan musim liburan sekolah/lebaran.",
    variants: [
      { label: "Pet Hotel Kucing (Per Malam)", duration: "Harian" },
      { label: "Pet Hotel Anjing (Per Malam)", duration: "Harian" },
      { label: "Pet Hotel + Grooming Sebelum Pulang", duration: "Paket Hemat" },
    ],
  },
];

export const VET_MENU = [
  {
    category: "Grooming",
    name: "Grooming Sehat (Kucing / Anjing)",
    duration: "60 mnt",
    tag: "Favorit",
    desc: "Mandi shampoo pet-safe, potong kuku, pembersihan telinga, blow dry lembut, dan cek kulit.",
  },
  {
    category: "Grooming",
    name: "Grooming Obat (Jamur / Kutu / Scabies)",
    duration: "75 mnt",
    tag: "Vet Supervised",
    desc: "Mandi medicated dengan pengawasan dokter hewan untuk membantu pemulihan masalah kulit.",
  },
  {
    category: "Klinik",
    name: "Konsultasi & Pemeriksaan Dokter Hewan",
    duration: "25 mnt",
    desc: "Cek fisik lengkap, penanganan flu, diare, luka, penyakit kulit, dan konsultasi nutrisi.",
  },
  {
    category: "Klinik",
    name: "Terapi Kulit, Scabies & Telinga",
    duration: "30 mnt",
    desc: "Pemeriksaan sumber gatal/jamur disertai obat terukur sesuai berat badan anabul.",
  },
  {
    category: "Vaksin & Steril",
    name: "Vaksinasi Lengkap + Buku Vaksin Resmi",
    duration: "20 mnt",
    tag: "Preventive",
    desc: "Vaksinasi berkala kucing (F3/F4/Rabies) dan anjing dengan pemeriksaan kelayakan sebelum suntik.",
  },
  {
    category: "Vaksin & Steril",
    name: "Program Sterilisasi Aman",
    duration: "By appointment",
    desc: "Steril jantan maupun betina dengan screening pra-tindakan dan panduan pemulihan lengkap.",
  },
  {
    category: "Pet Hotel",
    name: "Pet Hotel Terpantau Dokter",
    duration: "Per malam",
    desc: "Penitipan anabul bersih, ber-AC, jadwal makan teratur, dan laporan foto/video via WhatsApp.",
  },
  {
    category: "Pet Hotel",
    name: "Petshop Pakan, Vitamin & Pasir",
    duration: "Walk-in",
    desc: "Tersedia kebutuhan pakan harian, wet food, vitamin bulu, dan perlengkapan anabul langsung di lokasi.",
  },
];

export const VET_STEPS = [
  {
    num: "01",
    title: "Chat WhatsApp atau Datang Langsung",
    desc: "Buka setiap hari 08:00–21:00 WIB di Ruko Monaco Jababeka. Booking slot grooming atau hotel via WA agar tidak antre.",
  },
  {
    num: "02",
    title: "Cek Kondisi & Penanganan Lembut",
    desc: "Dokter dan groomer memeriksa kondisi fisik anabul terlebih dahulu agar tindakan benar-benar aman dan minim stres.",
  },
  {
    num: "03",
    title: "Anabul Pulang Sehat & Wangi",
    desc: "Dilengkapi penjelasan perawatan di rumah atau laporan perkembangan selama menginap di pet hotel.",
  },
];

export const VET_FAQS = [
  {
    q: "Di mana alamat persis Jababeka Vet Patrol Express dan buka jam berapa?",
    a: "Berlokasi di Ruko Monaco, Jl. Sport City No. 23 Blok A, Jatireja, Cikarang Timur (kawasan Jababeka). Buka setiap hari Senin – Minggu pukul 08:00 – 21:00 WIB.",
  },
  {
    q: "Apakah bisa grooming untuk kucing atau anjing yang sedang berjamur/berkutu?",
    a: "Bisa! Kami menyediakan Grooming Obat di bawah pengawasan dokter hewan untuk membantu mengatasi kutu, jamur, maupun scabies dengan aman.",
  },
  {
    q: "Apakah syarat menitipkan anabul di Pet Hotel?",
    a: "Anabul harus dalam kondisi sehat dan bebas penyakit menular (disarankan sudah vaksin). Tim kami juga akan melakukan pemeriksaan singkat saat check-in.",
  },
  {
    q: "Bagaimana cara cek biaya grooming, vaksin, atau konsultasi?",
    a: "Silakan klik tombol Booking WhatsApp (+62 857-7791-1026) untuk menanyakan estimasi biaya sesuai jenis & berat badan anabul Anda.",
  },
];
