import { draftMode } from "next/headers";
import { getFallbackArticles } from "@/lib/i18n/fallbacks";
import {
  isArticleCategory,
  normalizeCategorySlug,
} from "@/lib/i18n/article-categories";
import { getRequestLocale } from "@/lib/i18n/get-locale";
import type { Article, ArticleItem, StrapiResponse } from "@/types";
import { normalizeStrapiItem, normalizeStrapiList } from "./client";
import { strapiFetch } from "./strapi-fetch";

type ArticleFilters = {
  category?: string;
  featured?: boolean;
  search?: string;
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
) {
  const response = await strapiFetch<StrapiResponse<Array<Record<string, unknown>>>>("/articles", {
    params: {
      "filters[slug][$eq]": slug,
      populate: "*",
    },
    status,
    authenticated,
    tags: status === "draft" ? [] : ["articles", `article-${slug}`],
    revalidate: status === "draft" ? false : 60,
  });

  const item = normalizeStrapiItem<Article>(response?.data?.[0]);
  return item ? normalizeArticleRecord(item) : null;
}

export async function getArticleBySlug(slug: string) {
  const locale = await getRequestLocale();
  const { isEnabled: isDraftMode } = await draftMode();
  const hasApiToken = Boolean(process.env.STRAPI_API_TOKEN?.trim());

  if (isDraftMode && hasApiToken) {
    const draftArticle = await fetchArticleBySlug(slug, "draft", true);
    if (draftArticle) {
      return draftArticle;
    }
  }

  const publishedArticle = await fetchArticleBySlug(slug, "published", false);
  if (publishedArticle) {
    return publishedArticle;
  }

  if (isDraftMode) {
    return null;
  }

  return getFallbackArticles(locale).find((article) => article.slug === slug) ?? null;
}
