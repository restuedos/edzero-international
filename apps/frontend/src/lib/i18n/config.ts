import localeManifest from "../../../../shared/locales.json";

export const LOCALE_COOKIE = "edzero_locale";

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

export function getLocaleUiLabel(code: string): string {
  return LOCALES.find((locale) => locale.code === code)?.label ?? code.toUpperCase();
}

/** Article locale fallback when the requested translation is missing. */
export const ARTICLE_LOCALE_FALLBACK_ORDER: Record<string, readonly string[]> = {
  id: ["id", "en", "ja"],
  ja: ["ja", "en", "id"],
  en: ["en", "id", "ja"],
};

export function getArticleLocaleFallbackOrder(requestedLocale: string): string[] {
  const resolved = resolveLocale(requestedLocale);
  const order = ARTICLE_LOCALE_FALLBACK_ORDER[resolved];

  if (order) {
    return [...order];
  }

  return [resolved, ...getLocaleCodes().filter((code) => code !== resolved)];
}

export function getDateLocale(locale: string): string {
  const entry = localeManifest.locales.find((item) => item.code === locale);
  return entry?.dateFormat ?? locale;
}
