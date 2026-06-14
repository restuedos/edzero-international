const STRAPI_URL = process.env.STRAPI_API_URL || "http://localhost:1337";

export type StrapiFetchOptions = {
  params?: Record<string, string | number | boolean | undefined>;
  locale?: string;
  tags?: string[];
  revalidate?: number | false;
  status?: "draft" | "published";
  authenticated?: boolean;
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
