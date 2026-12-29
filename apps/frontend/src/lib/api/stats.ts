import { PREVIEW_CONTENT_TYPES } from "@/lib/preview-context";
import { getRequestLocale } from "@/lib/i18n/get-locale";
import { getMessages } from "@/lib/i18n/messages";
import type { StatItem, StatItemRecord } from "@/types";
import { strapiFetchListWithPreview, shouldUseCmsFallbacks } from "./strapi-fetch";

function toStatItem(item: StatItem, index: number): StatItemRecord {
  return {
    id: index + 1,
    documentId: item.key,
    ...item,
  };
}

function getFallbackStats(locale: string): StatItemRecord[] {
  const t = getMessages(locale);

  return t.home.stats.items.map((item, index) =>
    toStatItem(
      {
        key: `stat-${index + 1}`,
        value: item.value,
        label: item.label,
        displayOrder: index + 1,
      },
      index,
    ),
  );
}

export async function getStats() {
  const locale = await getRequestLocale();
  const items = await strapiFetchListWithPreview<StatItem>("/stats", {
    params: {
      "pagination[pageSize]": "20",
      sort: "displayOrder:asc",
    },
    tags: ["stats"],
    contentTypeUid: PREVIEW_CONTENT_TYPES.stat,
  });
  if (items.length) return items;
  if (await shouldUseCmsFallbacks(PREVIEW_CONTENT_TYPES.stat)) return getFallbackStats(locale);
  return items;
}
