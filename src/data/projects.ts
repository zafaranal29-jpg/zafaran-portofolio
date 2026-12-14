// Portfolio projects — content only. Normalized by `site.ts` into `S.projects`.
import type { RawProject } from './site';

export const rawProjects: RawProject[] = [
  {
    title: {
      en: "HZ Performance — Athlete Performance Management System",
      id: "HZ Performance — Sistem Manajemen Performa Atlet",
    },
    category: "Web App",
    best: true,
    description: {
      en: "A web-based platform to manage training programs, track athlete progress, and evaluate karate performance in a structured way. It integrates athlete and coach data management, training periodization, training modules, and analysis of physical and technical performance. An interactive dashboard lets coaches monitor performance indicators such as VO2 Max and Power Output, manage training schedules, prepare pre-competition programs, and generate evaluation reports as PDF.",
      id: "Platform berbasis web untuk mengelola program latihan, memantau perkembangan, dan mengevaluasi performa atlet karate secara terstruktur. Sistem ini mengintegrasikan manajemen data atlet dan pelatih, perencanaan periodisasi latihan, modul latihan, hingga analisis performa fisik dan teknik. Dilengkapi dashboard interaktif untuk memantau indikator performa seperti VO2 Max dan Power Output, mengelola agenda latihan, menyusun program pra-kompetisi, serta menghasilkan laporan evaluasi dalam format PDF.",
    },
    urlDirect: "https://hz-performance.site.je/",
    srcImage: "img/projects/hz-performance.webp",
    images: ["/img/projects/hz-performance.webp"],
    tags: {
      en: ["Laravel", "PHP", "MySQL", "Dashboard", "Athlete Management"],
      id: ["Laravel", "PHP", "MySQL", "Dashboard", "Manajemen Atlet"],
    },
    icons: ["Laravel", "PHP", "MySQL"],
  },
  {
    title: {
      en: "Warkop SDB — Digital Ordering Web App",
      id: "Warkop SDB — Aplikasi Pemesanan Digital",
    },
    category: "Web App",
    best: true,
    description: {
      en: "A web-based cashier and digital ordering app built to modernize how a traditional coffee shop operates. Customers order directly from their table without queuing, while the owner monitors every order via an admin panel. The UI uses a modern dark theme with bright accents, responsive and optimized for customers' phones.",
      id: "Aplikasi kasir dan pemesanan digital berbasis web untuk memodernisasi operasional warung kopi tradisional. Pelanggan dapat memesan langsung dari meja tanpa perlu mengantre, sementara pemilik memantau seluruh pesanan lewat panel admin. Antarmuka dirancang dengan tema gelap (dark mode) yang modern dengan aksen warna cerah, responsif dan dioptimalkan untuk perangkat mobile pelanggan.",
    },
    urlDirect: "https://warkopsdb.site.je/",
    srcImage: "img/projects/warkop-sdb.webp",
    images: ["/img/projects/warkop-sdb.webp"],
    tags: {
      en: ["Laravel", "PHP", "MySQL", "POS", "QR Code"],
      id: ["Laravel", "PHP", "MySQL", "Kasir", "QR Code"],
    },
    icons: ["Laravel", "PHP", "MySQL"],
  },
  {
    title: {
      en: "ZeeBooth — In-Browser Photo Booth",
      id: "ZeeBooth — Photo Booth Online di Browser",
    },
    category: "Web App",
    best: true,
    description: {
      en: "A browser-based photo booth that needs no install — pick 1 to 4 poses, apply a live face filter, let the camera fire automatically, then choose a frame, add a caption, and finish with a photo effect. Built with Laravel and plain JavaScript: 71 procedural frames, 65 photo effects, 7 face filters, and 7 flash palettes, with the strip composited client-side on Canvas over WebRTC. Includes a gallery, share links, a demo mode, per-user storage quotas, and an installable PWA.",
      id: "Photo booth berbasis browser yang tidak perlu instalasi — pilih 1 sampai 4 pose, pakai filter wajah real-time, kamera menjepret otomatis, lalu tentukan frame, caption, dan efek foto. Dibangun dengan Laravel dan JavaScript tanpa framework: 71 frame prosedural, 65 efek foto, 7 filter wajah, dan 7 palet flash, dengan strip digambar di sisi klien memakai Canvas dan WebRTC. Dilengkapi galeri, tautan berbagi, mode demo, kuota penyimpanan per pengguna, serta PWA yang bisa dipasang di ponsel.",
    },
    urlDirect: "https://zeebooth.site.je/",
    srcImage: "img/projects/zeebooth.webp",
    images: ["/img/projects/zeebooth.webp"],
    tags: {
      en: ["Laravel", "PHP", "MySQL", "Photo Booth", "PWA"],
      id: ["Laravel", "PHP", "MySQL", "Photo Booth", "PWA"],
    },
    icons: ["Laravel", "PHP", "MySQL"],
  },
];
