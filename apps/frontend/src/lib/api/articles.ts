import "server-only";

import { getRequestLocale } from "@/lib/i18n/get-locale";
import { getArticleLocaleFallbackOrder, getLocaleUiLabel } from "@/lib/i18n/config";
import {
  isArticleCategory,
  normalizeCategorySlug,
} from "@/lib/i18n/article-categories";
import { PREVIEW_CONTENT_TYPES, getPreviewEntryContext } from "@/lib/preview-context";
import { getFallbackArticles } from "@/lib/i18n/fallbacks";
import type { Article, ArticleItem, StrapiResponse } from "@/types";
import { normalizeStrapiItem, normalizeStrapiList } from "./client";
import {
  fetchPreviewEntryOverlay,
  shouldMergePreviewDraft,
  strapiFetch,
} from "./strapi-fetch";

type ArticleFilters = {
  category?: string;
  featured?: boolean;
  search?: string;
};

export type ArticleResult = ArticleItem & {
  /** Set when the article is shown in a locale other than the user's selection. */
  contentLocale?: string;
};

function applyArticleFilters(articles: ArticleItem[], filters?: ArticleFilters): ArticleItem[] {
  let result = articles;

  if (filters?.category) {
    const slug = normalizeCategorySlug(filters.category);
    if (slug) {
      result = result.filter((article) => article.category === slug);
    }
  }

  if (filters?.featured) {
    result = result.filter((article) => article.isFeatured);
  }

  if (filters?.search) {
    const query = filters.search.toLowerCase();
    result = result.filter(
      (article) =>
        article.title.toLowerCase().includes(query) ||
        article.excerpt?.toLowerCase().includes(query),
    );
  }

  return result;
}

function normalizeArticleRecord(article: ArticleItem): ArticleItem {
  const slug = normalizeCategorySlug(article.category);

  if (slug && isArticleCategory(slug)) {
    return { ...article, category: slug };
  }

  return article;
}

export async function getArticles(filters?: ArticleFilters) {
  const locale = await getRequestLocale();
  const params: Record<string, string> = {
    "pagination[pageSize]": "50",
    sort: "publishedAt:desc",
    populate: "*",
  };

  const categorySlug = filters?.category ? normalizeCategorySlug(filters.category) : undefined;

  if (categorySlug) {
    params["filters[category][$eq]"] = categorySlug;
  }

  if (filters?.featured) {
    params["filters[isFeatured][$eq]"] = "true";
  }

  if (filters?.search) {
    params["filters[$or][0][title][$containsi]"] = filters.search;
    params["filters[$or][1][excerpt][$containsi]"] = filters.search;
  }

  const response = await strapiFetch<StrapiResponse<Array<Record<string, unknown>>>>("/articles", {
    params,
    status: "published",
    tags: ["articles"],
  });

  const items = normalizeStrapiList<Article>(response?.data)
    .filter((article) => Boolean(article.publishedAt))
    .map((article) => normalizeArticleRecord(article));

  if (items.length > 0) {
    return applyArticleFilters(items, filters);
  }

  return applyArticleFilters(getFallbackArticles(locale), filters);
}

async function fetchArticleBySlug(
  slug: string,
  status: "draft" | "published",
  authenticated: boolean,
  locale: string,
) {
  const response = await strapiFetch<StrapiResponse<Array<Record<string, unknown>>>>("/articles", {
    params: {
      "filters[slug][$eq]": slug,
      populate: "*",
    },
    status,
    locale,
    authenticated,
    tags: status === "draft" ? [] : ["articles", `article-${slug}`],
    revalidate: status === "draft" ? false : 60,
    contentTypeUid: PREVIEW_CONTENT_TYPES.article,
  });

  const item = normalizeStrapiItem<Article>(response?.data?.[0]);
  return item ? normalizeArticleRecord(item) : null;
}

async function findArticleAcrossLocales(
  slug: string,
  status: "draft" | "published",
  authenticated: boolean,
  requestedLocale: string,
): Promise<ArticleResult | null> {
  for (const locale of getArticleLocaleFallbackOrder(requestedLocale)) {
    const article = await fetchArticleBySlug(slug, status, authenticated, locale);
    if (!article) {
      continue;
    }

    return {
      ...article,
      contentLocale: locale !== requestedLocale ? locale : undefined,
    };
  }

  return null;
}

export async function getArticleBySlug(slug: string): Promise<ArticleResult | null> {
  const locale = await getRequestLocale();
  const previewEntry = await getPreviewEntryContext();

  if (
    previewEntry?.contentType === PREVIEW_CONTENT_TYPES.article &&
    (await shouldMergePreviewDraft(PREVIEW_CONTENT_TYPES.article))
  ) {
    const draftArticle = await fetchPreviewEntryOverlay<Article>("/articles", {
      params: {
        populate: "*",
      },
      locale,
      tags: ["articles"],
      contentTypeUid: PREVIEW_CONTENT_TYPES.article,
    });

    if (draftArticle?.slug === slug) {
      return normalizeArticleRecord(draftArticle);
    }
  }

  const publishedArticle = await findArticleAcrossLocales(slug, "published", false, locale);
  if (publishedArticle) {
    return publishedArticle;
  }

  const fallback = getFallbackArticles(locale).find((article) => article.slug === slug);
  return fallback ?? null;
}

export function formatArticleLocaleFallback(message: string, contentLocale: string): string {
  return message.replace("{language}", getLocaleUiLabel(contentLocale));
}
