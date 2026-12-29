import { PREVIEW_CONTENT_TYPES } from "@/lib/preview-context";
import { getFallbackPrograms } from "@/lib/i18n/fallbacks";
import { getRequestLocale } from "@/lib/i18n/get-locale";
import type { Program, StrapiResponse } from "@/types";
import { normalizeStrapiItem } from "./client";
import {
  fetchPreviewEntryOverlay,
  shouldMergePreviewDraft,
  strapiFetch,
  strapiFetchListWithPreview,
  shouldUseCmsFallbacks,
} from "./strapi-fetch";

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

  const items = await strapiFetchListWithPreview<Program>("/programs", {
    params,
    tags: ["programs"],
    contentTypeUid: PREVIEW_CONTENT_TYPES.program,
  });
  const fallbacks = getFallbackPrograms(locale);
  if (items.length) return items;
  if (await shouldUseCmsFallbacks(PREVIEW_CONTENT_TYPES.program)) return fallbacks;
  return items;
}

export async function getProgramBySlug(slug: string) {
  const locale = await getRequestLocale();

  if (await shouldMergePreviewDraft(PREVIEW_CONTENT_TYPES.program)) {
    const draftProgram = await fetchPreviewEntryOverlay<Program>("/programs", {
      params: {
        populate: "*",
      },
      tags: ["programs"],
      contentTypeUid: PREVIEW_CONTENT_TYPES.program,
    });

    if (draftProgram?.slug === slug) {
      return draftProgram;
    }
  }

  const response = await strapiFetch<StrapiResponse<Array<Record<string, unknown>>>>("/programs", {
    params: {
      "filters[slug][$eq]": slug,
      populate: "*",
    },
    tags: ["programs", `program-${slug}`],
    contentTypeUid: PREVIEW_CONTENT_TYPES.program,
  });

  const item = normalizeStrapiItem<Program>(response?.data?.[0]);
  if (item) return item;

  if (await shouldUseCmsFallbacks(PREVIEW_CONTENT_TYPES.program)) {
    const fallbacks = getFallbackPrograms(locale);
    return fallbacks.find((program) => program.slug === slug) ?? null;
  }

  return null;
}
