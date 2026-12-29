import { PREVIEW_CONTENT_TYPES } from "@/lib/preview-context";
import { getFallbackPartners } from "@/lib/i18n/fallbacks";
import { getRequestLocale } from "@/lib/i18n/get-locale";
import type { Partner } from "@/types";
import { strapiFetchListWithPreview, shouldUseCmsFallbacks } from "./strapi-fetch";

export async function getPartners() {
  const locale = await getRequestLocale();
  const items = await strapiFetchListWithPreview<Partner>("/partners", {
    params: {
      sort: "displayOrder:asc",
      populate: "*",
    },
    tags: ["partners"],
    contentTypeUid: PREVIEW_CONTENT_TYPES.partner,
  });
  if (items.length) return items;
  if (await shouldUseCmsFallbacks(PREVIEW_CONTENT_TYPES.partner)) return getFallbackPartners(locale);
  return items;
}
