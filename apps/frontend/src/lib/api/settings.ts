import { getFallbackSettings } from "@/lib/i18n/fallbacks";
import { getRequestLocale } from "@/lib/i18n/get-locale";
import type { GlobalSettings, StrapiResponse } from "@/types";
import { normalizeStrapiItem } from "./client";
import { strapiFetch } from "./strapi-fetch";

export async function getGlobalSettings() {
  const locale = await getRequestLocale();
  const response = await strapiFetch<StrapiResponse<Record<string, unknown>>>("/global-setting", {
    params: { populate: "*" },
    tags: ["settings"],
    revalidate: 60,
  });

  const item = normalizeStrapiItem<GlobalSettings>(response?.data as Record<string, unknown>);
  if (item) return item;
  return getFallbackSettings(locale);
}
