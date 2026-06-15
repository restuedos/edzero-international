import type { StrapiMedia } from "@/types";
import { getStrapiBaseUrl } from "./strapi-utils";

function resolvePublicMediaOrigin() {
  const publicUrl = process.env.NEXT_PUBLIC_MEDIA_URL?.trim();
  if (!publicUrl) return "http://localhost:9000";
  return publicUrl.replace(/\/$/, "");
}

export function getMediaUrl(url?: string | null) {
  if (!url) return null;
  const STRAPI_URL = getStrapiBaseUrl();
  const mediaOrigin = resolvePublicMediaOrigin();

  if (url.startsWith("http")) {
    return url
      .replace(/^https?:\/\/minio:9000\//, `${mediaOrigin}/`)
      .replace(/^https?:\/\/minio\//, `${mediaOrigin}/`);
  }
  return `${STRAPI_URL}${url}`;
}

export function resolveMediaUrl(media?: StrapiMedia | null) {
  if (!media) return null;
  const url =
    media.formats?.large?.url ?? media.formats?.medium?.url ?? media.url ?? null;
  return getMediaUrl(url);
}

export function normalizeStrapiItem<T>(
  item: Record<string, unknown> | null | undefined,
): (T & { id: number; documentId: string }) | null {
  if (!item) return null;

  const base = item as { id: number; documentId: string; attributes?: T };
  if (base.attributes) {
    return { id: base.id, documentId: base.documentId, ...base.attributes };
  }

  return item as T & { id: number; documentId: string };
}

export function normalizeStrapiList<T>(
  data: Array<Record<string, unknown>> | null | undefined,
) {
  if (!data) return [];
  return data
    .map((item) => normalizeStrapiItem<T>(item))
    .filter((item): item is T & { id: number; documentId: string } => Boolean(item));
}
