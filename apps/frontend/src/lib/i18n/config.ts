import localeManifest from "../../../../shared/locales.json";

export const LOCALE_COOKIE = "ijef_locale";

export const LOCALES = localeManifest.locales.map((locale) => ({
  code: locale.code,
  label: locale.uiLabel,
}));

export type Locale = string;

export const DEFAULT_LOCALE: Locale = localeManifest.defaultLocale;

export function getLocaleCodes(): string[] {
  return localeManifest.locales.map((locale) => locale.code);
}

export function isLocale(value: string | null | undefined): value is Locale {
  return value != null && getLocaleCodes().includes(value);
}

export function resolveLocale(value: string | null | undefined): Locale {
  return isLocale(value) ? value : DEFAULT_LOCALE;
}

export function getDateLocale(locale: string): string {
  const entry = localeManifest.locales.find((item) => item.code === locale);
  return entry?.dateFormat ?? locale;
}
