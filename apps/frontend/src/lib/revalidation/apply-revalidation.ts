import { revalidatePath, revalidateTag } from "next/cache";
import type { RevalidationPlan } from "./strapi-webhook";

export function applyRevalidation(plan: RevalidationPlan) {
  const revalidatedTags: string[] = [];
  const revalidatedPaths: string[] = [];

  for (const tag of plan.tags) {
    revalidateTag(tag, { expire: 0 });
    revalidatedTags.push(tag);
  }

  for (const path of plan.paths) {
    revalidatePath(path);
    revalidatedPaths.push(path);
  }

  if (plan.tags.includes("settings")) {
    revalidatePath("/", "layout");
    revalidatedPaths.push("/ (layout)");
  }

  return { revalidatedTags, revalidatedPaths };
}
