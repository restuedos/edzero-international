import "server-only";

import { unstable_noStore as noStore } from "next/cache";
import { getPreviewEntryContext, isPreviewDraftTab } from "@/lib/preview-context";
import { getDefaultLocale, getRequestLocale } from "@/lib/i18n/get-locale";
import { cleanStegaString } from "@/lib/strapi/source-maps";
import { normalizeStrapiItem, normalizeStrapiList } from "./client";
import { buildStrapiUrl, type StrapiFetchOptions } from "./strapi-utils";
import type { StrapiResponse } from "@/types";

/** Stega metadata breaks strict enum comparisons (e.g. team department filters). */
function cleanOverlayItem<T extends { id: number; documentId: string }>(item: T): T {
  const cleaned = { ...item } as Record<string, unknown>;

  for (const [key, value] of Object.entries(cleaned)) {
    if (typeof value === "string") {
      cleaned[key] = cleanStegaString(value);
    }
  }

  return cleaned as T;
}

export async function isDraftPreviewActive(): Promise<boolean> {
  return (
    (await isPreviewDraftTab()) && Boolean(process.env.STRAPI_API_TOKEN?.trim())
  );
}

/** Static i18n fallbacks mask CMS draft content during Strapi preview. */
export async function shouldUseCmsFallbacks(contentTypeUid?: string): Promise<boolean> {
  const previewEntry = await getPreviewEntryContext();

  if (previewEntry) {
    return contentTypeUid !== previewEntry.contentType;
  }

  return !(await isDraftPreviewActive());
}

export async function shouldMergePreviewDraft(contentTypeUid?: string): Promise<boolean> {
  const previewEntry = await getPreviewEntryContext();

  return Boolean(
    process.env.STRAPI_API_TOKEN?.trim() &&
      previewEntry &&
      previewEntry.status === "draft" &&
      contentTypeUid &&
      previewEntry.contentType === contentTypeUid,
  );
}

export function mergePreviewEntry<T extends { documentId: string; displayOrder?: number }>(
  items: T[],
  overlay: T | null,
): T[] {
  if (!overlay) {
    return items;
  }

  const index = items.findIndex((item) => item.documentId === overlay.documentId);

  if (index >= 0) {
    const merged = [...items];
    merged[index] = overlay;
    return merged;
  }

  return [...items, overlay].sort(
    (a, b) => (a.displayOrder ?? Number.MAX_SAFE_INTEGER) - (b.displayOrder ?? Number.MAX_SAFE_INTEGER),
  );
}

export async function fetchPreviewEntryOverlay<T>(
  path: string,
  options: StrapiFetchOptions & { contentTypeUid: string },
): Promise<(T & { id: number; documentId: string }) | null> {
  if (!(await shouldMergePreviewDraft(options.contentTypeUid))) {
    return null;
  }

  noStore();

  const previewEntry = await getPreviewEntryContext();
  const token = process.env.STRAPI_API_TOKEN?.trim();

  if (!previewEntry || !token) {
    return null;
  }

  const locale = (await getRequestLocale()) ?? getDefaultLocale();
  const overlayParams: StrapiFetchOptions["params"] = {
    status: "draft",
    locale,
    "filters[documentId][$eq]": previewEntry.documentId,
  };

  if (options.params) {
    for (const [key, value] of Object.entries(options.params)) {
      if (value === undefined) continue;

      if (key === "populate" || key.startsWith("pagination") || key.startsWith("sort")) {
        overlayParams[key] = value;
        continue;
      }

      if (key.startsWith("filters[section]")) {
        overlayParams[key] = value;
      }
    }
  }

  try {
    const response = await fetch(buildStrapiUrl(path, overlayParams), {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    });

    if (!response.ok) {
      console.error(
        `[fetchPreviewEntryOverlay] ${response.status} ${response.statusText} for ${path}`,
      );
      return null;
    }

    const json = (await response.json()) as StrapiResponse<Array<Record<string, unknown>>>;
    const item = normalizeStrapiItem<T>(json.data?.[0]);

    return item ? cleanOverlayItem(item) : null;
  } catch (error) {
    console.error(`[fetchPreviewEntryOverlay] request failed for ${path}`, error);
    return null;
  }
}

/** Published list with the focused preview entry replaced by its draft version. */
export async function strapiFetchListWithPreview<T>(
  path: string,
  options: StrapiFetchOptions & { contentTypeUid: string },
): Promise<Array<T & { id: number; documentId: string }>> {
  if (await shouldMergePreviewDraft(options.contentTypeUid)) {
    noStore();
  }

  const response = await strapiFetch<StrapiResponse<Array<Record<string, unknown>>>>(path, options);
  const items = normalizeStrapiList<T>(response?.data);
  const overlay = await fetchPreviewEntryOverlay<T>(path, options);

  return mergePreviewEntry(items, overlay);
}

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
    contentTypeUid,
    previewEntryOnly = false,
  } = options;

  const locale = localeOption ?? (await getRequestLocale()) ?? getDefaultLocale();
  const STRAPI_TOKEN = process.env.STRAPI_API_TOKEN?.trim();
  const previewEntry = await getPreviewEntryContext();
  const isFocusedPreviewEntry = Boolean(
    previewEntry && contentTypeUid && previewEntry.contentType === contentTypeUid,
  );
  const useDraftEntry = previewEntry?.status === "draft";
  const fetchDraftEntry = previewEntry ? useDraftEntry : false;

  let effectiveStatus = status;
  let useAuthenticatedRequest = authenticated && Boolean(STRAPI_TOKEN);
  let useSourceMaps = false;
  let bypassCache = false;

  if (isFocusedPreviewEntry && previewEntry) {
    if (previewEntryOnly) {
      effectiveStatus = fetchDraftEntry ? "draft" : "published";
      useAuthenticatedRequest = Boolean(STRAPI_TOKEN);
      useSourceMaps = fetchDraftEntry && Boolean(STRAPI_TOKEN);
      bypassCache = true;
    } else {
      effectiveStatus = "published";
      bypassCache = true;
    }
  } else if (previewEntry) {
    effectiveStatus = "published";
  }

  if (bypassCache) {
    noStore();
  }

  const requestParams: Record<string, string | number | boolean | undefined> = {
    ...params,
    status: effectiveStatus,
    locale,
  };

  if (isFocusedPreviewEntry && previewEntry && previewEntryOnly) {
    requestParams["filters[documentId][$eq]"] = previewEntry.documentId;
  }

  try {
    const response = await fetch(buildStrapiUrl(path, requestParams), {
      headers: {
        "Content-Type": "application/json",
        ...(useAuthenticatedRequest
          ? { Authorization: `Bearer ${STRAPI_TOKEN}` }
          : {}),
        ...(useSourceMaps ? { "strapi-encode-source-maps": "true" } : {}),
      },
      ...(useAuthenticatedRequest || bypassCache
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
