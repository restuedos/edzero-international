import { CONTACT_INQUIRY_UID } from '../enumeration/keys';

type ListViewHeader = {
  name: string;
};

type ListLayout = {
  metadatas?: Record<string, unknown>;
  settings?: {
    displayName?: string;
  };
};

export function isContactInquiryListLayout(
  _displayedHeaders: ListViewHeader[],
  layout: Record<string, unknown>,
): boolean {
  const metadatas = (layout as ListLayout).metadatas;

  if (!metadatas) {
    return false;
  }

  return 'visitorLocale' in metadatas && 'inquiryStatus' in metadatas;
}

export const ALL_VISITOR_LOCALES = 'all';

export const VISITOR_LOCALE_OPTIONS = [
  { code: 'id', label: 'Indonesian (id)' },
  { code: 'en', label: 'English (en)' },
  { code: 'ja', label: 'Japanese (ja)' },
] as const;

type FilterClause = Record<string, unknown>;

type QueryFilters = {
  $and?: FilterClause[];
};

export function readVisitorLocaleFilter(filters: QueryFilters | undefined): string | null {
  for (const clause of filters?.$and ?? []) {
    const visitorLocale = clause.visitorLocale;

    if (visitorLocale && typeof visitorLocale === 'object' && '$eq' in visitorLocale) {
      const value = visitorLocale.$eq;
      return typeof value === 'string' ? value : null;
    }
  }

  return null;
}

export function writeVisitorLocaleFilter(
  filters: QueryFilters | undefined,
  locale: string | null | typeof ALL_VISITOR_LOCALES,
): QueryFilters | undefined {
  const nextClauses = (filters?.$and ?? []).filter((clause) => !('visitorLocale' in clause));

  if (locale && locale !== ALL_VISITOR_LOCALES) {
    nextClauses.push({ visitorLocale: { $eq: locale } });
  }

  return nextClauses.length > 0 ? { $and: nextClauses } : undefined;
}

export function isContactInquiryModel(model: string | undefined): boolean {
  return model === CONTACT_INQUIRY_UID;
}
