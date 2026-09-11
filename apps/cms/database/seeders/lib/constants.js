'use strict';

const ROLE_CODES = {
  SUPER_ADMIN: 'strapi-super-admin',
  CONTENT_ADMIN: 'edzero-content-admin',
  DEVELOPER: 'edzero-developer',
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

/** Admin-only in CMS; submissions go through authenticated Next.js server action. */
const CONTACT_INQUIRY_SUBJECT = 'api::contact-inquiries.contact-inquiry';

const PUBLIC_CREATE_ONLY_TYPES = [];

const EDZERO_CONTENT_SUBJECTS = [...PUBLIC_CONTENT_TYPES, CONTACT_INQUIRY_SUBJECT];

const UPLOAD_PERMISSIONS = [
  { action: 'plugin::upload.read' },
  { action: 'plugin::upload.configure-view' },
  { action: 'plugin::upload.assets.create' },
  { action: 'plugin::upload.assets.update' },
  { action: 'plugin::upload.assets.download' },
  { action: 'plugin::upload.assets.copy-link' },
];

/** Required for Content Manager with i18n (locale picker, localized entries). */
const EDZERO_ADMIN_EXTRA_PERMISSIONS = [{ action: 'plugin::i18n.locale.read' }];

const CONTENT_TYPE_BUILDER_PERMISSIONS = [{ action: 'plugin::content-type-builder.read' }];

module.exports = {
  ROLE_CODES,
  PUBLIC_CONTENT_TYPES,
  CONTACT_INQUIRY_SUBJECT,
  PUBLIC_CREATE_ONLY_TYPES,
  EDZERO_CONTENT_SUBJECTS,
  EDZERO_ADMIN_EXTRA_PERMISSIONS,
  UPLOAD_PERMISSIONS,
  CONTENT_TYPE_BUILDER_PERMISSIONS,
};
