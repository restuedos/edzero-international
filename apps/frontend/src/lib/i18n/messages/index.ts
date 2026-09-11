import { DEFAULT_LOCALE } from "../config";

export type Messages = {
  nav: {
    home: string;
    about: string;
    program: string;
    services: string;
    partners: string;
    news: string;
    contact: string;
    cta: string;
  };
  footer: {
    navigation: string;
    contact: string;
    tagline: string;
    taglineBody: string;
    copyright: string;
    whatsapp: string;
  };
  common: {
    learnMore: string;
    readMore: string;
    viewAll: string;
    close: string;
    search: string;
    backToNews: string;
    editorial: string;
    visitWebsite: string;
    scroll: string;
    phone: string;
    email: string;
    selectLanguage: string;
    toggleMenu: string;
    previous: string;
    next: string;
    goToSlide: string;
    defaultBannerLabel: string;
  };
  preview: {
    modeLabel: string;
    description: string;
    exit: string;
    articleUnavailable: string;
    articleNotFound: string;
    tokenMissing: string;
    navDisabled: string;
  };
  notFound: {
    title: string;
    description: string;
    backHome: string;
  };
  home: {
    hero: {
      brand: string;
      defaultTitle: string;
      defaultSubtitle: string;
      defaultButton: string;
      contactButton: string;
      programLineup: string;
      viewAllPrograms: string;
      tags: string[];
    };
    about: {
      eyebrow: string;
      title: string;
      titleAccent: string;
      vision: string;
      mission: string;
      visionText: string;
      missionItems: string[];
    };
    journey: {
      eyebrow: string;
      title: string;
      titleAccent: string;
      steps: Array<{
        step: string;
        label: string;
        title: string;
        description: string;
        detailTitle?: string;
        detailBody?: string;
      }>;
      clickHint: string;
    };
    whyJapan: {
      eyebrow: string;
      title: string;
      points: string[];
    };
    whyEdzero: {
      eyebrow: string;
      title: string;
      description: string;
      points: string[];
    };
    programs: {
      eyebrow: string;
      title: string;
      titleAccent: string;
      description: string;
      viewDetail: string;
    };
    stats: {
      eyebrow: string;
      title: string;
      items: Array<{ value: string; label: string }>;
    };
    partners: {
      eyebrow: string;
      title: string;
      viewAll: string;
    };
    testimonials: {
      eyebrow: string;
      title: string;
    };
    news: {
      eyebrow: string;
      title: string;
      description: string;
      viewAll: string;
    };
    joinUs: {
      eyebrow: string;
      title: string;
      subtitle: string;
      ctas: Array<{ label: string; href: string }>;
      fallbackSlides: Array<{ title: string }>;
    };
    cta: {
      eyebrow: string;
      title: string;
      description: string;
      consult: string;
      explore: string;
    };
  };
  about: {
    eyebrow: string;
    title: string;
    vision: string;
    mission: string;
    visionText: string;
    missionItems: string[];
    founderEyebrow: string;
    founderTitle: string;
    indonesiaEyebrow: string;
    indonesiaTitle: string;
    japanEyebrow: string;
    japanTitle: string;
  };
  services: {
    eyebrow: string;
    title: string;
    description: string;
    items: Array<{ title: string; description: string }>;
  };
  partners: {
    eyebrow: string;
    title: string;
    description: string;
  };
  news: {
    eyebrow: string;
    title: string;
    description: string;
    searchPlaceholder: string;
    categoryLabel: string;
    allCategories: string;
    localeFallback: string;
    categoryLabels: Record<
      "blog" | "pengumuman" | "program" | "kegiatan" | "tips",
      string
    >;
  };
  contact: {
    eyebrow: string;
    title: string;
    description: string;
    infoTitle: string;
    formTitle: string;
    mapsPlaceholder: string;
    form: {
      name: string;
      email: string;
      phone: string;
      subject: string;
      message: string;
      submit: string;
      submitting: string;
    };
    validation: {
      invalid: string;
      nameMin: string;
      nameMax: string;
      email: string;
      emailMax: string;
      subjectMin: string;
      subjectMax: string;
      messageMin: string;
      messageMax: string;
      rateLimited: string;
      submitFailed: string;
      submitSuccess: string;
      botDetected: string;
      captchaRequired: string;
    };
  };
  program: {
    consult: string;
    noContent: string;
    backToPrograms: string;
  };
  fallback: {
    companyDescription: string;
    banner: { title: string; subtitle: string; buttonLabel: string };
    programs: Array<{ title: string; excerpt: string; category: string; slug: string }>;
    articles: Array<{
      title: string;
      excerpt: string;
      category: string;
      slug: string;
    }>;
    partners: Array<{ name: string; description: string }>;
    testimonials: Array<{ name: string; company: string; content: string }>;
    teams: Array<{
      name: string;
      position: string;
      department: string;
      country: string;
    }>;
  };
};

export const idMessages: Messages = {
  nav: {
    home: "Beranda",
    about: "Tentang Kami",
    program: "Program",
    services: "Layanan",
    partners: "Mitra",
    news: "Berita",
    contact: "Kontak",
    cta: "Konsultasi Gratis",
  },
  footer: {
    navigation: "Navigasi",
    contact: "Kontak",
    tagline: "Tagline",
    taglineBody: "Bangun masa depan global, mulai dari hari ini.",
    copyright: "EDZero International",
    whatsapp: "WhatsApp",
  },
  common: {
    learnMore: "Pelajari lebih lanjut",
    readMore: "Baca selengkapnya",
    viewAll: "Lihat semua",
    close: "Tutup",
    search: "Cari",
    backToNews: "Kembali ke Berita",
    editorial: "Redaksi EDZero",
    visitWebsite: "Kunjungi Website",
    scroll: "Scroll",
    phone: "Telepon",
    email: "Email",
    selectLanguage: "Pilih bahasa",
    toggleMenu: "Buka/tutup menu",
    previous: "Sebelumnya",
    next: "Berikutnya",
    goToSlide: "Buka slide {index}",
    defaultBannerLabel: "Banner EDZero",
  },
  preview: {
    modeLabel: "Mode pratinjau.",
    description: "Anda melihat versi draft artikel ini. Navigasi situs dinonaktifkan.",
    exit: "Keluar pratinjau",
    articleUnavailable: "Pratinjau artikel tidak tersedia",
    articleNotFound:
      "Artikel draft tidak ditemukan. Pastikan slug benar dan artikel masih dalam status draf.",
    tokenMissing:
      "Pratinjau memerlukan STRAPI_API_TOKEN di server frontend. Hubungi administrator.",
    navDisabled: "Navigasi dinonaktifkan saat pratinjau",
  },
  notFound: {
    title: "Halaman Tidak Ditemukan",
    description: "Konten yang Anda cari tidak tersedia.",
    backHome: "Kembali ke Beranda",
  },
  home: {
    hero: {
      brand: "EDZero International",
      defaultTitle: "Dari Nol ke Karier Global",
      defaultSubtitle:
        "Pelatihan bahasa & budaya Jepang, study abroad, dan penempatan kerja profesional.",
      defaultButton: "Lihat Program",
      contactButton: "Hubungi Kami",
      programLineup: "Program Lineup",
      viewAllPrograms: "Lihat semua program →",
      tags: ["Training", "Study", "Career"],
    },
    about: {
      eyebrow: "Tentang EDZero",
      title: "Tentang",
      titleAccent: "EDZero International",
      vision: "Visi",
      mission: "Misi",
      visionText:
        "Menjadi lembaga pelatihan & pengiriman tenaga kerja profesional terbaik di Indonesia yang diakui secara global.",
      missionItems: [
        "Pelatihan bahasa & budaya Jepang berstandar internasional",
        "Akses pendidikan & karier global",
        "Mitra strategis pemerintah & perusahaan Jepang",
        "Pendampingan jangka panjang bagi alumni",
      ],
    },
    journey: {
      eyebrow: "Service Lineup",
      title: "Dukungan total dari pelatihan",
      titleAccent: "hingga sukses di Jepang",
      clickHint: "Klik setiap langkah untuk melihat detail layanan EDZero.",
      steps: [
        {
          step: "01",
          label: "Pelatihan",
          title: "Belajar",
          description: "Bahasa & budaya Jepang dari nol hingga siap kerja.",
          detailTitle: "Pelatihan Bahasa & Budaya Jepang",
          detailBody:
            "Program pelatihan bahasa Jepang dari level dasar hingga siap kerja dan kuliah. Materi budaya, etika kerja, dan simulasi kehidupan di Jepang disertakan dalam kurikulum EDZero.",
        },
        {
          step: "02",
          label: "Seleksi",
          title: "Tahu",
          description: "Job matching dan wawancara dengan perusahaan mitra Jepang.",
          detailTitle: "Seleksi & Job Matching",
          detailBody:
            "Tim EDZero mencocokkan kandidat dengan perusahaan mitra di Jepang melalui proses seleksi, wawancara, dan persiapan dokumen yang terstruktur.",
        },
        {
          step: "03",
          label: "Penempatan",
          title: "Bekerja",
          description: "Keberangkatan resmi dengan job order dan pendampingan dokumen.",
          detailTitle: "Penempatan Kerja Resmi",
          detailBody:
            "Pendampingan keberangkatan resmi dengan job order, visa, dan koordinasi dengan perusahaan Jepang hingga peserta tiba di lokasi kerja.",
        },
        {
          step: "04",
          label: "Dukungan",
          title: "Tinggal",
          description: "Life support dan adaptasi kehidupan di Jepang.",
          detailTitle: "Life Support di Jepang",
          detailBody:
            "Dukungan adaptasi kehidupan di Jepang termasuk orientasi tempat tinggal, budaya kerja, dan konsultasi saat dibutuhkan.",
        },
        {
          step: "05",
          label: "Alumni",
          title: "Sukses",
          description: "Monitoring jangka panjang dan pengembangan karier alumni.",
          detailTitle: "Program Alumni EDZero",
          detailBody:
            "Monitoring jangka panjang dan pengembangan karier alumni di Jepang, termasuk konsultasi lanjutan dan peluang upskilling.",
        },
      ],
    },
    whyJapan: {
      eyebrow: "Why Japan",
      title: "Kenapa Harus Jepang?",
      points: [
        "Kekurangan tenaga kerja — peluang besar untuk Indonesia",
        "Gaji stabil & kualitas hidup tinggi",
        "Negara indah dengan jutaan budaya untuk dijelajahi",
      ],
    },
    whyEdzero: {
      eyebrow: "Why EDZero",
      title: "Mengapa Memilih EDZero?",
      description:
        "Legalitas resmi, program unik, dan pendampingan menyeluruh dari seleksi hingga alumni di Jepang.",
      points: [
        "Legalitas resmi — Disnaker & P3MI",
        "Program unik — Kerja + Kuliah D3 Sastra Jepang",
        "Jaringan global mitra perusahaan & universitas Jepang",
        "Staf pengajar profesional bersertifikasi resmi",
        "Jaminan keberangkatan dengan job order resmi",
        "Pendampingan penuh dari seleksi hingga monitoring di Jepang",
        "Skema pembayaran fleksibel termasuk cicilan & dana talang",
      ],
    },
    programs: {
      eyebrow: "Program",
      title: "Program Unggulan",
      titleAccent: "EDZero International",
      description:
        "Program pelatihan dan penempatan yang disesuaikan dengan kebutuhan karier dan pendidikan di Jepang.",
      viewDetail: "Lihat Detail",
    },
    stats: {
      eyebrow: "Achievement",
      title: "EDZero dalam Angka",
      items: [
        { value: "10+", label: "Tahun Pengalaman" },
        { value: "500+", label: "Alumni di Jepang" },
        { value: "20+", label: "Mitra Jepang" },
        { value: "5", label: "Program Unggulan" },
      ],
    },
    partners: {
      eyebrow: "Mitra",
      title: "Partner Showcase",
      viewAll: "Lihat semua mitra",
    },
    testimonials: {
      eyebrow: "Testimoni",
      title: "Apa Kata Mitra & Peserta",
    },
    news: {
      eyebrow: "News",
      title: "Berita Unggulan",
      description:
        "Update dan insight terpilih seputar program, kegiatan, dan peluang di Jepang.",
      viewAll: "Lihat semua",
    },
    joinUs: {
      eyebrow: "Join Us",
      title: "Gabung bersama kami",
      subtitle: "Pembangunan bangsa dimulai dengan pembangunan manusia.",
      ctas: [
        { label: "Fresh Graduate", href: "/contact" },
        { label: "Profesional", href: "/contact" },
      ],
      fallbackSlides: [
        { title: "Program Tokutei Ginou" },
        { title: "Study Abroad Japan" },
        { title: "Engineering Career Path" },
      ],
    },
    cta: {
      eyebrow: "Contact",
      title: "Bangun masa depan global, mulai dari hari ini!",
      description: "Konsultasikan rencana kerja, kuliah, atau magang di Jepang bersama tim EDZero.",
      consult: "Konsultasi Gratis",
      explore: "Jelajahi Program",
    },
  },
  about: {
    eyebrow: "About Us",
    title: "Profil Perusahaan",
    vision: "Visi",
    mission: "Misi",
    visionText:
      "Menjadi lembaga pelatihan & pengiriman tenaga kerja profesional terbaik di Indonesia yang diakui di tingkat global.",
    missionItems: [
      "Memberikan pelatihan bahasa & budaya Jepang berstandar internasional.",
      "Menyediakan akses pendidikan & karier global.",
      "Menjadi mitra strategis bagi pemerintah & perusahaan Jepang.",
      "Memberikan pendampingan jangka panjang bagi alumni.",
    ],
    founderEyebrow: "Founder",
    founderTitle: "Meet Our Founder",
    indonesiaEyebrow: "Indonesia Team",
    indonesiaTitle: "Our Indonesia Team",
    japanEyebrow: "Japan Team",
    japanTitle: "Our Japanese Team",
  },
  services: {
    eyebrow: "Services",
    title: "Layanan EDZero",
    description: "Solusi terintegrasi dari pelatihan bahasa hingga penempatan kerja di Jepang.",
    items: [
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
    ],
  },
  partners: {
    eyebrow: "Partners",
    title: "Mitra EDZero",
    description: "Jaringan perusahaan, universitas, dan institusi pendidikan di Indonesia dan Jepang.",
  },
  news: {
    eyebrow: "News",
    title: "Berita & Artikel",
    description: "Update program, kegiatan, dan informasi resmi dari EDZero International.",
    searchPlaceholder: "Cari berita...",
    categoryLabel: "Kategori",
    allCategories: "Semua",
    localeFallback:
      "Artikel ini belum tersedia dalam bahasa pilihan Anda. Menampilkan versi {language}.",
    categoryLabels: {
      blog: "Blog",
      pengumuman: "Pengumuman",
      program: "Program",
      kegiatan: "Kegiatan",
      tips: "Tips",
    },
  },
  contact: {
    eyebrow: "Contact",
    title: "Hubungi Kami",
    description: "Konsultasikan program kerja, kuliah, atau magang di Jepang bersama tim EDZero.",
    infoTitle: "Informasi Kontak",
    formTitle: "Formulir Kontak",
    mapsPlaceholder: "Google Maps embed dapat dikonfigurasi melalui Strapi CMS.",
    form: {
      name: "Nama lengkap",
      email: "Email",
      phone: "Nomor WhatsApp",
      subject: "Subjek",
      message: "Pesan Anda",
      submit: "Kirim Pesan",
      submitting: "Mengirim...",
    },
    validation: {
      invalid: "Data formulir tidak valid.",
      nameMin: "Nama minimal 2 karakter.",
      nameMax: "Nama terlalu panjang.",
      email: "Email tidak valid.",
      emailMax: "Email terlalu panjang.",
      subjectMin: "Subjek minimal 3 karakter.",
      subjectMax: "Subjek terlalu panjang.",
      messageMin: "Pesan minimal 10 karakter.",
      messageMax: "Pesan terlalu panjang.",
      rateLimited: "Terlalu banyak percobaan. Silakan coba lagi dalam 1 menit.",
      submitFailed: "Gagal menyimpan pesan. Silakan coba lagi atau hubungi kami langsung.",
      submitSuccess: "Terima kasih! Pesan Anda telah diterima. Tim EDZero akan menghubungi Anda segera.",
      botDetected: "Pengiriman formulir ditolak.",
      captchaRequired: "Verifikasi CAPTCHA diperlukan. Silakan coba lagi.",
    },
  },
  program: {
    consult: "Konsultasi Program",
    noContent: "Hubungi tim EDZero untuk informasi lengkap mengenai program",
    backToPrograms: "Kembali ke Program",
  },
  fallback: {
    companyDescription:
      "LPK resmi untuk pelatihan bahasa & budaya Jepang serta penyaluran tenaga kerja, mahasiswa, dan profesional ke Jepang. Dari Nol ke Karier Global – Training • Study • Career.",
    banner: {
      title: "Dari Nol ke Karier Global",
      subtitle:
        "Pelatihan bahasa & budaya Jepang, study abroad, dan penempatan kerja profesional.",
      buttonLabel: "Lihat Program",
    },
    programs: [
      {
        title: "Tokutei Ginou (SSW)",
        slug: "tokutei-ginou",
        excerpt: "Program pekerja migran dengan gaji kompetitif dan dukungan lengkap di Jepang.",
        category: "Tokutei Ginou",
      },
      {
        title: "Engineering",
        slug: "engineering",
        excerpt: "Karier engineering dengan prospek jangka panjang dan dukungan keluarga.",
        category: "Engineering",
      },
      {
        title: "Pemagangan",
        slug: "pemagangan",
        excerpt: "Program magang 技能実習 dengan pelatihan bahasa dan budaya Jepang.",
        category: "Pemagangan",
      },
      {
        title: "Study Abroad",
        slug: "study-abroad",
        excerpt: "Kuliah di Jepang dengan kesempatan kerja paruh waktu dan karier global.",
        category: "Study Abroad",
      },
      {
        title: "Kerja + Kuliah D3 Sastra Jepang",
        slug: "kerja-kuliah-d3-sastra-jepang",
        excerpt: "Program unggulan EDZero: bekerja di Jepang sambil menempuh D3 Sastra Jepang.",
        category: "Kerja + Kuliah D3",
      },
    ],
    articles: [
      {
        title: "Tips Sukses Bekerja di Jepang",
        slug: "tips-sukses-bekerja-di-jepang",
        excerpt: "Persiapan bahasa, budaya, dan mental yang perlu dipahami calon peserta.",
        category: "tips",
      },
      {
        title: "Alur Program Tokutei Ginou EDZero",
        slug: "alur-program-tokutei-ginou",
        excerpt: "Dari pendaftaran hingga keberangkatan ke Jepang.",
        category: "program",
      },
      {
        title: "Kenapa Memilih Jepang untuk Karier Global?",
        slug: "kenapa-memilih-jepang",
        excerpt:
          "Peluang kerja besar, gaji stabil, dan pengalaman hidup di negara dengan budaya yang kaya.",
        category: "blog",
      },
    ],
    partners: [
      { name: "Fuji Language School", description: "Mitra pendidikan bahasa Jepang." },
      { name: "Human Life Care, Co., Ltd", description: "Mitra perusahaan Jepang." },
      { name: "Kibi Okayama University", description: "Mitra universitas di Jepang." },
    ],
    testimonials: [
      {
        name: "Mitra Perusahaan Jepang",
        company: "Partner TSK",
        content:
          "Kami puas dengan kualitas peserta EDZero dari segi attitude, bahasa Jepang, dan skill kerja.",
      },
      {
        name: "Supervisor Jepang",
        company: "Perusahaan Mitra",
        content:
          "Peserta EDZero memiliki sikap yang baik dan cepat beradaptasi di lingkungan kerja Jepang.",
      },
    ],
    teams: [
      {
        name: "Mahpudin, AM.d",
        position: "President Director",
        department: "Founder",
        country: "Indonesia",
      },
      {
        name: "Budi Cahyo Utomo, AM.d",
        position: "Operational Director",
        department: "Founder",
        country: "Indonesia",
      },
      {
        name: "Misriana, SH",
        position: "Chief Finance Officer",
        department: "Founder",
        country: "Indonesia",
      },
      {
        name: "Kodama Yuki",
        position: "Brand Ambassador of EDZero International",
        department: "Japan Team",
        country: "Japan",
      },
      {
        name: "Kokubo Yukako",
        position: "EDZero International Japan Director",
        department: "Japan Team",
        country: "Japan",
      },
    ],
  },
};

export const enMessages: Messages = {
  nav: {
    home: "Home",
    about: "About Us",
    program: "Programs",
    services: "Services",
    partners: "Partners",
    news: "News",
    contact: "Contact",
    cta: "Free Consultation",
  },
  footer: {
    navigation: "Navigation",
    contact: "Contact",
    tagline: "Tagline",
    taglineBody: "Build your global future, starting today.",
    copyright: "EDZero International",
    whatsapp: "WhatsApp",
  },
  common: {
    learnMore: "Learn more",
    readMore: "Read more",
    viewAll: "View all",
    close: "Close",
    search: "Search",
    backToNews: "Back to News",
    editorial: "EDZero Editorial",
    visitWebsite: "Visit Website",
    scroll: "Scroll",
    phone: "Phone",
    email: "Email",
    selectLanguage: "Select language",
    toggleMenu: "Toggle menu",
    previous: "Previous",
    next: "Next",
    goToSlide: "Go to slide {index}",
    defaultBannerLabel: "EDZero banner",
  },
  preview: {
    modeLabel: "Preview mode.",
    description: "You are viewing a draft version of this article. Site navigation is disabled.",
    exit: "Exit preview",
    articleUnavailable: "Article preview unavailable",
    articleNotFound:
      "Draft article not found. Check the slug and ensure the article is still a draft.",
    tokenMissing:
      "Preview requires STRAPI_API_TOKEN on the frontend server. Contact your administrator.",
    navDisabled: "Navigation is disabled in preview mode",
  },
  notFound: {
    title: "Page Not Found",
    description: "The content you are looking for is not available.",
    backHome: "Back to Home",
  },
  home: {
    hero: {
      brand: "EDZero International",
      defaultTitle: "From Zero to Global Career",
      defaultSubtitle:
        "Japanese language & culture training, study abroad, and professional job placement.",
      defaultButton: "View Programs",
      contactButton: "Contact Us",
      programLineup: "Program Lineup",
      viewAllPrograms: "View all programs →",
      tags: ["Training", "Study", "Career"],
    },
    about: {
      eyebrow: "About EDZero",
      title: "About",
      titleAccent: "EDZero International",
      vision: "Vision",
      mission: "Mission",
      visionText:
        "To become Indonesia's best professional training and workforce placement institution recognized globally.",
      missionItems: [
        "International-standard Japanese language & culture training",
        "Access to global education & careers",
        "Strategic partnerships with government & Japanese companies",
        "Long-term alumni support",
      ],
    },
    journey: {
      eyebrow: "Service Lineup",
      title: "Total support from training",
      titleAccent: "to success in Japan",
      clickHint: "Click each step to see EDZero service details.",
      steps: [
        {
          step: "01",
          label: "Training",
          title: "Learn",
          description: "Japanese language & culture from zero to job-ready.",
        },
        {
          step: "02",
          label: "Selection",
          title: "Know",
          description: "Job matching and interviews with partner companies in Japan.",
        },
        {
          step: "03",
          label: "Placement",
          title: "Work",
          description: "Official departure with job orders and document support.",
        },
        {
          step: "04",
          label: "Support",
          title: "Live",
          description: "Life support and adaptation in Japan.",
        },
        {
          step: "05",
          label: "Alumni",
          title: "Succeed",
          description: "Long-term monitoring and alumni career development.",
        },
      ],
    },
    whyJapan: {
      eyebrow: "Why Japan",
      title: "Why Choose Japan?",
      points: [
        "Labor shortage — great opportunities for Indonesia",
        "Stable wages & high quality of life",
        "A beautiful country with rich culture to explore",
      ],
    },
    whyEdzero: {
      eyebrow: "Why EDZero",
      title: "Why Choose EDZero?",
      description:
        "Official credentials, unique programs, and full support from selection to alumni in Japan.",
      points: [
        "Official credentials — Ministry of Labor & P3MI",
        "Unique program — Work + D3 Japanese Literature",
        "Global network of Japanese companies & universities",
        "Certified professional teaching staff",
        "Guaranteed departure with official job orders",
        "Full support from selection to monitoring in Japan",
        "Flexible payment including installments & bridging funds",
      ],
    },
    programs: {
      eyebrow: "Programs",
      title: "Featured Programs",
      titleAccent: "EDZero International",
      description:
        "Training and placement programs tailored to career and education needs in Japan.",
      viewDetail: "View Details",
    },
    stats: {
      eyebrow: "Achievement",
      title: "EDZero in Numbers",
      items: [
        { value: "10+", label: "Years of Experience" },
        { value: "500+", label: "Alumni in Japan" },
        { value: "20+", label: "Japanese Partners" },
        { value: "5", label: "Featured Programs" },
      ],
    },
    partners: {
      eyebrow: "Partners",
      title: "Partner Showcase",
      viewAll: "View all partners",
    },
    testimonials: {
      eyebrow: "Testimonials",
      title: "What Partners & Participants Say",
    },
    news: {
      eyebrow: "News",
      title: "Featured News",
      description: "Selected updates on programs, activities, and opportunities in Japan.",
      viewAll: "View all",
    },
    joinUs: {
      eyebrow: "Join Us",
      title: "Join us",
      subtitle: "Nation-building starts with building people.",
      ctas: [
        { label: "Fresh Graduate", href: "/contact" },
        { label: "Professional", href: "/contact" },
      ],
      fallbackSlides: [
        { title: "Tokutei Ginou Program" },
        { title: "Study Abroad Japan" },
        { title: "Engineering Career Path" },
      ],
    },
    cta: {
      eyebrow: "Contact",
      title: "Build your global future, starting today!",
      description: "Consult your work, study, or internship plans in Japan with the EDZero team.",
      consult: "Free Consultation",
      explore: "Explore Programs",
    },
  },
  about: {
    eyebrow: "About Us",
    title: "Company Profile",
    vision: "Vision",
    mission: "Mission",
    visionText:
      "To become Indonesia's best professional training and workforce placement institution recognized globally.",
    missionItems: [
      "Provide international-standard Japanese language & culture training.",
      "Offer access to global education & careers.",
      "Be a strategic partner for government & Japanese companies.",
      "Provide long-term alumni support.",
    ],
    founderEyebrow: "Founder",
    founderTitle: "Meet Our Founder",
    indonesiaEyebrow: "Indonesia Team",
    indonesiaTitle: "Our Indonesia Team",
    japanEyebrow: "Japan Team",
    japanTitle: "Our Japanese Team",
  },
  services: {
    eyebrow: "Services",
    title: "EDZero Services",
    description: "Integrated solutions from language training to job placement in Japan.",
    items: [
      {
        title: "Japanese Language & Culture Training",
        description: "Training from zero to ready for work and study in Japan.",
      },
      {
        title: "Job Matching",
        description: "Matching candidates with partner companies in Japan.",
      },
      {
        title: "Job Placement in Japan",
        description: "Support from selection, training, to departure.",
      },
    ],
  },
  partners: {
    eyebrow: "Partners",
    title: "EDZero Partners",
    description: "Network of companies, universities, and institutions in Indonesia and Japan.",
  },
  news: {
    eyebrow: "News",
    title: "News & Articles",
    description: "Program updates, activities, and official news from EDZero International.",
    searchPlaceholder: "Search news...",
    categoryLabel: "Category",
    allCategories: "All",
    localeFallback:
      "This article is not available in your selected language. Showing the {language} version.",
    categoryLabels: {
      blog: "Blog",
      pengumuman: "Announcements",
      program: "Programs",
      kegiatan: "Events",
      tips: "Tips",
    },
  },
  contact: {
    eyebrow: "Contact",
    title: "Contact Us",
    description: "Consult work, study, or internship programs in Japan with the EDZero team.",
    infoTitle: "Contact Information",
    formTitle: "Contact Form",
    mapsPlaceholder: "Google Maps embed can be configured via Strapi CMS.",
    form: {
      name: "Full name",
      email: "Email",
      phone: "WhatsApp number",
      subject: "Subject",
      message: "Your message",
      submit: "Send Message",
      submitting: "Sending...",
    },
    validation: {
      invalid: "Invalid form data.",
      nameMin: "Name must be at least 2 characters.",
      nameMax: "Name is too long.",
      email: "Invalid email address.",
      emailMax: "Email is too long.",
      subjectMin: "Subject must be at least 3 characters.",
      subjectMax: "Subject is too long.",
      messageMin: "Message must be at least 10 characters.",
      messageMax: "Message is too long.",
      rateLimited: "Too many attempts. Please try again in 1 minute.",
      submitFailed: "Failed to save your message. Please try again or contact us directly.",
      submitSuccess: "Thank you! Your message has been received. The EDZero team will contact you soon.",
      botDetected: "Form submission was rejected.",
      captchaRequired: "CAPTCHA verification is required. Please try again.",
    },
  },
  program: {
    consult: "Program Consultation",
    noContent: "Contact the EDZero team for full information about the program",
    backToPrograms: "Back to Programs",
  },
  fallback: {
    companyDescription:
      "Official LPK for Japanese language & culture training and placement of workers, students, and professionals to Japan. From Zero to Global Career – Training • Study • Career.",
    banner: {
      title: "From Zero to Global Career",
      subtitle:
        "Japanese language & culture training, study abroad, and professional job placement.",
      buttonLabel: "View Programs",
    },
    programs: [
      {
        title: "Tokutei Ginou (SSW)",
        slug: "tokutei-ginou",
        excerpt: "Migrant worker program with competitive wages and full support in Japan.",
        category: "Tokutei Ginou",
      },
      {
        title: "Engineering",
        slug: "engineering",
        excerpt: "Engineering career with long-term prospects and family support.",
        category: "Engineering",
      },
      {
        title: "Internship",
        slug: "pemagangan",
        excerpt: "Technical intern training with Japanese language and culture preparation.",
        category: "Internship",
      },
      {
        title: "Study Abroad",
        slug: "study-abroad",
        excerpt: "Study in Japan with part-time work opportunities and global careers.",
        category: "Study Abroad",
      },
      {
        title: "Work + D3 Japanese Literature",
        slug: "kerja-kuliah-d3-sastra-jepang",
        excerpt: "EDZero flagship: work in Japan while pursuing D3 Japanese Literature.",
        category: "Work + Study D3",
      },
    ],
    articles: [
      {
        title: "Tips for Success Working in Japan",
        slug: "tips-sukses-bekerja-di-jepang",
        excerpt: "Language, culture, and mindset preparation for prospective participants.",
        category: "tips",
      },
      {
        title: "EDZero Tokutei Ginou Program Flow",
        slug: "alur-program-tokutei-ginou",
        excerpt: "From registration to departure to Japan.",
        category: "program",
      },
      {
        title: "Why Choose Japan for a Global Career?",
        slug: "kenapa-memilih-jepang",
        excerpt: "Major job opportunities, stable wages, and life in a country with rich culture.",
        category: "blog",
      },
    ],
    partners: [
      { name: "Fuji Language School", description: "Japanese language education partner." },
      { name: "Human Life Care, Co., Ltd", description: "Japanese company partner." },
      { name: "Kibi Okayama University", description: "University partner in Japan." },
    ],
    testimonials: [
      {
        name: "Japanese Company Partner",
        company: "TSK Partner",
        content:
          "We are satisfied with EDZero participants' attitude, Japanese language, and work skills.",
      },
      {
        name: "Japanese Supervisor",
        company: "Partner Company",
        content:
          "EDZero participants have good attitudes and adapt quickly to the Japanese workplace.",
      },
    ],
    teams: [
      {
        name: "Mahpudin, AM.d",
        position: "President Director",
        department: "Founder",
        country: "Indonesia",
      },
      {
        name: "Budi Cahyo Utomo, AM.d",
        position: "Operational Director",
        department: "Founder",
        country: "Indonesia",
      },
      {
        name: "Misriana, SH",
        position: "Chief Finance Officer",
        department: "Founder",
        country: "Indonesia",
      },
      {
        name: "Kodama Yuki",
        position: "Brand Ambassador of EDZero International",
        department: "Japan Team",
        country: "Japan",
      },
      {
        name: "Kokubo Yukako",
        position: "EDZero International Japan Director",
        department: "Japan Team",
        country: "Japan",
      },
    ],
  },
};

export const jaMessages: Messages = {
  nav: {
    home: "ホーム",
    about: "会社概要",
    program: "プログラム",
    services: "サービス",
    partners: "パートナー",
    news: "ニュース",
    contact: "お問い合わせ",
    cta: "無料相談",
  },
  footer: {
    navigation: "ナビゲーション",
    contact: "お問い合わせ",
    tagline: "タグライン",
    taglineBody: "グローバルな未来を、今日から築く。",
    copyright: "EDZero International",
    whatsapp: "WhatsApp",
  },
  common: {
    learnMore: "詳しく見る",
    readMore: "続きを読む",
    viewAll: "すべて見る",
    close: "閉じる",
    search: "検索",
    backToNews: "ニュースに戻る",
    editorial: "EDZero編集部",
    visitWebsite: "ウェブサイトを見る",
    scroll: "Scroll",
    phone: "電話",
    email: "メール",
    selectLanguage: "言語を選択",
    toggleMenu: "メニューを開閉",
    previous: "前へ",
    next: "次へ",
    goToSlide: "スライド {index} へ",
    defaultBannerLabel: "EDZeroバナー",
  },
  preview: {
    modeLabel: "プレビューモード。",
    description: "この記事の下書きを表示しています。サイトナビゲーションは無効です。",
    exit: "プレビューを終了",
    articleUnavailable: "記事プレビューは利用できません",
    articleNotFound:
      "下書き記事が見つかりません。スラッグを確認し、記事が下書き状態であることを確認してください。",
    tokenMissing:
      "プレビューにはフロントエンドサーバーの STRAPI_API_TOKEN が必要です。管理者にお問い合わせください。",
    navDisabled: "プレビュー中はナビゲーションが無効です",
  },
  notFound: {
    title: "ページが見つかりません",
    description: "お探しのコンテンツは利用できません。",
    backHome: "ホームに戻る",
  },
  home: {
    hero: {
      brand: "EDZero International",
      defaultTitle: "ゼロからグローバルキャリアへ",
      defaultSubtitle:
        "日本語・日本文化研修、留学、そしてプロフェッショナルな就職支援。",
      defaultButton: "プログラムを見る",
      contactButton: "お問い合わせ",
      programLineup: "プログラム一覧",
      viewAllPrograms: "すべてのプログラムを見る →",
      tags: ["Training", "Study", "Career"],
    },
    about: {
      eyebrow: "EDZeroについて",
      title: "会社概要",
      titleAccent: "EDZero International",
      vision: "ビジョン",
      mission: "ミッション",
      visionText:
        "インドネシアで最高の職業訓練・人材派遣機関として、世界的に認知されること。",
      missionItems: [
        "国際基準の日本語・日本文化研修",
        "グローバルな教育とキャリアへのアクセス",
        "政府・日本企業との戦略的パートナー",
        "卒業生への長期的なサポート",
      ],
    },
    journey: {
      eyebrow: "Service Lineup",
      title: "研修から",
      titleAccent: "日本での成功までトータルサポート",
      clickHint: "各ステップをクリックしてEDZeroのサービス詳細をご覧ください。",
      steps: [
        {
          step: "01",
          label: "研修",
          title: "学ぶ",
          description: "ゼロから就職準備までの日本語・日本文化。",
        },
        {
          step: "02",
          label: "選考",
          title: "知る",
          description: "日本のパートナー企業とのマッチングと面接。",
        },
        {
          step: "03",
          label: "就労",
          title: "働く",
          description: "ジョブオーダーと書類サポートによる正式な出国。",
        },
        {
          step: "04",
          label: "サポート",
          title: "暮らす",
          description: "日本での生活サポートと適応支援。",
        },
        {
          step: "05",
          label: "卒業生",
          title: "成功",
          description: "長期的なモニタリングとキャリア開発。",
        },
      ],
    },
    whyJapan: {
      eyebrow: "Why Japan",
      title: "なぜ日本？",
      points: [
        "労働力不足 — インドネシアに大きなチャンス",
        "安定した賃金と高い生活の質",
        "豊かな文化を持つ美しい国",
      ],
    },
    whyEdzero: {
      eyebrow: "Why EDZero",
      title: "なぜEDZero？",
      description:
        "正式な資格、独自プログラム、選考から日本でのフォローまでの完全サポート。",
      points: [
        "正式資格 — 労働省・P3MI",
        "独自プログラム — 就労＋日本語学科D3",
        "日本企業・大学とのグローバルネットワーク",
        "認定資格を持つプロの講師陣",
        "正式ジョブオーダーによる出国保証",
        "選考から日本でのモニタリングまで完全サポート",
        "分割払い・立替金を含む柔軟な支払い",
      ],
    },
    programs: {
      eyebrow: "プログラム",
      title: "おすすめプログラム",
      titleAccent: "EDZero International",
      description: "日本でのキャリアと教育ニーズに合わせた研修・就労プログラム。",
      viewDetail: "詳細を見る",
    },
    stats: {
      eyebrow: "Achievement",
      title: "数字で見るEDZero",
      items: [
        { value: "10+", label: "年の実績" },
        { value: "500+", label: "日本の卒業生" },
        { value: "20+", label: "日本のパートナー" },
        { value: "5", label: "おすすめプログラム" },
      ],
    },
    partners: {
      eyebrow: "パートナー",
      title: "パートナーショーケース",
      viewAll: "すべてのパートナーを見る",
    },
    testimonials: {
      eyebrow: "Testimoni",
      title: "パートナー・参加者の声",
    },
    news: {
      eyebrow: "News",
      title: "おすすめニュース",
      description: "プログラム、活動、日本での機会に関する厳選アップデート。",
      viewAll: "すべて見る",
    },
    joinUs: {
      eyebrow: "Join Us",
      title: "Join us",
      subtitle: "国づくりは人づくりから始まる。",
      ctas: [
        { label: "新卒", href: "/contact" },
        { label: "プロフェッショナル", href: "/contact" },
      ],
      fallbackSlides: [
        { title: "特定技能プログラム" },
        { title: "日本留学" },
        { title: "エンジニアキャリア" },
      ],
    },
    cta: {
      eyebrow: "Contact",
      title: "グローバルな未来を、今日から築く！",
      description: "日本での就労・留学・インターンについてEDZeroチームにご相談ください。",
      consult: "無料相談",
      explore: "プログラムを見る",
    },
  },
  about: {
    eyebrow: "About Us",
    title: "会社概要",
    vision: "ビジョン",
    mission: "ミッション",
    visionText:
      "インドネシアで最高の職業訓練・人材派遣機関として、世界的に認知されること。",
    missionItems: [
      "国際基準の日本語・日本文化研修を提供する。",
      "グローバルな教育とキャリアへのアクセスを提供する。",
      "政府・日本企業の戦略的パートナーとなる。",
      "卒業生への長期的なサポートを提供する。",
    ],
    founderEyebrow: "Founder",
    founderTitle: "創業者紹介",
    indonesiaEyebrow: "Indonesia Team",
    indonesiaTitle: "インドネシアチーム",
    japanEyebrow: "Japan Team",
    japanTitle: "日本チーム",
  },
  services: {
    eyebrow: "Services",
    title: "EDZeroのサービス",
    description: "語学研修から日本就労までの統合ソリューション。",
    items: [
      {
        title: "日本語・日本文化研修",
        description: "ゼロから日本での就労・留学準備まで。",
      },
      {
        title: "ジョブマッチング",
        description: "日本のパートナー企業とのマッチング。",
      },
      {
        title: "日本就労支援",
        description: "選考・研修から出国までのサポート。",
      },
    ],
  },
  partners: {
    eyebrow: "Partners",
    title: "EDZeroのパートナー",
    description: "インドネシアと日本の企業・大学・教育機関のネットワーク。",
  },
  news: {
    eyebrow: "News",
    title: "ニュース・記事",
    description: "EDZero Internationalのプログラム更新、活動、公式情報。",
    searchPlaceholder: "ニュースを検索...",
    categoryLabel: "カテゴリー",
    allCategories: "すべて",
    localeFallback:
      "この記事は選択した言語では利用できません。{language}版を表示しています。",
    categoryLabels: {
      blog: "ブログ",
      pengumuman: "お知らせ",
      program: "プログラム",
      kegiatan: "活動",
      tips: "ヒント",
    },
  },
  contact: {
    eyebrow: "Contact",
    title: "お問い合わせ",
    description: "日本での就労・留学・インターンについてEDZeroチームにご相談ください。",
    infoTitle: "連絡先情報",
    formTitle: "お問い合わせフォーム",
    mapsPlaceholder: "Google MapsはStrapi CMSで設定できます。",
    form: {
      name: "氏名",
      email: "メール",
      phone: "WhatsApp番号",
      subject: "件名",
      message: "メッセージ",
      submit: "送信",
      submitting: "送信中...",
    },
    validation: {
      invalid: "フォームの内容が無効です。",
      nameMin: "氏名は2文字以上で入力してください。",
      nameMax: "氏名が長すぎます。",
      email: "メールアドレスが無効です。",
      emailMax: "メールアドレスが長すぎます。",
      subjectMin: "件名は3文字以上で入力してください。",
      subjectMax: "件名が長すぎます。",
      messageMin: "メッセージは10文字以上で入力してください。",
      messageMax: "メッセージが長すぎます。",
      rateLimited: "試行回数が多すぎます。1分後にもう一度お試しください。",
      submitFailed: "送信に失敗しました。再度お試しいただくか、直接お問い合わせください。",
      submitSuccess: "ありがとうございます。メッセージを受け付けました。EDZeroチームから折り返しご連絡します。",
      botDetected: "フォームの送信は拒否されました。",
      captchaRequired: "CAPTCHA認証が必要です。もう一度お試しください。",
    },
  },
  program: {
    consult: "プログラム相談",
    noContent: "プログラムの詳細はEDZeroチームにお問い合わせください",
    backToPrograms: "プログラムに戻る",
  },
  fallback: {
    companyDescription:
      "日本語・日本文化の公式研修機関（LPK）であり、労働者・学生・専門家の日本派遣を行う。ゼロからグローバルキャリアへ – Training • Study • Career.",
    banner: {
      title: "ゼロからグローバルキャリアへ",
      subtitle: "日本語・日本文化研修、留学、そしてプロフェッショナルな就職支援。",
      buttonLabel: "プログラムを見る",
    },
    programs: [
      {
        title: "特定技能（SSW）",
        slug: "tokutei-ginou",
        excerpt: "競争力のある賃金と日本での充実したサポート。",
        category: "特定技能",
      },
      {
        title: "エンジニアリング",
        slug: "engineering",
        excerpt: "長期的なキャリアと家族サポート。",
        category: "エンジニアリング",
      },
      {
        title: "技能実習",
        slug: "pemagangan",
        excerpt: "日本語・日本文化研修付き技能実習プログラム。",
        category: "技能実習",
      },
      {
        title: "留学",
        slug: "study-abroad",
        excerpt: "アルバイトとグローバルキャリアの機会。",
        category: "留学",
      },
      {
        title: "就労＋日本語学科D3",
        slug: "kerja-kuliah-d3-sastra-jepang",
        excerpt: "日本で働きながら日本語学科D3を取得。",
        category: "就労＋D3",
      },
    ],
    articles: [
      {
        title: "日本で働く成功のヒント",
        slug: "tips-sukses-bekerja-di-jepang",
        excerpt: "言語・文化・心構えの準備。",
        category: "tips",
      },
      {
        title: "特定技能プログラムの流れ",
        slug: "alur-program-tokutei-ginou",
        excerpt: "登録から日本出国まで。",
        category: "program",
      },
      {
        title: "なぜ日本でグローバルキャリア？",
        slug: "kenapa-memilih-jepang",
        excerpt: "大きな雇用機会、安定した賃金、豊かな文化。",
        category: "blog",
      },
    ],
    partners: [
      { name: "Fuji Language School", description: "日本語教育パートナー。" },
      { name: "Human Life Care, Co., Ltd", description: "日本企業パートナー。" },
      { name: "Kibi Okayama University", description: "日本の大学パートナー。" },
    ],
    testimonials: [
      {
        name: "日本企業パートナー",
        company: "TSKパートナー",
        content: "EDZeroの参加者の態度、日本語、スキルに満足しています。",
      },
      {
        name: "日本の監督者",
        company: "パートナー企業",
        content: "EDZeroの参加者は適応が早く、良い態度を持っています。",
      },
    ],
    teams: [
      {
        name: "Mahpudin, AM.d",
        position: "代表取締役",
        department: "Founder",
        country: "Indonesia",
      },
      {
        name: "Budi Cahyo Utomo, AM.d",
        position: "業務取締役",
        department: "Founder",
        country: "Indonesia",
      },
      {
        name: "Misriana, SH",
        position: "最高財務責任者",
        department: "Founder",
        country: "Indonesia",
      },
      {
        name: "Kodama Yuki",
        position: "EDZero International ブランドアンバサダー",
        department: "Japan Team",
        country: "Japan",
      },
      {
        name: "Kokubo Yukako",
        position: "EDZero International 日本ディレクター",
        department: "Japan Team",
        country: "Japan",
      },
    ],
  },
};

const messagesByLocale: Record<string, Messages> = {
  id: idMessages,
  en: enMessages,
  ja: jaMessages,
};

export function getMessages(locale: string): Messages {
  return messagesByLocale[locale] ?? messagesByLocale[DEFAULT_LOCALE] ?? idMessages;
}
