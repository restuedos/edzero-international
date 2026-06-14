import type { GalleryItem, StrapiResponse } from "@/types";
import { normalizeStrapiList } from "./client";
import { strapiFetch } from "./strapi-fetch";

export async function getGalleries(limit = 4) {
  const response = await strapiFetch<StrapiResponse<Array<Record<string, unknown>>>>(
    "/galleries",
    {
      params: {
        "pagination[pageSize]": String(limit),
        sort: "displayOrder:asc",
        populate: "*",
      },
      tags: ["galleries"],
    },
  );

  return normalizeStrapiList<GalleryItem>(response?.data);
}
