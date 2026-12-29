import { PREVIEW_CONTENT_TYPES, type PreviewEntryContext } from "@/lib/preview-context";
import { getFallbackBanners } from "@/lib/i18n/fallbacks";
import { getRequestLocale } from "@/lib/i18n/get-locale";
import type { Banner } from "@/types";
import {
  fetchPreviewEntryOverlay,
  shouldMergePreviewDraft,
  strapiFetch,
  shouldUseCmsFallbacks,
} from "./strapi-fetch";
import type { StrapiResponse } from "@/types";
import { normalizeStrapiList } from "./client";

const bannerListParams = {
  "filters[isActive][$eq]": "true",
  sort: "displayOrder:asc",
  populate: "*",
} as const;

/** Published active banners for carousel sections (Join Us, etc.). */
export async function getActiveBanners() {
  const locale = await getRequestLocale();

  const response = await strapiFetch<StrapiResponse<Array<Record<string, unknown>>>>("/banners", {
    params: bannerListParams,
    tags: ["banners"],
    contentTypeUid: PREVIEW_CONTENT_TYPES.banner,
  });

  const items = normalizeStrapiList<Banner>(response?.data);
  if (items.length) return items;
  if (await shouldUseCmsFallbacks(PREVIEW_CONTENT_TYPES.banner)) return getFallbackBanners(locale);
  return items;
}

/** Hero uses the previewed banner draft in full; otherwise the first active published banner. */
export async function getHeroBanner(previewEntry: PreviewEntryContext | null) {
  const locale = await getRequestLocale();
  const isBannerPreview = previewEntry?.contentType === PREVIEW_CONTENT_TYPES.banner;

  if (isBannerPreview && (await shouldMergePreviewDraft(PREVIEW_CONTENT_TYPES.banner))) {
    const previewBanner = await fetchPreviewEntryOverlay<Banner>("/banners", {
      params: {
        populate: "*",
      },
      tags: ["banners"],
      contentTypeUid: PREVIEW_CONTENT_TYPES.banner,
    });

    if (previewBanner) {
      return previewBanner;
    }
  }

  const banners = await getActiveBanners();
  if (banners.length) {
    return banners[0];
  }

  if (await shouldUseCmsFallbacks(PREVIEW_CONTENT_TYPES.banner)) {
    return getFallbackBanners(locale)[0] ?? null;
  }

  return null;
}
