"use server";

import { cookies, headers } from "next/headers";
import { z } from "zod";
import limits from "../../../../shared/contact-inquiry-limits.json";
import { createContactInquiry } from "@/lib/api/contact-inquiries";
import { getGlobalSettings } from "@/lib/api/settings";
import { verifyContactCaptcha } from "@/lib/captcha";
import { LOCALE_COOKIE, resolveLocale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";

const contactSchema = z.object({
  name: z.string().trim().min(limits.name.min).max(limits.name.max),
  email: z.string().trim().email().max(limits.email.max),
  phone: z.string().trim().max(limits.phone.max).optional(),
  subject: z.string().trim().min(limits.subject.min).max(limits.subject.max),
  message: z.string().trim().min(limits.message.min).max(limits.message.max),
  website: z.string().max(0).optional(),
  captchaToken: z.string().optional(),
});

export type ContactFormState = {
  success: boolean;
  message: string;
};

const rateLimitStore = new Map<string, number[]>();

function pruneRateLimitStore(windowMs: number) {
  const now = Date.now();

  for (const [key, attempts] of rateLimitStore.entries()) {
    const fresh = attempts.filter((time) => now - time < windowMs);

    if (fresh.length === 0) {
      rateLimitStore.delete(key);
    } else if (fresh.length !== attempts.length) {
      rateLimitStore.set(key, fresh);
    }
  }
}

function isRateLimited(key: string, limit = 5, windowMs = 60_000) {
  const now = Date.now();
  const attempts = (rateLimitStore.get(key) || []).filter((time) => now - time < windowMs);

  if (attempts.length >= limit) {
    rateLimitStore.set(key, attempts);
    return true;
  }

  attempts.push(now);
  rateLimitStore.set(key, attempts);

  if (rateLimitStore.size > 500) {
    pruneRateLimitStore(windowMs);
  }

  return false;
}

async function getClientIp(): Promise<string> {
  const headerStore = await headers();
  const forwarded = headerStore.get("x-forwarded-for");

  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }

  return headerStore.get("x-real-ip") || "unknown";
}

export async function submitContactForm(
  _prevState: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  const cookieStore = await cookies();
  const visitorLocale = resolveLocale(cookieStore.get(LOCALE_COOKIE)?.value);
  const t = getMessages(visitorLocale);
  const validation = t.contact.validation;

  const parsed = contactSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone") || undefined,
    subject: formData.get("subject"),
    message: formData.get("message"),
    website: formData.get("website") || undefined,
    captchaToken: formData.get("captchaToken") || undefined,
  });

  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    let message = validation.invalid;

    if (issue?.path[0] === "name") {
      message = issue.code === "too_small" ? validation.nameMin : validation.nameMax;
    } else if (issue?.path[0] === "email") {
      message = issue.code === "too_big" ? validation.emailMax : validation.email;
    } else if (issue?.path[0] === "subject") {
      message = issue.code === "too_small" ? validation.subjectMin : validation.subjectMax;
    } else if (issue?.path[0] === "message") {
      message = issue.code === "too_small" ? validation.messageMin : validation.messageMax;
    } else if (issue?.path[0] === "website") {
      message = validation.botDetected;
    }

    return {
      success: false,
      message,
    };
  }

  if (parsed.data.website) {
    return {
      success: false,
      message: validation.botDetected,
    };
  }

  const clientIp = await getClientIp();
  if (isRateLimited(`contact:${clientIp}`)) {
    return {
      success: false,
      message: validation.rateLimited,
    };
  }

  const settings = await getGlobalSettings();
  const captchaOk = await verifyContactCaptcha(parsed.data.captchaToken, settings, clientIp);

  if (!captchaOk) {
    return {
      success: false,
      message: validation.captchaRequired,
    };
  }

  const saved = await createContactInquiry({
    name: parsed.data.name,
    email: parsed.data.email,
    phone: parsed.data.phone,
    subject: parsed.data.subject,
    message: parsed.data.message,
    visitorLocale,
  });

  if (!saved) {
    return {
      success: false,
      message: validation.submitFailed,
    };
  }

  return {
    success: true,
    message: validation.submitSuccess,
  };
}
