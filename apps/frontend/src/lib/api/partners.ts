import { getFallbackPartners } from "@/lib/i18n/fallbacks";
import { getRequestLocale } from "@/lib/i18n/get-locale";
import type { Partner, StrapiResponse } from "@/types";
import { normalizeStrapiList } from "./client";
import { strapiFetch } from "./strapi-fetch";

export async function getPartners() {
  const locale = await getRequestLocale();
  const response = await strapiFetch<StrapiResponse<Array<Record<string, unknown>>>>("/partners", {
    params: {
      sort: "displayOrder:asc",
      populate: "*",
    },
    tags: ["partners"],
  });

  const items = normalizeStrapiList<Partner>(response?.data);
  return items.length ? items : getFallbackPartners(locale);
}
