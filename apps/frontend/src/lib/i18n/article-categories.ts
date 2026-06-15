import type { Locale } from "./config";
import { getLocaleCodes, resolveLocale } from "./config";
import { cleanStegaString } from "@/lib/strapi/source-maps";
import { getMessages } from "./messages";

/** Canonical category slugs stored in Strapi (`category` enum). */
export const ARTICLE_CATEGORIES = [
  "blog",
  "pengumuman",
  "program",
  "kegiatan",
  "tips",
] as const;

export type ArticleCategory = (typeof ARTICLE_CATEGORIES)[number];

const LEGACY_CATEGORY_SLUGS: Record<string, ArticleCategory> = {
  Berita: "blog",
  berita: "blog",
  Blog: "blog",
  Kegiatan: "kegiatan",
  Program: "program",
  Tips: "tips",
  Pengumuman: "pengumuman",
};

export function isArticleCategory(value: string): value is ArticleCategory {
  return ARTICLE_CATEGORIES.includes(value as ArticleCategory);
}

function getCategoryLabels(locale: Locale) {
  return getMessages(locale).news.categoryLabels;
}

export function getAllCategoryLabel(locale: Locale): string {
  return getMessages(locale).news.allCategories;
}

export function getNewsCategoryOptions(locale: Locale) {
  const labels = getCategoryLabels(locale);

  return ARTICLE_CATEGORIES.map((key) => ({
    key,
    label: labels[key] ?? key,
  }));
}

/** Normalize legacy PascalCase keys and localized labels to canonical slug. */
export function normalizeCategorySlug(value: string | null | undefined): ArticleCategory | undefined {
  if (!value) return undefined;

  const cleaned = cleanStegaString(value);

  if (isArticleCategory(cleaned)) return cleaned;

  if (LEGACY_CATEGORY_SLUGS[cleaned]) return LEGACY_CATEGORY_SLUGS[cleaned];

  for (const code of getLocaleCodes()) {
    const labels = getCategoryLabels(code);

    for (const key of ARTICLE_CATEGORIES) {
      if (labels[key] === cleaned) return key;
    }
  }

  return undefined;
}

/** Resolve URL/search param to canonical CMS category slug. */
export function resolveCategoryParam(param: string | undefined): ArticleCategory | undefined {
  if (!param) return undefined;

  const slug = normalizeCategorySlug(param);
  if (slug) return slug;

  for (const code of getLocaleCodes()) {
    if (getMessages(code).news.allCategories === param) {
      return undefined;
    }
  }

  return undefined;
}

/** Localized display label for filters and article badges. */
export function getCategoryLabel(locale: Locale, categorySlug: string): string {
  const normalized = normalizeCategorySlug(categorySlug);
  if (!normalized) return categorySlug;
  return getCategoryLabels(resolveLocale(locale))[normalized] ?? categorySlug;
}
