import { getFallbackTeams } from "@/lib/i18n/fallbacks";
import { getRequestLocale } from "@/lib/i18n/get-locale";
import type { StrapiResponse, TeamMember } from "@/types";
import { normalizeStrapiList } from "./client";
import { strapiFetch } from "./strapi-fetch";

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

  const response = await strapiFetch<StrapiResponse<Array<Record<string, unknown>>>>("/teams", {
    params,
    tags: ["teams"],
  });

  const items = normalizeStrapiList<TeamMember>(response?.data);
  return items.length ? items : getFallbackTeams(locale);
}
