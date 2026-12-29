import type { Core } from '@strapi/strapi';

const NAME = 'Frontend (managed by STRAPI_API_TOKEN)';

/** Content the frontend may read for draft previews. */
const PREVIEWABLE = [
  'articles.article',
  'banners.banner',
  'galleries.gallery',
  'global-setting.global-setting',
  'home-highlights.home-highlight',
  'partners.partner',
  'programs.program',
  'service-steps.service-step',
  'stats.stat',
  'teams.team',
  'testimonials.testimonial',
];

/**
 * Keeps a least-privilege API token in step with STRAPI_API_TOKEN, which the frontend
 * uses to submit the contact form and to read drafts.
 */
export async function ensureFrontendApiToken(strapi: Core.Strapi) {
  const accessKey = process.env.STRAPI_API_TOKEN?.trim();
  if (!accessKey || accessKey.length < 32 || accessKey.includes('change-me')) {
    strapi.log.warn('[api-token] STRAPI_API_TOKEN is missing or a placeholder; the contact form cannot submit.');
    return;
  }

  const permissions = [
    'api::contact-inquiries.contact-inquiry.create',
    ...PREVIEWABLE.flatMap((name) => [`api::${name}.find`, `api::${name}.findOne`]),
  ].filter((action) => strapi.contentAPI.permissions.providers.action.has(action));

  const tokens = strapi.service('admin::api-token');
  const hashed = tokens.hash(accessKey);
  const existing = await strapi.db.query('admin::api-token').findOne({ where: { name: NAME } });

  const token = existing
    ? await strapi.db.query('admin::api-token').update({ where: { id: existing.id }, data: { accessKey: hashed } })
    : await strapi.db.query('admin::api-token').create({
        data: { name: NAME, type: 'custom', kind: 'content-api', description: NAME, accessKey: hashed },
      });

  await strapi.db.query('admin::api-token-permission').deleteMany({ where: { token: token.id } });
  for (const action of permissions) {
    await strapi.db.query('admin::api-token-permission').create({ data: { action, token: token.id } });
  }
}
