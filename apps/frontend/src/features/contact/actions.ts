"use server";

import { cookies } from "next/headers";
import { z } from "zod";
import { createContactInquiry } from "@/lib/api/contact-inquiries";
import { LOCALE_COOKIE, resolveLocale } from "@/lib/i18n/config";
import { getMessages } from "@/lib/i18n/messages";

const contactSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(254),
  phone: z.string().trim().max(40).optional(),
  subject: z.string().trim().min(3).max(200),
  message: z.string().trim().min(10).max(5000),
  website: z.string().max(0).optional(),
});

export type ContactFormState = {
  success: boolean;
  message: string;
};

const rateLimitStore = new Map<string, number[]>();

function isRateLimited(key: string, limit = 5, windowMs = 60_000) {
  const now = Date.now();
  const attempts = (rateLimitStore.get(key) || []).filter((time) => now - time < windowMs);
  if (attempts.length >= limit) {
    rateLimitStore.set(key, attempts);
    return true;
  }
  attempts.push(now);
  rateLimitStore.set(key, attempts);
  return false;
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

  const rateKey = parsed.data.email.toLowerCase();
  if (isRateLimited(rateKey)) {
    return {
      success: false,
      message: validation.rateLimited,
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
