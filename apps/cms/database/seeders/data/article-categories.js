'use strict';

const { getLocaleCodes, resolveDefaultLocaleCode } = require('../lib/locales');

/** Canonical category slugs stored in Strapi and localized labels per locale. */
const CATEGORY_LABELS = {
  berita: { id: 'Berita', en: 'News', ja: 'ニュース' },
  kegiatan: { id: 'Kegiatan', en: 'Events', ja: '活動' },
  program: { id: 'Program', en: 'Programs', ja: 'プログラム' },
  tips: { id: 'Tips', en: 'Tips', ja: 'ヒント' },
  pengumuman: { id: 'Pengumuman', en: 'Announcements', ja: 'お知らせ' },
};

function getCategoryLabel(categorySlug, localeCode) {
  const labels = CATEGORY_LABELS[categorySlug];
  if (!labels) return categorySlug;

  return labels[localeCode] ?? labels[resolveDefaultLocaleCode()] ?? categorySlug;
}

module.exports = {
  CATEGORY_LABELS,
  getCategoryLabel,
  getLocaleCodes,
};
