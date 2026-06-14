import "server-only";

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
  const STRAPI_TOKEN = process.env.STRAPI_API_TOKEN;

  const requestParams = {
    ...params,
    status,
    locale,
  };

  try {
    const response = await fetch(buildStrapiUrl(path, requestParams), {
      headers: {
        "Content-Type": "application/json",
        ...(authenticated && STRAPI_TOKEN
          ? { Authorization: `Bearer ${STRAPI_TOKEN}` }
          : {}),
        ...(authenticated ? { "strapi-encode-source-maps": "true" } : {}),
      },
      ...(authenticated
        ? { cache: "no-store" as const }
        : {
            next: {
              revalidate,
              tags,
            },
          }),
    });

    if (!response.ok) {
      return null;
    }

    return (await response.json()) as T;
  } catch {
    return null;
  }
}
