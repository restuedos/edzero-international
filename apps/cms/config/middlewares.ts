import type { Core } from '@strapi/strapi';

const mediaOrigins = [
  'http://localhost:9000',
  'http://127.0.0.1:9000',
  process.env.AWS_PUBLIC_URL?.replace(/\/+$/, '') || '',
].filter(Boolean);

const config: Core.Config.Middlewares = [
  'strapi::logger',
  'strapi::errors',
  {
    name: 'strapi::security',
    config: {
      contentSecurityPolicy: {
        useDefaults: true,
        directives: {
          'connect-src': ["'self'", 'https:', ...mediaOrigins],
          'img-src': ["'self'", 'data:', 'blob:', 'https:', ...mediaOrigins],
          'media-src': ["'self'", 'data:', 'blob:', 'https:', ...mediaOrigins],
          upgradeInsecureRequests: null,
        },
      },
    },
  },
  {
    name: 'strapi::cors',
    config: {
      origin: [
        'http://localhost:3000',
        'http://127.0.0.1:3000',
        process.env.FRONTEND_URL || '',
      ].filter(Boolean),
      headers: ['Content-Type', 'Authorization', 'Origin', 'Accept'],
    },
  },
  'strapi::poweredBy',
  'strapi::query',
  'strapi::body',
  'strapi::session',
  'strapi::favicon',
  'strapi::public',
];

export default config;
