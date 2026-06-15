import path from 'path';
import { factories } from '@strapi/strapi';

const limits = require(path.join(
  process.cwd(),
  '../shared/contact-inquiry-limits.json',
)) as {
  name: { min: number; max: number };
  email: { max: number };
  phone: { max: number };
  subject: { min: number; max: number };
  message: { min: number; max: number };
  visitorLocale: { max: number };
};

const ALLOWED_LOCALES = new Set(['id', 'en', 'ja']);

function trimTo(value: unknown, max: number): string {
  return String(value ?? '')
    .trim()
    .slice(0, max);
}

function sanitizePayload(data: Record<string, unknown>) {
  const visitorLocale = trimTo(data.visitorLocale, limits.visitorLocale.max);

  return {
    name: trimTo(data.name, limits.name.max),
    email: trimTo(data.email, limits.email.max),
    phone: trimTo(data.phone, limits.phone.max) || null,
    subject: trimTo(data.subject, limits.subject.max),
    message: trimTo(data.message, limits.message.max),
    visitorLocale: ALLOWED_LOCALES.has(visitorLocale) ? visitorLocale : 'id',
  };
}

function validatePayload(data: ReturnType<typeof sanitizePayload>) {
  if (data.name.length < limits.name.min) {
    return 'Name must be at least 2 characters.';
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    return 'Invalid email address.';
  }

  if (data.subject.length < limits.subject.min) {
    return 'Subject must be at least 3 characters.';
  }

  if (data.message.length < limits.message.min) {
    return 'Message must be at least 10 characters.';
  }

  return null;
}

export default factories.createCoreController(
  'api::contact-inquiries.contact-inquiry',
  ({ strapi }) => ({
    async create(ctx) {
      const raw = (ctx.request.body?.data ?? {}) as Record<string, unknown>;
      const data = sanitizePayload(raw);
      const validationError = validatePayload(data);

      if (validationError) {
        return ctx.badRequest(validationError);
      }

      const entry = await strapi.documents('api::contact-inquiries.contact-inquiry').create({
        data,
      });

      return { data: entry };
    },
  }),
);
