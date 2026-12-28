export const personalInfo = {
  name: "Muhammad Hidayat Darmawan",
  shortName: "Hidayat",
  brandName: "Hidayat.dev",
  monogram: "MHD",
  role: "Partner Digitalisasi Bisnis & Pembuat Aplikasi Web",
  tagline: "Rapikan Operasional Usaha, Pantau Stok & Transaksi Bisnis Lebih Mudah dalam Satu Sistem.",
  subTagline:
    "Saya membantu pemilik usaha, UMKM, dan perusahaan memiliki aplikasi kasir, sistem pemesanan online, hingga laporan keuangan otomatis yang disesuaikan dengan alur kerja bisnis Anda—sehingga usaha lebih terkontrol dan hemat waktu.",
  location: "Indonesia",
  experienceYears: "5+ Tahun",
  whatsappNumber: "6282188131296",
  whatsappDisplay: "+62 821-8813-1296",
  email: "mhidayatdarmawan@gmail.com",
  github: "https://github.com",
  linkedin: "https://linkedin.com",
  status: "Tersedia untuk Konsultasi & Pembuatan Sistem",
  stats: [
    { value: "5+ Thn", label: "Pengalaman" },
    { value: "10+", label: "Sistem Terpasang" },
    { value: "100%", label: "Fokus Kebutuhan Klien" },
  ],
};

export const services = [
  {
    id: "pos-stok",
    title: "Aplikasi Kasir (POS) & Kontrol Stok",
    tagline: "Pencatatan Penjualan & Gudang Anti Selisih",
    description:
      "Solusi untuk toko ritel, kuliner (F&B), frozen food, maupun usaha multi-cabang agar transaksi kasir tercatat rapi, stok bahan baku terpantau, dan laporan laba rugi keluar otomatis.",
    deliverables: [
      "Pantau omzet & stok semua cabang dari HP atau laptop",
      "Cetak struk belanja & kirim nota digital ke WhatsApp",
      "Rekap penjualan harian dan hitung laba-rugi otomatis",
    ],
    badge: "Paling Diminati UMKM",
  },
  {
    id: "order-qris",
    title: "Sistem Pemesanan Online & QRIS",
    tagline: "Kurangi Antrean & Percepat Layanan Pelanggan",
    description:
      "Permudah pelanggan memesan menu lewat scan QR di meja restoran/kafe atau melakukan booking jadwal jasa secara mandiri, lengkap dengan pembayaran QRIS yang terkonfirmasi otomatis.",
    deliverables: [
      "Pelanggan pesan langsung tanpa perlu download aplikasi",
      "Pembayaran QRIS otomatis terverifikasi tanpa cek mutasi manual",
      "Pesanan langsung tampil di layar dapur atau admin",
    ],
    badge: "Restoran, Kafe & Jasa",
  },
  {
    id: "web-operasional",
    title: "Website Perusahaan & Sistem Internal",
    tagline: "Tingkatkan Kredibilitas & Rapikan Administrasi",
    description:
      "Pembuatan website company profile profesional untuk menarik lebih banyak pelanggan, maupun sistem pencatatan internal (data aset, jadwal, keuangan, atau pengadaan) sesuai SOP usaha Anda.",
    deliverables: [
      "Tampilan modern yang rapi diakses lewat HP dan desktop",
      "Alur kerja sistem mengikuti kebiasaan operasional tim Anda",
      "Hak akses terpisah antara pemilik, admin, dan staf",
    ],
    badge: "Swasta, UMKM & Instansi",
  },
  {
    id: "integrasi-maintenance",
    title: "Integrasi WhatsApp, Payment & Perawatan",
    tagline: "Sistem Berjalan Otomatis, Cepat & Selalu Online",
    description:
      "Menghubungkan aplikasi Anda dengan notifikasi WhatsApp otomatis, payment gateway, serta memastikan server selalu stabil, aman dari gangguan, dan data ter-backup rutin.",
    deliverables: [
      "Notifikasi tagihan, OTP, dan status order otomatis via WhatsApp",
      "Setup domain, sertifikat keamanan (HTTPS), dan server cepat",
      "Pemeliharaan berkala dan backup data rutin anti hilang",
    ],
    badge: "Otomasi & Keamanan",
  },
];

export const caseStudies = [
  {
    id: "flexpos-saas",
    title: "FlexPOS",
    subtitle: "Aplikasi Kasir & Kontrol Stok Multi-Cabang",
    category: "Bisnis & UMKM",
    categoryKey: "bisnis",
    client: "UMKM F&B, Frozen Food & Ritel",
    tech: ["Next.js", "NestJS", "PostgreSQL", "Prisma"],
    badge: "Kasir & Stok",
    summary:
      "Aplikasi kasir berbasis web untuk membantu pemilik usaha memantau penjualan, mutasi stok antar-cabang, dan laporan keuntungan harian secara real-time.",
    problem:
      "Pemilik usaha kesulitan mengawasi transaksi di banyak cabang, sering terjadi selisih stok bahan baku, dan butuh waktu berjam-jam untuk rekap tutup buku harian.",
    solution:
      "Membangun aplikasi kasir terpusat dengan pencatatan resep bahan baku otomatis, transfer stok antar-outlet, dan dashboard laporan laba-rugi instan.",
    keyFeatures: [
      "Kasir cepat dengan dukungan barcode scanner & cetak struk thermal",
      "Kontrol stok multi-cabang & peringatan otomatis saat stok menipis",
      "Laporan penjualan, kas masuk/keluar, dan laba-rugi harian otomatis",
    ],
    result:
      "Menekan kebocoran stok hingga 80% dan memangkas waktu tutup buku harian pemilik usaha dari 2 jam menjadi hanya 5 menit.",
  },
  {
    id: "scandine-qr",
    title: "ScanDine",
    subtitle: "Sistem Pesan Mandiri QR Meja & Bayar QRIS",
    category: "Bisnis & UMKM",
    categoryKey: "bisnis",
    client: "Restoran, Kafe & Food Court",
    tech: ["Next.js", "Node.js", "QRIS API", "Socket.io"],
    badge: "Self-Order QRIS",
    summary:
      "Sistem pemesanan mandiri di mana tamu cukup scan QR di meja untuk memesan dan membayar via QRIS tanpa antre di kasir.",
    problem:
      "Saat jam ramai, antrean kasir menumpuk dan pelayan sering salah mencatat pesanan tamu sehingga perputaran meja menjadi lambat.",
    solution:
      "Membuat menu digital berbasis QR meja dengan token sesi aman yang langsung mengirim pesanan ke layar dapur dan memverifikasi pembayaran QRIS secara otomatis.",
    keyFeatures: [
      "Pesan langsung dari browser HP tamu tanpa perlu install aplikasi",
      "Pembayaran QRIS terverifikasi otomatis atau bayar tunai di kasir",
      "Layar status dapur (Kitchen Display) real-time tanpa salah catat",
    ],
    result:
      "Meningkatkan perputaran meja restoran sebesar 35% dan menghilangkan kesalahan pencatatan menu hingga 100%.",
  },
  {
    id: "perak-konsel",
    title: "PERAK KONSEL",
    subtitle: "Sistem Monitoring Pengadaan & Integrasi LKPP",
    category: "Instansi & Organisasi",
    categoryKey: "instansi",
    client: "Bagian Pengadaan Barang & Jasa Daerah",
    tech: ["Vue.js", "Node.js", "MySQL", "LKPP API"],
    badge: "Monitoring Data",
    image: "/images/project/perak.png",
    summary:
      "Dashboard pemantauan paket pengadaan barang dan jasa yang terhubung otomatis dengan portal resmi LKPP (SiRUP & LPSE).",
    problem:
      "Rekapitulasi paket pengadaan sebelumnya dilakukan manual dari dokumen terpisah, memakan waktu lama dan rawan selisih data anggaran.",
    solution:
      "Membangun sistem penarik data otomatis dari API LKPP ke satu dashboard terpusat yang mudah dipantau pimpinan dan tim auditor.",
    keyFeatures: [
      "Sinkronisasi data otomatis terjadwal dengan SiRUP & LPSE LKPP",
      "Dashboard progres realisasi anggaran pengadaan secara real-time",
      "Ekspor laporan evaluasi format PDF & Excel dalam satu klik",
    ],
    result:
      "Mempersingkat waktu rekapitulasi laporan pengadaan dari 3 hari kerja menjadi hitungan detik tanpa duplikasi data.",
  },
  {
    id: "sikola-pindara",
    title: "SIKOLA PINDARA",
    subtitle: "Inventarisasi Aset & Pemetaan Lokasi Sekolah",
    category: "Instansi & Organisasi",
    categoryKey: "instansi",
    client: "Dinas Pendidikan & Kebudayaan Daerah",
    tech: ["React", "Redux", "Express", "Leaflet GIS"],
    badge: "Peta & Aset",
    image: "/images/project/sikola-pindara.png",
    summary:
      "Platform pendataan aset gedung dan fasilitas sekolah yang dilengkapi peta lokasi dan laporan kondisi fisik secara akurat.",
    problem:
      "Data kondisi ribuan gedung dan sarana sekolah di daerah pelosok sering tidak mutakhir sehingga menyulitkan penentuan prioritas perbaikan.",
    solution:
      "Membangun sistem inventaris berbasis peta interaktif dengan titik koordinat lokasi, foto kondisi lapangan, dan verifikasi berjenjang.",
    keyFeatures: [
      "Peta interaktif sebaran lokasi sekolah & kondisi aset bangunan",
      "Klasifikasi status kelayakan fasilitas (baik, rusak ringan, rusak berat)",
      "Alur verifikasi berjenjang dari operator sekolah hingga dinas",
    ],
    result:
      "Meningkatkan ketepatan sasaran penyaluran bantuan renovasi fasilitas hingga 95% berbasis data faktual lapangan.",
  },
  {
    id: "gali-integral",
    title: "GaLi Integral",
    subtitle: "Platform Belajar Matematika Interaktif Berbasis Web",
    category: "Edukasi",
    categoryKey: "edukasi",
    client: "Institusi Pendidikan & Pelajar",
    tech: ["Vue.js", "Tailwind CSS", "Canvas API", "MathJax"],
    badge: "Web Interaktif",
    image: "/images/project/gali-integral.png",
    summary:
      "Aplikasi pembelajaran web yang mengubah konsep kalkulus integral menjadi grafik kurva interaktif yang mudah dipahami siswa.",
    problem:
      "Materi integral dan luas daerah di bawah kurva sulit dibayangkan siswa apabila hanya dipelajari melalui buku teks cetak.",
    solution:
      "Merancang simulasi grafik interaktif di browser di mana siswa bisa menggeser batas kurva dan melihat hasil perhitungan secara langsung.",
    keyFeatures: [
      "Visualisasi grafik kurva matematika interaktif dengan slider dinamis",
      "Simulasi perhitungan partisi luas daerah secara otomatis",
      "Latihan soal interaktif dengan pembahasan langkah demi langkah",
    ],
    result:
      "Membantu ratusan pelajar memahami konsep visual integral dengan cara yang lebih cepat, ringan, dan menyenangkan.",
  },
];

export const pricingPackages = [
  {
    id: "company-profile",
    name: "Website Bisnis & Company Profile",
    tagline: "Untuk UMKM & Jasa yang Ingin Tampil Profesional",
    price: "Mulai Rp 1,5 Jt",
    period: "Sekali Bayar (Estimasi)",
    popular: false,
    description:
      "Cocok untuk toko, klinik, konsultan, atau perusahaan yang membutuhkan profil online meyakinkan dan terhubung langsung ke WhatsApp.",
    features: [
      "Desain modern, rapi, dan responsif di HP & Laptop",
      "Hingga 5 halaman utama (Beranda, Layanan, Galeri, Tentang, Kontak)",
      "Tombol konsultasi langsung ke WhatsApp & Google Maps",
      "Gratis optimasi dasar agar mudah ditemukan di Google",
      "Setup domain, hosting/server & sertifikat SSL (HTTPS)",
      "Garansi perbaikan error 1 bulan + panduan edit konten",
    ],
    ctaText: "Tanya Paket Ini",
  },
  {
    id: "business-app",
    name: "Aplikasi Bisnis (POS / Pemesanan)",
    tagline: "Untuk Toko, Kafe, Restoran & Usaha Berkembang",
    price: "Mulai Rp 4,5 Jt",
    period: "Sesuai Kebutuhan Fitur",
    popular: true,
    description:
      "Pilihan terbaik bagi pemilik usaha yang ingin merapikan transaksi kasir, mengontrol stok barang, menerima order QR/online, dan melihat laporan laba-rugi.",
    features: [
      "Sistem kasir, manajemen stok, atau pemesanan pelanggan",
      "Dashboard pemilik usaha untuk pantau omzet & laporan harian",
      "Hak akses terpisah (Pemilik, Admin, Kasir/Staf)",
      "Cetak struk belanja atau kirim nota digital",
      "Konsultasi alur bisnis sebelum pengerjaan dimulai",
      "Garansi perbaikan bug 3 bulan + pelatihan tim/kasir",
    ],
    ctaText: "Konsultasi Paket Bisnis",
  },
  {
    id: "custom-system",
    name: "Sistem Kustom & Integrasi Penuh",
    tagline: "Untuk Perusahaan, Multi-Cabang & Instansi",
    price: "Custom",
    period: "Berdasarkan Ruang Lingkup",
    popular: false,
    description:
      "Dirancang khusus untuk kebutuhan operasional kompleks seperti multi-cabang, integrasi pembayaran QRIS otomatis, WhatsApp Gateway, atau sistem instansi.",
    features: [
      "Analisis alur kerja mendalam & perancangan sistem dari nol",
      "Integrasi Payment Gateway (QRIS/VA) & WhatsApp Otomatis",
      "Sinkronisasi antar-cabang atau koneksi API pihak ketiga",
      "Setup server VPS khusus, keamanan ekstra & backup rutin",
      "Demo progres berkala setiap minggu (sprint)",
      "Dokumentasi lengkap + opsi pemeliharaan jangka panjang",
    ],
    ctaText: "Diskusikan Kebutuhan",
  },
];

export const workflowSteps = [
  {
    step: "01",
    title: "Diskusi Kebutuhan Usaha",
    phase: "Konsultasi Gratis",
    description:
      "Kita berdiskusi santai mengenai masalah yang sedang dihadapi usaha Anda agar sistem yang dibuat benar-benar tepat sasaran.",
    deliverables: [
      "Pemetaan alur kerja bisnis Anda",
      "Daftar fitur yang paling dibutuhkan",
      "Estimasi biaya & waktu pengerjaan yang jelas",
    ],
  },
  {
    step: "02",
    title: "Perancangan Tampilan & Alur",
    phase: "Desain & Persetujuan",
    description:
      "Menyusun rancangan tampilan dan alur penggunaan aplikasi agar mudah dipakai oleh Anda maupun karyawan tanpa bingung.",
    deliverables: [
      "Gambaran alur data & hak akses pengguna",
      "Pratinjau desain tampilan yang nyaman di HP & PC",
      "Kesepakatan desain sebelum masuk tahap pembuatan",
    ],
  },
  {
    step: "03",
    title: "Pembuatan & Uji Coba Berkala",
    phase: "Pengerjaan Terpantau",
    description:
      "Sistem dibangun secara bertahap. Anda akan diberikan akses link uji coba untuk melihat dan mengetes progres secara langsung.",
    deliverables: [
      "Laporan perkembangan berkala setiap minggu",
      "Link demo privat untuk uji coba langsung oleh Anda",
      "Penyesuaian detail apabila ada masukan di tengah jalan",
    ],
  },
  {
    step: "04",
    title: "Peluncuran & Pengamanan",
    phase: "Siap Pakai (Live)",
    description:
      "Aplikasi dipasang ke domain dan server yang cepat serta aman, lengkap dengan pengujian menyeluruh sebelum dipakai operasional.",
    deliverables: [
      "Uji coba transaksi & keamanan data sebelum rilis",
      "Pemasangan ke domain resmi & server siap pakai",
      "Pengaturan backup data otomatis agar data usaha aman",
    ],
  },
  {
    step: "05",
    title: "Pelatihan & Garansi",
    phase: "Pendampingan",
    description:
      "Setelah sistem berjalan, Anda dan tim akan dipandu cara menggunakannya beserta garansi perbaikan jika ditemukan kendala.",
    deliverables: [
      "Panduan penggunaan tertulis / video untuk staf Anda",
      "Sesi pelatihan singkat penggunaan sistem",
      "Garansi perbaikan bug pasca-peluncuran",
    ],
  },
];

export const valuePropositions = [
  {
    title: "Komunikasi Langsung dengan Developer",
    description:
      "Anda berdiskusi langsung dengan orang yang membangun sistemnya—tanpa perantara sales—sehingga ide dan revisi cepat dipahami tanpa miskomunikasi.",
    tag: "Tanpa Perantara",
  },
  {
    title: "Solusi Disesuaikan Kebutuhan Bisnis",
    description:
      "Sistem dibuat mengikuti cara kerja usaha Anda yang sebenarnya, bukan memaksa tim Anda mengubah kebiasaan kerja demi mengikuti aplikasi kaku.",
    tag: "Fleksibel & Tepat Guna",
  },
  {
    title: "Progres Pengerjaan Dapat Dipantau",
    description:
      "Tidak ada cerita proyek menghilang tanpa kabar. Anda menerima update progres rutin serta link demo untuk melihat hasil kerja secara nyata.",
    tag: "Transparan",
  },
  {
    title: "Dokumentasi & Panduan Penggunaan",
    description:
      "Setiap sistem diserahkan bersama buku panduan praktis dan pendampingan agar Anda maupun karyawan baru dapat langsung mengoperasikannya dengan mudah.",
    tag: "Siap Pakai Tim",
  },
];
