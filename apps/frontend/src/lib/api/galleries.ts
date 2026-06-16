import { PREVIEW_CONTENT_TYPES } from "@/lib/preview-context";
import type { GalleryItem } from "@/types";
import { strapiFetchListWithPreview } from "./strapi-fetch";

export async function getGalleries(limit = 4) {
  return strapiFetchListWithPreview<GalleryItem>("/galleries", {
    params: {
      "pagination[pageSize]": String(limit),
      sort: "displayOrder:asc",
      populate: "*",
    },
    tags: ["galleries"],
    contentTypeUid: PREVIEW_CONTENT_TYPES.gallery,
  });
}
