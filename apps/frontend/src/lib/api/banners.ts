import { getFallbackBanners } from "@/lib/i18n/fallbacks";
import { getRequestLocale } from "@/lib/i18n/get-locale";
import type { Banner, StrapiResponse } from "@/types";
import { normalizeStrapiList } from "./client";
import { strapiFetch } from "./strapi-fetch";

export async function getActiveBanners() {
  const locale = await getRequestLocale();
  const response = await strapiFetch<StrapiResponse<Array<Record<string, unknown>>>>("/banners", {
    params: {
      "filters[isActive][$eq]": "true",
      sort: "displayOrder:asc",
      populate: "*",
    },
    tags: ["banners"],
  });

  const items = normalizeStrapiList<Banner>(response?.data);
  return items.length ? items : getFallbackBanners(locale);
}
