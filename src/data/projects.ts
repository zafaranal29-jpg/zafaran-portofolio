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
      en: "Platform berbasis web untuk mengelola program latihan, memantau perkembangan, dan mengevaluasi performa atlet karate secara terstruktur. Sistem ini mengintegrasikan manajemen data atlet dan pelatih, perencanaan periodisasi latihan, modul latihan, hingga analisis performa fisik dan teknik. Dilengkapi dashboard interaktif untuk memantau indikator performa seperti VO2 Max dan Power Output, mengelola agenda latihan, menyusun program pra-kompetisi, serta menghasilkan laporan evaluasi dalam format PDF.",
      id: "Platform berbasis web untuk mengelola program latihan, memantau perkembangan, dan mengevaluasi performa atlet karate secara terstruktur. Sistem ini mengintegrasikan manajemen data atlet dan pelatih, perencanaan periodisasi latihan, modul latihan, hingga analisis performa fisik dan teknik. Dilengkapi dashboard interaktif untuk memantau indikator performa seperti VO2 Max dan Power Output, mengelola agenda latihan, menyusun program pra-kompetisi, serta menghasilkan laporan evaluasi dalam format PDF.",
    },
    urlDirect: "https://hz-performance.site.je/",
    srcImage: "img/projects/hz-performance.webp",
    images: ["/img/projects/hz-performance.webp"],
    tags: {
      en: ["Laravel", "PHP", "MySQL", "Dashboard", "Manajemen Atlet"],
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
      en: "Aplikasi kasir dan pemesanan digital berbasis web untuk memodernisasi operasional warung kopi tradisional. Pelanggan dapat memesan langsung dari meja tanpa perlu mengantre, sementara pemilik memantau seluruh pesanan lewat panel admin. Antarmuka dirancang dengan tema gelap (dark mode) yang modern dengan aksen warna cerah, responsif dan dioptimalkan untuk perangkat mobile pelanggan.",
      id: "Aplikasi kasir dan pemesanan digital berbasis web untuk memodernisasi operasional warung kopi tradisional. Pelanggan dapat memesan langsung dari meja tanpa perlu mengantre, sementara pemilik memantau seluruh pesanan lewat panel admin. Antarmuka dirancang dengan tema gelap (dark mode) yang modern dengan aksen warna cerah, responsif dan dioptimalkan untuk perangkat mobile pelanggan.",
    },
    urlDirect: "https://github.com/bintangssaputra20-hue/PROJECT_WARKOP_SDB",
    srcImage: "img/projects/warkop-sdb.webp",
    images: ["/img/projects/warkop-sdb.webp"],
    tags: {
      en: ["Laravel", "PHP", "MySQL", "Kasir", "QR Code"],
      id: ["Laravel", "PHP", "MySQL", "Kasir", "QR Code"],
    },
    icons: ["Laravel", "PHP", "MySQL"],
  },
];
