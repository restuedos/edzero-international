import { getFallbackPrograms } from "@/lib/i18n/fallbacks";
import { getRequestLocale } from "@/lib/i18n/get-locale";
import { fallbackPrograms } from "@/lib/data/fallback";
import type { Program, StrapiResponse } from "@/types";
import { normalizeStrapiItem, normalizeStrapiList } from "./client";
import { strapiFetch } from "./strapi-fetch";

export async function getPrograms(filters?: { category?: string; featured?: boolean }) {
  const locale = await getRequestLocale();
  const params: Record<string, string> = {
    "pagination[pageSize]": "50",
    sort: "displayOrder:asc",
    populate: "*",
  };

  if (filters?.category) {
    params["filters[category][$eq]"] = filters.category;
  }

  if (filters?.featured) {
    params["filters[isFeatured][$eq]"] = "true";
  }

  const response = await strapiFetch<StrapiResponse<Array<Record<string, unknown>>>>("/programs", {
    params,
    status: "published",
    tags: ["programs"],
  });

  const items = normalizeStrapiList<Program>(response?.data);
  const fallbacks = getFallbackPrograms(locale);
  return items.length ? items : fallbacks.length ? fallbacks : fallbackPrograms;
}

export async function getProgramBySlug(slug: string) {
  const locale = await getRequestLocale();
  const response = await strapiFetch<StrapiResponse<Array<Record<string, unknown>>>>("/programs", {
    params: {
      "filters[slug][$eq]": slug,
      populate: "*",
    },
    status: "published",
    tags: ["programs", `program-${slug}`],
  });

  const item = normalizeStrapiItem<Program>(response?.data?.[0]);
  if (item) return item;

  const fallbacks = getFallbackPrograms(locale);
  return fallbacks.find((program) => program.slug === slug) ?? null;
}
