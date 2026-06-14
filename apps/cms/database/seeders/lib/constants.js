'use strict';

const ROLE_CODES = {
  SUPER_ADMIN: 'strapi-super-admin',
  CONTENT_ADMIN: 'ijef-content-admin',
  DEVELOPER: 'ijef-developer',
};

const PUBLIC_CONTENT_TYPES = [
  'api::programs.program',
  'api::articles.article',
  'api::teams.team',
  'api::partners.partner',
  'api::testimonials.testimonial',
  'api::banners.banner',
  'api::galleries.gallery',
  'api::global-setting.global-setting',
  'api::service-steps.service-step',
  'api::home-highlights.home-highlight',
  'api::stats.stat',
];

const IJEF_CONTENT_SUBJECTS = [...PUBLIC_CONTENT_TYPES];

const UPLOAD_PERMISSIONS = [
  { action: 'plugin::upload.read' },
  { action: 'plugin::upload.configure-view' },
  { action: 'plugin::upload.assets.create' },
  { action: 'plugin::upload.assets.update' },
  { action: 'plugin::upload.assets.download' },
  { action: 'plugin::upload.assets.copy-link' },
];

/** Required for Content Manager with i18n (locale picker, localized entries). */
const IJEF_ADMIN_EXTRA_PERMISSIONS = [{ action: 'plugin::i18n.locale.read' }];

const CONTENT_TYPE_BUILDER_PERMISSIONS = [{ action: 'plugin::content-type-builder.read' }];

module.exports = {
  ROLE_CODES,
  PUBLIC_CONTENT_TYPES,
  IJEF_CONTENT_SUBJECTS,
  IJEF_ADMIN_EXTRA_PERMISSIONS,
  UPLOAD_PERMISSIONS,
  CONTENT_TYPE_BUILDER_PERMISSIONS,
};
