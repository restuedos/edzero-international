import { applyRevalidation } from "@/lib/revalidation/apply-revalidation";
import {
  resolveRevalidationPlan,
  type StrapiWebhookPayload,
  uniquePlan,
} from "@/lib/revalidation/strapi-webhook";
import {
  getRevalidationSecret,
  isValidRevalidationSecret,
  readSecretFromRequest,
} from "@/lib/revalidation/verify-secret";

export async function POST(request: Request) {
  if (!getRevalidationSecret()) {
    return Response.json(
      { error: "REVALIDATION_SECRET is not configured on the frontend server." },
      { status: 503 },
    );
  }

  if (!isValidRevalidationSecret(readSecretFromRequest(request))) {
    return Response.json({ error: "Invalid revalidation secret." }, { status: 401 });
  }

  let payload: StrapiWebhookPayload;

  try {
    payload = (await request.json()) as StrapiWebhookPayload;
  } catch {
    return Response.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const plan = resolveRevalidationPlan(payload);

  if (!plan) {
    return Response.json({
      revalidated: false,
      message: "Event ignored (no cache tags mapped).",
      event: payload.event ?? null,
      uid: payload.uid ?? null,
    });
  }

  const normalized = uniquePlan(plan);
  const { revalidatedTags, revalidatedPaths } = applyRevalidation(normalized);

  return Response.json({
    revalidated: true,
    event: payload.event ?? null,
    uid: payload.uid ?? payload.model ?? null,
    tags: revalidatedTags,
    paths: revalidatedPaths,
  });
}
