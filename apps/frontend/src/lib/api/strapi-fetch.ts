import "server-only";

import { draftMode } from "next/headers";
import { getDefaultLocale, getRequestLocale } from "@/lib/i18n/get-locale";
import { buildStrapiUrl, type StrapiFetchOptions } from "./strapi-utils";

export async function strapiFetch<T>(
  path: string,
  options: StrapiFetchOptions = {},
): Promise<T | null> {
  const {
    params,
    tags = [],
    revalidate = 60,
    status = "published",
    authenticated = false,
    locale: localeOption,
  } = options;

  const locale = localeOption ?? (await getRequestLocale()) ?? getDefaultLocale();
  const STRAPI_TOKEN = process.env.STRAPI_API_TOKEN?.trim();
  const useAuthenticatedRequest = authenticated && Boolean(STRAPI_TOKEN);
  const { isEnabled: isDraftMode } = await draftMode();
  const useSourceMaps = useAuthenticatedRequest && isDraftMode;

  const requestParams = {
    ...params,
    status,
    locale,
  };

  try {
    const response = await fetch(buildStrapiUrl(path, requestParams), {
      headers: {
        "Content-Type": "application/json",
        ...(useAuthenticatedRequest
          ? { Authorization: `Bearer ${STRAPI_TOKEN}` }
          : {}),
        ...(useSourceMaps ? { "strapi-encode-source-maps": "true" } : {}),
      },
      ...(useAuthenticatedRequest
        ? { cache: "no-store" as const }
        : {
            next: {
              revalidate,
              tags,
            },
          }),
    });

    if (!response.ok) {
      console.error(
        `[strapiFetch] ${response.status} ${response.statusText} for ${path}`,
      );
      return null;
    }

    return (await response.json()) as T;
  } catch (error) {
    console.error(`[strapiFetch] request failed for ${path}`, error);
    return null;
  }
}
