'use strict';

const localeManifest = require('../../../../shared/locales.json');

const SUPPORTED_LOCALES = localeManifest.locales.map((locale) => ({
  code: locale.code,
  name: locale.name,
}));

function resolveDefaultLocaleCode() {
  const configured = process.env.STRAPI_DEFAULT_LOCALE?.trim();
  if (configured && SUPPORTED_LOCALES.some((locale) => locale.code === configured)) {
    return configured;
  }

  return localeManifest.defaultLocale;
}

function getLocaleCodes() {
  return localeManifest.locales.map((locale) => locale.code);
}

async function ensureLocales(strapi) {
  const localeService = strapi.plugin('i18n').service('locales');
  const existing = await localeService.find();
  const codes = new Set(existing.map((locale) => locale.code));

  for (const locale of SUPPORTED_LOCALES) {
    if (codes.has(locale.code)) continue;

    await localeService.create({
      code: locale.code,
      name: locale.name,
    });
  }

  const defaultCode = resolveDefaultLocaleCode();
  const currentDefault = await localeService.getDefaultLocale();

  if (currentDefault?.code !== defaultCode) {
    await localeService.setDefaultLocale({ code: defaultCode });
  }
}

module.exports = {
  SUPPORTED_LOCALES,
  ensureLocales,
  resolveDefaultLocaleCode,
  getLocaleCodes,
};
