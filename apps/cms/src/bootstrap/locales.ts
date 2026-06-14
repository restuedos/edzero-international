import { existsSync, readFileSync } from 'fs';
import path from 'path';
import type { Core } from '@strapi/strapi';

type LocaleManifest = {
  defaultLocale: string;
  locales: Array<{ code: string; name: string }>;
};

function loadLocaleManifest(): LocaleManifest {
  const candidates = [
    path.join(process.cwd(), '..', 'shared', 'locales.json'),
    path.join(process.cwd(), 'config', 'supported-locales.json'),
  ];

  for (const candidate of candidates) {
    if (existsSync(candidate)) {
      return JSON.parse(readFileSync(candidate, 'utf8')) as LocaleManifest;
    }
  }

  throw new Error(`Locale manifest not found. Checked: ${candidates.join(', ')}`);
}

const localeManifest = loadLocaleManifest();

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

export async function ensureLocales(strapi: Core.Strapi) {
  const localeService = strapi.plugin('i18n').service('locales');
  const existing = await localeService.find();
  const codes = new Set(existing.map((locale: { code: string }) => locale.code));

  for (const locale of SUPPORTED_LOCALES) {
    if (codes.has(locale.code)) continue;

    await localeService.create({
      code: locale.code,
      name: locale.name,
    });

    strapi.log.info(`[i18n] Locale added: ${locale.code}`);
  }

  const defaultCode = resolveDefaultLocaleCode();
  const currentDefault = await localeService.getDefaultLocale();

  if (currentDefault?.code !== defaultCode) {
    await localeService.setDefaultLocale({ code: defaultCode });
    strapi.log.info(`[i18n] Default content locale: ${defaultCode}`);
  }
}
