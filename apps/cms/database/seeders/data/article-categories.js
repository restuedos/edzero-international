'use strict';

const { getLocaleCodes, resolveDefaultLocaleCode } = require('../lib/locales');

/** Canonical category slugs stored in Strapi and localized labels per locale. */
const CATEGORY_LABELS = {
  blog: { id: 'Blog', en: 'Blog', ja: 'ブログ' },
  pengumuman: { id: 'Pengumuman', en: 'Announcements', ja: 'お知らせ' },
  program: { id: 'Program', en: 'Programs', ja: 'プログラム' },
  kegiatan: { id: 'Kegiatan', en: 'Events', ja: '活動' },
  tips: { id: 'Tips', en: 'Tips', ja: 'ヒント' },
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
