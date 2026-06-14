import { draftMode } from "next/headers";
import { getFallbackArticles } from "@/lib/i18n/fallbacks";
import { isArticleCategory } from "@/lib/i18n/article-categories";
import { getRequestLocale } from "@/lib/i18n/get-locale";
import type { Article, ArticleItem, StrapiResponse } from "@/types";
import { normalizeStrapiItem, normalizeStrapiList } from "./client";
import { strapiFetch } from "./strapi-fetch";

type ArticleFilters = {
  categoryKey?: string;
  featured?: boolean;
  search?: string;
};

function applyArticleFilters(articles: ArticleItem[], filters?: ArticleFilters): ArticleItem[] {
  let result = articles;

  if (filters?.categoryKey) {
    result = result.filter((article) => article.categoryKey === filters.categoryKey);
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
  if (article.categoryKey && isArticleCategory(article.categoryKey)) {
    return article;
  }

  if (article.category && isArticleCategory(article.category)) {
    return { ...article, categoryKey: article.category };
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

  if (filters?.categoryKey) {
    params["filters[categoryKey][$eq]"] = filters.categoryKey;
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

export async function getArticleBySlug(slug: string) {
  const locale = await getRequestLocale();
  const { isEnabled: isDraftMode } = await draftMode();

  const response = await strapiFetch<StrapiResponse<Array<Record<string, unknown>>>>("/articles", {
    params: {
      "filters[slug][$eq]": slug,
      populate: "*",
    },
    status: isDraftMode ? "draft" : "published",
    authenticated: isDraftMode,
    tags: isDraftMode ? [] : ["articles", `article-${slug}`],
    revalidate: isDraftMode ? false : 60,
  });

  const item = normalizeStrapiItem<Article>(response?.data?.[0]);
  if (item) return normalizeArticleRecord(item);

  if (isDraftMode) {
    return null;
  }

  return getFallbackArticles(locale).find((article) => article.slug === slug) ?? null;
}
