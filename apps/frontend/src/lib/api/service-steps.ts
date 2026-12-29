import { PREVIEW_CONTENT_TYPES } from "@/lib/preview-context";
import { getRequestLocale } from "@/lib/i18n/get-locale";
import { getMessages } from "@/lib/i18n/messages";
import type { ServiceStep, ServiceStepItem } from "@/types";
import { strapiFetchListWithPreview, shouldUseCmsFallbacks } from "./strapi-fetch";

function toServiceStepItem(step: ServiceStep, index: number): ServiceStepItem {
  return {
    id: index + 1,
    documentId: step.key,
    ...step,
  };
}

export function getFallbackServiceSteps(locale: string): ServiceStepItem[] {
  const t = getMessages(locale);

  return t.home.journey.steps.map((step, index) =>
    toServiceStepItem(
      {
        key: `step-${step.step}`,
        stepNumber: step.step,
        label: step.label,
        title: step.title,
        description: step.description,
        detailTitle: step.detailTitle ?? null,
        detailBody: step.detailBody ?? null,
        displayOrder: index + 1,
      },
      index,
    ),
  );
}

export async function getServiceSteps() {
  const locale = await getRequestLocale();
  const items = await strapiFetchListWithPreview<ServiceStep>("/service-steps", {
    params: {
      "pagination[pageSize]": "20",
      sort: "displayOrder:asc",
      populate: "*",
    },
    tags: ["service-steps"],
    contentTypeUid: PREVIEW_CONTENT_TYPES.serviceStep,
  });
  if (items.length) return items;
  if (await shouldUseCmsFallbacks(PREVIEW_CONTENT_TYPES.serviceStep)) return getFallbackServiceSteps(locale);
  return items;
}
