import type { Core } from '@strapi/strapi';

const mediaOrigins = [
  'http://localhost:9000',
  'http://127.0.0.1:9000',
  process.env.AWS_PUBLIC_URL?.replace(/\/+$/, '') || '',
].filter(Boolean);

const frontendOrigins = [
  process.env.FRONTEND_URL || '',
  process.env.CLIENT_URL || '',
  'http://localhost:3000',
  'http://127.0.0.1:3000',
]
  .filter(Boolean)
  .map((value) => {
    try {
      return new URL(value).origin;
    } catch {
      return value;
    }
  });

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
          'frame-src': ["'self'", ...frontendOrigins],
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
  'strapi::query',
  'strapi::body',
  'strapi::session',
  'strapi::favicon',
  'strapi::public',
];

export default config;
