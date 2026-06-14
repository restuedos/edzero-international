import type {
  ArticleItem,
  BannerItem,
  GlobalSettings,
  PartnerItem,
  ProgramItem,
  TeamItem,
  TestimonialItem,
} from "@/types";

export const fallbackSettings: GlobalSettings = {
  companyName: "LPK IJEF CORP",
  companyDescription:
    "Lembaga resmi pelatihan bahasa & budaya Jepang sekaligus pengiriman tenaga kerja, mahasiswa, dan profesional ke Jepang. Bridging Indonesia to Japan – Training • Study • Career.",
  serviceLineupDescription:
    "Solusi terintegrasi dari pelatihan bahasa hingga penempatan kerja di Jepang.",
  visionText:
    "Menjadi lembaga pelatihan & pengiriman tenaga kerja profesional terbaik di Indonesia yang diakui secara global.",
  missionItems: [
    { text: "Pelatihan bahasa & budaya Jepang berstandar internasional" },
    { text: "Akses pendidikan & karier global" },
    { text: "Mitra strategis pemerintah & perusahaan Jepang" },
    { text: "Pendampingan jangka panjang bagi alumni" },
  ],
  whyIjefDescription:
    "Legalitas resmi, program unik, dan pendampingan menyeluruh dari seleksi hingga alumni di Jepang.",
  joinUsTitle: "Gabung bersama IJEF",
  joinUsSubtitle: "Wujudkan karier global Anda bersama ribuan alumni IJEF di Jepang.",
  address:
    "Jl. Raya Padalarang Cisarua KM 2.5 No.5, Kampung Babakan Cinta RT.002 RW.004 Pasirhalang, Cisarua, Bandung Barat, Jawa Barat 40551",
  phone: "+62 821-2998-5660",
  email: "info@ijefcorp.com",
  whatsapp: "+6282129985660",
};

export const fallbackBanners: BannerItem[] = [
  {
    id: 1,
    documentId: "banner-1",
    title: "Bridging Indonesia to Japan",
    subtitle:
      "Pelatihan bahasa & budaya Jepang, study abroad, dan penempatan kerja profesional.",
    buttonLabel: "Lihat Program",
    buttonLink: "/#program",
    isActive: true,
    displayOrder: 1,
  },
];

export const fallbackPrograms: ProgramItem[] = [
  {
    id: 1,
    documentId: "program-1",
    title: "Tokutei Ginou (SSW)",
    slug: "tokutei-ginou",
    excerpt: "Program pekerja migran dengan gaji kompetitif dan dukungan lengkap di Jepang.",
    category: "Tokutei Ginou",
    isFeatured: true,
    displayOrder: 1,
  },
  {
    id: 2,
    documentId: "program-2",
    title: "Engineering",
    slug: "engineering",
    excerpt: "Karier engineering dengan prospek jangka panjang dan dukungan keluarga.",
    category: "Engineering",
    isFeatured: true,
    displayOrder: 2,
  },
  {
    id: 3,
    documentId: "program-3",
    title: "Pemagangan",
    slug: "pemagangan",
    excerpt: "Program magang 技能実習 dengan pelatihan bahasa dan budaya Jepang.",
    category: "Pemagangan",
    isFeatured: true,
    displayOrder: 3,
  },
  {
    id: 4,
    documentId: "program-4",
    title: "Study Abroad",
    slug: "study-abroad",
    excerpt: "Kuliah di Jepang dengan kesempatan kerja paruh waktu dan karier global.",
    category: "Study Abroad",
    isFeatured: true,
    displayOrder: 4,
  },
  {
    id: 5,
    documentId: "program-5",
    title: "Kerja + Kuliah D3 Sastra Jepang",
    slug: "kerja-kuliah-d3-sastra-jepang",
    excerpt: "Program unggulan IJEF: bekerja di Jepang sambil menempuh D3 Sastra Jepang.",
    category: "Kerja + Kuliah D3",
    isFeatured: true,
    displayOrder: 5,
  },
];

export const fallbackArticles: ArticleItem[] = [
  {
    id: 1,
    documentId: "article-1",
    title: "Tips Sukses Bekerja di Jepang",
    slug: "tips-sukses-bekerja-di-jepang",
    excerpt: "Persiapan bahasa, budaya, dan mental yang perlu dipahami calon peserta.",
    category: "Tips",
    author: "IJEF Editorial",
    publishedAt: new Date().toISOString(),
    isFeatured: true,
  },
  {
    id: 2,
    documentId: "article-2",
    title: "Alur Program Tokutei Ginou IJEF",
    slug: "alur-program-tokutei-ginou",
    excerpt: "Dari pendaftaran hingga keberangkatan ke Jepang.",
    category: "Program",
    author: "IJEF Editorial",
    publishedAt: new Date().toISOString(),
    isFeatured: false,
  },
];

export const fallbackPartners: PartnerItem[] = [
  {
    id: 1,
    documentId: "partner-1",
    name: "Fuji Language School",
    description: "Mitra pendidikan bahasa Jepang.",
    displayOrder: 1,
  },
  {
    id: 2,
    documentId: "partner-2",
    name: "Human Life Care, Co., Ltd",
    description: "Mitra perusahaan Jepang.",
    displayOrder: 2,
  },
  {
    id: 3,
    documentId: "partner-3",
    name: "Kibi Okayama University",
    description: "Mitra universitas di Jepang.",
    displayOrder: 3,
  },
];

export const fallbackTestimonials: TestimonialItem[] = [
  {
    id: 1,
    documentId: "testimonial-1",
    name: "Mitra Perusahaan Jepang",
    company: "Partner TSK",
    content:
      "Kami puas dengan kualitas peserta IJEF dari segi attitude, bahasa Jepang, dan skill kerja.",
    displayOrder: 1,
  },
  {
    id: 2,
    documentId: "testimonial-2",
    name: "Supervisor Jepang",
    company: "Perusahaan Mitra",
    content:
      "Peserta IJEF memiliki sikap yang baik dan cepat beradaptasi di lingkungan kerja Jepang.",
    displayOrder: 2,
  },
];

export const fallbackTeams: TeamItem[] = [
  {
    id: 1,
    documentId: "team-1",
    name: "Mahpudin, AM.d",
    position: "President Director",
    department: "Founder",
    country: "Indonesia",
    displayOrder: 1,
  },
  {
    id: 2,
    documentId: "team-2",
    name: "Budi Cahyo Utomo, AM.d",
    position: "Operational Director",
    department: "Founder",
    country: "Indonesia",
    displayOrder: 2,
  },
  {
    id: 3,
    documentId: "team-3",
    name: "Misriana, SH",
    position: "Chief Finance Officer",
    department: "Founder",
    country: "Indonesia",
    displayOrder: 3,
  },
  {
    id: 4,
    documentId: "team-4",
    name: "Kodama Yuki",
    position: "Brand Ambassador of IJEF CORP",
    department: "Japan Team",
    country: "Japan",
    displayOrder: 4,
  },
  {
    id: 5,
    documentId: "team-5",
    name: "Kokubo Yukako",
    position: "IJEF CORP Japan Director",
    department: "Japan Team",
    country: "Japan",
    displayOrder: 5,
  },
];

export const statistics = [
  { label: "Tahun Pengalaman", value: "10+" },
  { label: "Alumni di Jepang", value: "500+" },
  { label: "Mitra Jepang", value: "20+" },
  { label: "Program Unggulan", value: "5" },
];

export const whyJapanPoints = [
  "Kekurangan tenaga kerja — peluang besar untuk Indonesia",
  "Gaji stabil & kualitas hidup tinggi",
  "Negara indah dengan jutaan budaya untuk dijelajahi",
];

export const whyIjefPoints = [
  "Legalitas resmi — Disnaker & P3MI",
  "Program unik — Kerja + Kuliah D3 Sastra Jepang",
  "Jaringan global mitra perusahaan & universitas Jepang",
  "Staf pengajar profesional bersertifikasi resmi",
  "Jaminan keberangkatan dengan job order resmi",
  "Pendampingan penuh dari seleksi hingga monitoring di Jepang",
  "Skema pembayaran fleksibel termasuk cicilan & dana talang",
];

export const journeySteps = [
  {
    step: "01",
    label: "Pelatihan",
    title: "Belajar",
    description: "Bahasa & budaya Jepang dari nol hingga siap kerja.",
  },
  {
    step: "02",
    label: "Seleksi",
    title: "Tahu",
    description: "Job matching dan wawancara dengan perusahaan mitra Jepang.",
  },
  {
    step: "03",
    label: "Penempatan",
    title: "Bekerja",
    description: "Keberangkatan resmi dengan job order dan pendampingan dokumen.",
  },
  {
    step: "04",
    label: "Dukungan",
    title: "Tinggal",
    description: "Life support dan adaptasi kehidupan di Jepang.",
  },
  {
    step: "05",
    label: "Alumni",
    title: "Sukses",
    description: "Monitoring jangka panjang dan pengembangan karier alumni.",
  },
];

export const services = [
  {
    title: "Pelatihan Bahasa & Budaya Jepang",
    description: "Pelatihan dari nol hingga siap kerja dan kuliah di Jepang.",
  },
  {
    title: "Job Matching",
    description: "Pencocokan kandidat dengan perusahaan mitra di Jepang.",
  },
  {
    title: "Penempatan Kerja Jepang",
    description: "Pendampingan proses seleksi, pelatihan, hingga keberangkatan.",
  },
];
