import { getFallbackTestimonials } from "@/lib/i18n/fallbacks";
import { getRequestLocale } from "@/lib/i18n/get-locale";
import type { StrapiResponse, Testimonial } from "@/types";
import { normalizeStrapiList } from "./client";
import { strapiFetch } from "./strapi-fetch";

export async function getTestimonials() {
  const locale = await getRequestLocale();
  const response = await strapiFetch<StrapiResponse<Array<Record<string, unknown>>>>("/testimonials", {
    params: {
      sort: "displayOrder:asc",
      populate: "*",
    },
    tags: ["testimonials"],
  });

  const items = normalizeStrapiList<Testimonial>(response?.data);
  return items.length ? items : getFallbackTestimonials(locale);
}
