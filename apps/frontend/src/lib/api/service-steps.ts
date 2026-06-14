import { journeySteps } from "@/lib/data/fallback";
import { getRequestLocale } from "@/lib/i18n/get-locale";
import { getMessages } from "@/lib/i18n/messages";
import type { ServiceStep, ServiceStepItem, StrapiResponse } from "@/types";
import { normalizeStrapiList } from "./client";
import { strapiFetch } from "./strapi-fetch";

function toServiceStepItem(step: ServiceStep, index: number): ServiceStepItem {
  return {
    id: index + 1,
    documentId: step.key,
    ...step,
  };
}

export function getFallbackServiceSteps(locale: string): ServiceStepItem[] {
  const t = getMessages(locale);
  const cmsSteps = t.home.journey.steps;

  if (cmsSteps.length) {
    return cmsSteps.map((step, index) =>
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

  return journeySteps.map((step, index) =>
    toServiceStepItem(
      {
        key: `step-${step.step}`,
        stepNumber: step.step,
        label: step.label,
        title: step.title,
        description: step.description,
        displayOrder: index + 1,
      },
      index,
    ),
  );
}

export async function getServiceSteps() {
  const locale = await getRequestLocale();
  const response = await strapiFetch<StrapiResponse<Array<Record<string, unknown>>>>(
    "/service-steps",
    {
      params: {
        "pagination[pageSize]": "20",
        sort: "displayOrder:asc",
        populate: "*",
      },
      tags: ["service-steps"],
    },
  );

  const items = normalizeStrapiList<ServiceStep>(response?.data);
  return items.length ? items : getFallbackServiceSteps(locale);
}
