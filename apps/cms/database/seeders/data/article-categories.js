'use strict';

const { getLocaleCodes, resolveDefaultLocaleCode } = require('../lib/locales');

/** Canonical keys (categoryKey) and localized display labels per locale code. */
const CATEGORY_LABELS = {
  Berita: { id: 'Berita', en: 'News', ja: 'ニュース' },
  Kegiatan: { id: 'Kegiatan', en: 'Events', ja: '活動' },
  Program: { id: 'Program', en: 'Programs', ja: 'プログラム' },
  Tips: { id: 'Tips', en: 'Tips', ja: 'ヒント' },
  Pengumuman: { id: 'Pengumuman', en: 'Announcements', ja: 'お知らせ' },
};

function getCategoryLabel(categoryKey, localeCode) {
  const labels = CATEGORY_LABELS[categoryKey];
  if (!labels) return categoryKey;

  return labels[localeCode] ?? labels[resolveDefaultLocaleCode()] ?? categoryKey;
}

module.exports = {
  CATEGORY_LABELS,
  getCategoryLabel,
  getLocaleCodes,
};
