import type { Locale } from "./config";
import { getLocaleCodes, resolveLocale } from "./config";
import { getMessages } from "./messages";

/** Canonical category values stored in Strapi (categoryKey enum). */
export const ARTICLE_CATEGORIES = [
  "Berita",
  "Kegiatan",
  "Program",
  "Tips",
  "Pengumuman",
] as const;

export type ArticleCategory = (typeof ARTICLE_CATEGORIES)[number];

/** Blog page only shows activity + tips content. */
export const BLOG_CATEGORIES: ArticleCategory[] = ["Kegiatan", "Tips"];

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

export function getBlogCategoryOptions(locale: Locale) {
  const labels = getCategoryLabels(locale);

  return BLOG_CATEGORIES.map((key) => ({
    key,
    label: labels[key] ?? key,
  }));
}

/** Resolve URL/search param to canonical CMS category (supports legacy localized labels). */
export function resolveCategoryParam(param: string | undefined): ArticleCategory | undefined {
  if (!param) return undefined;

  if (isArticleCategory(param)) return param;

  for (const code of getLocaleCodes()) {
    const labels = getCategoryLabels(code);

    for (const key of ARTICLE_CATEGORIES) {
      if (labels[key] === param) return key;
    }

    if (getMessages(code).news.allCategories === param) {
      return undefined;
    }
  }

  return undefined;
}

/** Localized display label for filter UI (tags on cards use Strapi `category` field). */
export function getCategoryLabel(locale: Locale, categoryKey: string): string {
  if (!isArticleCategory(categoryKey)) return categoryKey;
  return getCategoryLabels(resolveLocale(locale))[categoryKey] ?? categoryKey;
}
