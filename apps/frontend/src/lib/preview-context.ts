import "server-only";

import { cookies, draftMode } from "next/headers";

export const PREVIEW_ENTRY_COOKIE = "strapi-preview-entry";

export type PreviewEntryStatus = "draft" | "published";

export type PreviewEntryContext = {
  documentId: string;
  contentType: string;
  status: PreviewEntryStatus;
};

export const PREVIEW_CONTENT_TYPES = {
  article: "api::articles.article",
  banner: "api::banners.banner",
  gallery: "api::galleries.gallery",
  homeHighlight: "api::home-highlights.home-highlight",
  partner: "api::partners.partner",
  program: "api::programs.program",
  serviceStep: "api::service-steps.service-step",
  stat: "api::stats.stat",
  team: "api::teams.team",
  testimonial: "api::testimonials.testimonial",
} as const;

export type PreviewContentType =
  (typeof PREVIEW_CONTENT_TYPES)[keyof typeof PREVIEW_CONTENT_TYPES];

function normalizePreviewStatus(value: unknown): PreviewEntryStatus {
  return value === "published" ? "published" : "draft";
}

export async function getPreviewEntryContext(): Promise<PreviewEntryContext | null> {
  const cookieStore = await cookies();
  const raw = cookieStore.get(PREVIEW_ENTRY_COOKIE)?.value;

  if (!raw) {
    return null;
  }

  try {
    const parsed = JSON.parse(raw) as Partial<PreviewEntryContext>;

    if (!parsed.documentId || !parsed.contentType) {
      return null;
    }

    return {
      documentId: parsed.documentId,
      contentType: parsed.contentType,
      status: normalizePreviewStatus(parsed.status),
    };
  } catch {
    return null;
  }
}

export async function isPreviewSessionActive(): Promise<boolean> {
  if (await getPreviewEntryContext()) {
    return true;
  }

  const { isEnabled } = await draftMode();
  return isEnabled;
}

/** True on the CMS "DRAF" preview tab — works in cross-origin iframes (unlike draftMode cookie). */
export async function isPreviewDraftTab(): Promise<boolean> {
  const previewEntry = await getPreviewEntryContext();

  if (previewEntry) {
    return previewEntry.status === "draft";
  }

  const { isEnabled: isDraftMode } = await draftMode();
  return isDraftMode;
}

export function serializePreviewEntryContext(context: PreviewEntryContext): string {
  return JSON.stringify(context);
}
