import { PREVIEW_CONTENT_TYPES } from "@/lib/preview-context";
import type { GalleryItem } from "@/types";
import { strapiFetchListWithPreview } from "./strapi-fetch";

const GALLERY_PAGE_SIZE = 100;

/** Published gallery items marked active in CMS (no locale variants). */
export async function getActiveGalleries() {
  return strapiFetchListWithPreview<GalleryItem>("/galleries", {
    params: {
      "filters[isActive][$eq]": "true",
      "pagination[pageSize]": String(GALLERY_PAGE_SIZE),
      sort: "displayOrder:asc",
      populate: "*",
    },
    tags: ["galleries"],
    contentTypeUid: PREVIEW_CONTENT_TYPES.gallery,
  });
}
