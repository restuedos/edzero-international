import { PREVIEW_CONTENT_TYPES } from "@/lib/preview-context";
import { getFallbackTestimonials } from "@/lib/i18n/fallbacks";
import { getRequestLocale } from "@/lib/i18n/get-locale";
import type { Testimonial } from "@/types";
import { strapiFetchListWithPreview, shouldUseCmsFallbacks } from "./strapi-fetch";

export async function getTestimonials() {
  const locale = await getRequestLocale();
  const items = await strapiFetchListWithPreview<Testimonial>("/testimonials", {
    params: {
      sort: "displayOrder:asc",
      populate: "*",
    },
    tags: ["testimonials"],
    contentTypeUid: PREVIEW_CONTENT_TYPES.testimonial,
  });
  if (items.length) return items;
  if (await shouldUseCmsFallbacks(PREVIEW_CONTENT_TYPES.testimonial)) return getFallbackTestimonials(locale);
  return items;
}
