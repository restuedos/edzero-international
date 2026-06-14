'use strict';

const { getCategoryLabel, getLocaleCodes } = require('./article-categories');

const now = new Date().toISOString();

function withCategoryLocales(categoryKey, localeFields) {
  const locales = {};

  for (const code of getLocaleCodes()) {
    const fields = localeFields[code];
    if (!fields) continue;

    locales[code] = {
      category: getCategoryLabel(categoryKey, code),
      ...fields,
    };
  }

  return locales;
}

module.exports = [
  {
    shared: {
      slug: 'tips-sukses-bekerja-di-jepang',
      categoryKey: 'Tips',
      author: 'IJEF Editorial',
      isFeatured: true,
      publishedAt: now,
    },
    locales: withCategoryLocales('Tips', {
      id: {
        title: 'Tips Sukses Bekerja di Jepang',
        excerpt:
          'Persiapan bahasa, budaya, dan mental yang perlu dipahami calon peserta sebelum berangkat ke Jepang.',
        content:
          '<p>Peserta yang sukses di Jepang biasanya memiliki fondasi bahasa yang kuat, sikap adaptif, dan kesiapan mental untuk budaya kerja Jepang.</p>',
      },
      en: {
        title: 'Tips for Success Working in Japan',
        excerpt:
          'Language, culture, and mindset preparation before departing to Japan.',
        content:
          '<p>Successful participants in Japan typically have strong language foundations, adaptability, and readiness for Japanese work culture.</p>',
      },
      ja: {
        title: '日本で働く成功のヒント',
        excerpt: '出国前に必要な言語・文化・心構えの準備。',
        content:
          '<p>日本で成功する参加者は、語学力、適応力、日本の職場文化への準備が整っています。</p>',
      },
    }),
  },
  {
    shared: {
      slug: 'alur-program-tokutei-ginou',
      categoryKey: 'Program',
      author: 'IJEF Editorial',
      isFeatured: false,
      publishedAt: now,
    },
    locales: withCategoryLocales('Program', {
      id: {
        title: 'Alur Program Tokutei Ginou IJEF',
        excerpt: 'Dari pendaftaran berkas hingga keberangkatan ke Jepang.',
        content:
          '<p>Tahapan meliputi seleksi, pelatihan bahasa, ujian JFT & SSW, wawancara, pembuatan passport, MCU, kontrak, COE, e-KTLN, visa, dan keberangkatan.</p>',
      },
      en: {
        title: 'IJEF Tokutei Ginou Program Flow',
        excerpt: 'From document submission to departure to Japan.',
        content:
          '<p>Stages include selection, language training, JFT & SSW exams, interviews, passport, medical check, contract, COE, e-KTLN, visa, and departure.</p>',
      },
      ja: {
        title: '特定技能プログラムの流れ',
        excerpt: '書類提出から日本出国まで。',
        content:
          '<p>選考、語学研修、JFT・SSW試験、面接、パスポート、健診、契約、COE、e-KTLN、ビザ、出国。</p>',
      },
    }),
  },
  {
    shared: {
      slug: 'kenapa-memilih-jepang',
      categoryKey: 'Berita',
      author: 'IJEF Editorial',
      isFeatured: true,
      publishedAt: now,
    },
    locales: withCategoryLocales('Berita', {
      id: {
        title: 'Kenapa Memilih Jepang untuk Karier Global?',
        excerpt:
          'Peluang kerja besar, gaji stabil, dan pengalaman hidup di negara dengan budaya yang kaya.',
        content:
          '<p>Jepang menghadapi kekurangan tenaga kerja yang membuka peluang besar bagi tenaga kerja Indonesia berkualitas.</p>',
      },
      en: {
        title: 'Why Choose Japan for a Global Career?',
        excerpt:
          'Major job opportunities, stable wages, and life in a country with rich culture.',
        content:
          '<p>Japan faces labor shortages that create significant opportunities for qualified Indonesian workers.</p>',
      },
      ja: {
        title: 'なぜ日本でグローバルキャリア？',
        excerpt: '大きな雇用機会、安定した賃金、豊かな文化。',
        content:
          '<p>日本の労働力不足は、質の高いインドネシア人材に大きなチャンスをもたらしています。</p>',
      },
    }),
  },
];
