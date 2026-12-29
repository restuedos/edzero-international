import { PREVIEW_CONTENT_TYPES } from "@/lib/preview-context";
import { getRequestLocale } from "@/lib/i18n/get-locale";
import { getMessages } from "@/lib/i18n/messages";
import { getDefaultHighlightIcon } from "@/lib/lucide-icons";
import type { HomeHighlight, HomeHighlightItem } from "@/types";
import { strapiFetchListWithPreview, shouldUseCmsFallbacks } from "./strapi-fetch";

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

  const points = section === "Why Japan" ? t.home.whyJapan.points : t.home.whyEdzero.points;

  return points.map((content, index) =>
    toHighlightItem(
      {
        key: `${section.toLowerCase().replace(/\s+/g, "-")}-${index + 1}`,
        section,
        content,
        icon: getDefaultHighlightIcon(section, index),
        displayOrder: index + 1,
      },
      index,
    ),
  );
}

export async function getHomeHighlights(section: HomeHighlightSection) {
  const locale = await getRequestLocale();
  const items = await strapiFetchListWithPreview<HomeHighlight>("/home-highlights", {
    params: {
      "filters[section][$eq]": section,
      "pagination[pageSize]": "20",
      sort: "displayOrder:asc",
    },
    tags: ["home-highlights", `home-highlights-${section}`],
    contentTypeUid: PREVIEW_CONTENT_TYPES.homeHighlight,
  });

  if (items.length) return items;
  if (await shouldUseCmsFallbacks(PREVIEW_CONTENT_TYPES.homeHighlight)) {
    return getFallbackHighlights(locale, section);
  }
  return items;
}
