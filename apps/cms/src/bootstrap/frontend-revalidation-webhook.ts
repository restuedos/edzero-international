import type { Core } from '@strapi/strapi';

const WEBHOOK_NAME = 'Frontend revalidation';

const REVALIDATION_EVENTS = [
  'entry.create',
  'entry.update',
  'entry.delete',
  'entry.publish',
  'entry.unpublish',
] as const;

function getRevalidationUrl() {
  return (
    process.env.FRONTEND_REVALIDATION_URL?.trim() || 'http://frontend:3000/api/revalidate'
  );
}

/**
 * Ensure Strapi sends cache invalidation requests to the Next.js frontend after
 * content changes. Uses the internal Docker URL by default because
 * https://lpk.edzero.test resolves to 127.0.0.1 inside the CMS container.
 */
export async function ensureFrontendRevalidationWebhook(strapi: Core.Strapi) {
  const secret = process.env.REVALIDATION_SECRET?.trim();
  const url = getRevalidationUrl();

  if (!secret) {
    strapi.log.info(
      '[revalidation] REVALIDATION_SECRET unset — skipping frontend revalidation webhook.',
    );
    return;
  }

  const store = strapi.get('webhookStore');
  const runner = strapi.get('webhookRunner');
  const existingWebhooks = await store.findWebhooks();
  const existing =
    existingWebhooks.find((webhook) => webhook.name === WEBHOOK_NAME) ??
    existingWebhooks.find((webhook) => webhook.url === url);

  const webhookData = {
    id: existing?.id ?? '',
    name: WEBHOOK_NAME,
    url,
    headers: {
      'x-revalidation-secret': secret,
    },
    events: [...REVALIDATION_EVENTS],
    isEnabled: true,
  };

  if (existing) {
    const updated = await store.updateWebhook(existing.id, webhookData);
    if (updated) {
      runner.update(updated);
    }
    strapi.log.info(`[revalidation] Updated webhook → ${url}`);
    return;
  }

  const created = await store.createWebhook(webhookData);
  runner.add(created);
  strapi.log.info(`[revalidation] Created webhook → ${url}`);
}
