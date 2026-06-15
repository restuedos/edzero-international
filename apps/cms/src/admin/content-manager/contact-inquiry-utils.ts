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
  displayedHeaders: ListViewHeader[],
  layout: Record<string, unknown>,
): boolean {
  const listLayout = layout as ListLayout;

  if (listLayout.metadatas && 'inquiryStatus' in listLayout.metadatas) {
    return true;
  }

  const hasName = displayedHeaders.some((header) => header.name === 'name');
  const hasEmail = displayedHeaders.some((header) => header.name === 'email');
  const hasPhone = displayedHeaders.some((header) => header.name === 'phone');

  return hasName && hasEmail && hasPhone;
}

export const VISITOR_LOCALE_OPTIONS = [
  { code: 'id', label: 'Indonesian (id)' },
  { code: 'en', label: 'English (en)' },
  { code: 'ja', label: 'Japanese (ja)' },
] as const;

export const DEFAULT_VISITOR_LOCALE = 'id';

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
  locale: string | null,
): QueryFilters | undefined {
  const nextClauses = (filters?.$and ?? []).filter((clause) => !('visitorLocale' in clause));

  if (locale) {
    nextClauses.push({ visitorLocale: { $eq: locale } });
  }

  return nextClauses.length > 0 ? { $and: nextClauses } : undefined;
}

export function isContactInquiryModel(model: string | undefined): boolean {
  return model === CONTACT_INQUIRY_UID;
}
