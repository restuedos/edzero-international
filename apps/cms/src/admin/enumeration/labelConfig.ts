import uiLabels from '../translations/content-type-ui-labels.json';

/** Content locale codes with enumeration label translations in CMS config. */
export type EnumerationLocaleCode = 'id' | 'en' | 'ja';

type I18nPluginOptions = {
  i18n?: {
    localized?: boolean;
  };
};

type EnumerationAttribute = {
  pluginOptions?: I18nPluginOptions;
};

type ContentTypeSchema = {
  pluginOptions?: I18nPluginOptions;
  attributes?: Record<string, EnumerationAttribute>;
};

export function normalizeEnumerationLocaleCode(locale: string): EnumerationLocaleCode {
  const base = locale.toLowerCase().split('-')[0];

  if (base === 'en' || base === 'ja' || base === 'id') {
    return base;
  }

  return 'id';
}

type ContentManagerQuery = {
  locale?: string;
  plugins?: {
    i18n?: {
      locale?: string;
    };
  };
};

/** Document locale from CM URL (`plugins[i18n][locale]=id`), not flattened API params. */
export function getDocumentLocaleFromQuery(
  query?: ContentManagerQuery | null,
  fallback = 'id',
): string {
  const pluginLocale = query?.plugins?.i18n?.locale;

  if (typeof pluginLocale === 'string' && pluginLocale.length > 0) {
    return pluginLocale;
  }

  if (typeof query?.locale === 'string' && query.locale.length > 0) {
    return query.locale;
  }

  return fallback;
}

export function resolveEnumerationLabelLocale(options: {
  contentType?: ContentTypeSchema | null;
  attribute?: EnumerationAttribute | null;
  adminLocale: string;
  documentLocale?: string | null;
  rowLocale?: string | null;
}): EnumerationLocaleCode {
  const { contentType, attribute, adminLocale, documentLocale, rowLocale } = options;

  const isI18nContentType = Boolean(contentType?.pluginOptions?.i18n?.localized);
  const isNonLocalizedField = attribute?.pluginOptions?.i18n?.localized !== true;

  if (isI18nContentType && isNonLocalizedField) {
    const locale = rowLocale ?? documentLocale ?? adminLocale;
    return normalizeEnumerationLocaleCode(locale);
  }

  return normalizeEnumerationLocaleCode(adminLocale);
}

export function resolveEnumerationLabel(
  uid: string,
  attribute: string,
  value: string,
  locale: EnumerationLocaleCode,
): string {
  const entry = uiLabels.enumerations?.find(
    (item) => item.uid === uid && item.attribute === attribute,
  );
  const labels = entry?.values?.[value as keyof typeof entry.values];

  if (!labels || typeof labels !== 'object') {
    return value;
  }

  const labelRecord = labels as Record<string, string>;

  return labelRecord[locale] ?? labelRecord.id ?? labelRecord.en ?? value;
}
