import { PREVIEW_CONTENT_TYPES } from "@/lib/preview-context";
import { getFallbackTeams } from "@/lib/i18n/fallbacks";
import { getRequestLocale } from "@/lib/i18n/get-locale";
import type { TeamMember } from "@/types";
import { strapiFetchListWithPreview, shouldUseCmsFallbacks } from "./strapi-fetch";

export async function getTeams(filters?: { department?: string; country?: string }) {
  const locale = await getRequestLocale();
  const params: Record<string, string> = {
    "pagination[pageSize]": "100",
    sort: "displayOrder:asc",
    populate: "*",
  };

  if (filters?.department) {
    params["filters[department][$eq]"] = filters.department;
  }

  if (filters?.country) {
    params["filters[country][$eq]"] = filters.country;
  }

  const items = await strapiFetchListWithPreview<TeamMember>("/teams", {
    params,
    tags: ["teams"],
    contentTypeUid: PREVIEW_CONTENT_TYPES.team,
  });

  if (items.length) return items;
  if (await shouldUseCmsFallbacks(PREVIEW_CONTENT_TYPES.team)) return getFallbackTeams(locale);
  return items;
}
