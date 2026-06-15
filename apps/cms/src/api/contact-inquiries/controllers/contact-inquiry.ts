import { factories } from '@strapi/strapi';

const FIELD_LIMITS = {
  name: 120,
  email: 254,
  phone: 40,
  subject: 200,
  message: 5000,
  visitorLocale: 10,
} as const;

const ALLOWED_LOCALES = new Set(['id', 'en', 'ja']);

function trimTo(value: unknown, max: number): string {
  return String(value ?? '')
    .trim()
    .slice(0, max);
}

function sanitizePayload(data: Record<string, unknown>) {
  const visitorLocale = trimTo(data.visitorLocale, FIELD_LIMITS.visitorLocale);

  return {
    name: trimTo(data.name, FIELD_LIMITS.name),
    email: trimTo(data.email, FIELD_LIMITS.email),
    phone: trimTo(data.phone, FIELD_LIMITS.phone) || null,
    subject: trimTo(data.subject, FIELD_LIMITS.subject),
    message: trimTo(data.message, FIELD_LIMITS.message),
    visitorLocale: ALLOWED_LOCALES.has(visitorLocale) ? visitorLocale : 'id',
    inquiryStatus: 'baru' as const,
  };
}

function validatePayload(data: ReturnType<typeof sanitizePayload>) {
  if (data.name.length < 2) {
    return 'Name must be at least 2 characters.';
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    return 'Invalid email address.';
  }

  if (data.subject.length < 3) {
    return 'Subject must be at least 3 characters.';
  }

  if (data.message.length < 10) {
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
