import { statistics } from "@/lib/data/fallback";
import { getRequestLocale } from "@/lib/i18n/get-locale";
import { getMessages } from "@/lib/i18n/messages";
import type { StatItem, StatItemRecord, StrapiResponse } from "@/types";
import { normalizeStrapiList } from "./client";
import { strapiFetch } from "./strapi-fetch";

function toStatItem(item: StatItem, index: number): StatItemRecord {
  return {
    id: index + 1,
    documentId: item.key,
    ...item,
  };
}

function getFallbackStats(locale: string): StatItemRecord[] {
  const t = getMessages(locale);
  const items = t.home.stats.items;

  if (items.length) {
    return items.map((item, index) =>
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

  return statistics.map((item, index) =>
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
  const response = await strapiFetch<StrapiResponse<Array<Record<string, unknown>>>>("/stats", {
    params: {
      "pagination[pageSize]": "20",
      sort: "displayOrder:asc",
    },
    tags: ["stats"],
  });

  const items = normalizeStrapiList<StatItem>(response?.data);
  return items.length ? items : getFallbackStats(locale);
}
