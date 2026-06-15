import type { Core } from '@strapi/strapi';

import { getPreviewPathname } from './preview';

const config = ({ env }: Core.Config.Shared.ConfigParams): Core.Config.Admin => {
  const clientUrl = env('CLIENT_URL', env('FRONTEND_URL', 'http://localhost:3000'));
  const previewSecret = env('PREVIEW_SECRET');

  return {
    auth: {
      secret: env('ADMIN_JWT_SECRET'),
    },
    apiToken: {
      salt: env('API_TOKEN_SALT'),
    },
    transfer: {
      token: {
        salt: env('TRANSFER_TOKEN_SALT'),
      },
    },
    secrets: {
      encryptionKey: env('ENCRYPTION_KEY'),
    },
    flags: {
      nps: env.bool('FLAG_NPS', false),
      promoteEE: env.bool('FLAG_PROMOTE_EE', false),
      docLinks: env.bool('FLAG_DOC_LINKS', false),
    },
    preview: {
      enabled: true,
      config: {
        allowedOrigins: [clientUrl],
        async handler(uid, { documentId, locale, status }) {
          if (!previewSecret) {
            strapi.log.warn(
              '[preview] PREVIEW_SECRET belum diset — preview URL tidak dapat dibuat.',
            );
            return null;
          }

          const document = await strapi.documents(uid as never).findOne({
            documentId,
            locale,
            fields: ['slug'],
          });

          if (!document) {
            return null;
          }

          const pathname = getPreviewPathname(uid, {
            locale,
            document: document as { slug?: string | null },
          });

          if (!pathname) {
            return null;
          }

          const urlSearchParams = new URLSearchParams({
            url: pathname,
            secret: previewSecret,
            status,
          });

          if (locale) {
            urlSearchParams.set('locale', locale);
          }

          return `${clientUrl}/api/preview?${urlSearchParams}`;
        },
      },
    },
  };
};

export default config;
