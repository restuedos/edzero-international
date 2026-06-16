const STRAPI_URL = process.env.STRAPI_API_URL || "http://localhost:1337";

function resolveStrapiOrigin(
  ...candidates: Array<string | undefined>
): string {
  for (const value of candidates) {
    if (!value?.trim()) continue;

    try {
      return new URL(value).origin;
    } catch {
      // try next candidate
    }
  }

  return "http://localhost:1337";
}

export function getStrapiAdminOrigin() {
  return resolveStrapiOrigin(
    process.env.STRAPI_ADMIN_URL,
    process.env.NEXT_PUBLIC_STRAPI_URL,
    process.env.STRAPI_API_URL,
  );
}

export function getStrapiPublicOrigin() {
  return resolveStrapiOrigin(process.env.NEXT_PUBLIC_STRAPI_URL, process.env.STRAPI_API_URL);
}

export type StrapiFetchOptions = {
  params?: Record<string, string | number | boolean | undefined>;
  locale?: string;
  tags?: string[];
  revalidate?: number | false;
  status?: "draft" | "published";
  authenticated?: boolean;
  /** Strapi content-type UID — scopes preview to the entry opened from the CMS. */
  contentTypeUid?: string;
  /** Fetch only the focused preview entry (draft on the DRAF tab). */
  previewEntryOnly?: boolean;
};

export function buildStrapiUrl(path: string, params?: StrapiFetchOptions["params"]) {
  const url = new URL(`/api${path}`, STRAPI_URL);

  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined) {
        url.searchParams.set(key, String(value));
      }
    });
  }

  return url.toString();
}

export function getStrapiBaseUrl() {
  return STRAPI_URL;
}
