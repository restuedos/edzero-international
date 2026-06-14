import { whyIjefPoints, whyJapanPoints } from "@/lib/data/fallback";
import { getRequestLocale } from "@/lib/i18n/get-locale";
import { getMessages } from "@/lib/i18n/messages";
import type { HomeHighlight, HomeHighlightItem, StrapiResponse } from "@/types";
import { normalizeStrapiList } from "./client";
import { strapiFetch } from "./strapi-fetch";

type HomeHighlightSection = HomeHighlight["section"];

function toHighlightItem(item: HomeHighlight, index: number): HomeHighlightItem {
  return {
    id: index + 1,
    documentId: item.key,
    ...item,
  };
}

function getFallbackHighlights(locale: string, section: HomeHighlightSection): HomeHighlightItem[] {
  const t = getMessages(locale);

  if (section === "Services Page") {
    return t.services.items.map((item, index) =>
      toHighlightItem(
        {
          key: `service-page-${index + 1}`,
          section,
          title: item.title,
          content: item.description,
          displayOrder: index + 1,
        },
        index,
      ),
    );
  }

  const points =
    section === "Why Japan"
      ? t.home.whyJapan.points.length
        ? t.home.whyJapan.points
        : whyJapanPoints
      : t.home.whyIjef.points.length
        ? t.home.whyIjef.points
        : whyIjefPoints;

  return points.map((content, index) =>
    toHighlightItem(
      {
        key: `${section.toLowerCase().replace(/\s+/g, "-")}-${index + 1}`,
        section,
        content,
        displayOrder: index + 1,
      },
      index,
    ),
  );
}

export async function getHomeHighlights(section: HomeHighlightSection) {
  const locale = await getRequestLocale();
  const response = await strapiFetch<StrapiResponse<Array<Record<string, unknown>>>>(
    "/home-highlights",
    {
      params: {
        "filters[section][$eq]": section,
        "pagination[pageSize]": "20",
        sort: "displayOrder:asc",
      },
      tags: ["home-highlights", `home-highlights-${section}`],
    },
  );

  const items = normalizeStrapiList<HomeHighlight>(response?.data);
  return items.length ? items : getFallbackHighlights(locale, section);
}
