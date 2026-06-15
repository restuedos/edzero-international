"use server";

import { cookies } from "next/headers";
import { z } from "zod";
import { createContactInquiry } from "@/lib/api/contact-inquiries";
import { LOCALE_COOKIE, resolveLocale } from "@/lib/i18n/config";

const contactSchema = z.object({
  name: z.string().min(2, "Nama minimal 2 karakter."),
  email: z.string().email("Email tidak valid."),
  phone: z.string().optional(),
  subject: z.string().min(3, "Subjek minimal 3 karakter."),
  message: z.string().min(10, "Pesan minimal 10 karakter."),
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
  const parsed = contactSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    subject: formData.get("subject"),
    message: formData.get("message"),
  });

  if (!parsed.success) {
    return {
      success: false,
      message: parsed.error.issues[0]?.message || "Data formulir tidak valid.",
    };
  }

  const rateKey = parsed.data.email.toLowerCase();
  if (isRateLimited(rateKey)) {
    return {
      success: false,
      message: "Terlalu banyak percobaan. Silakan coba lagi dalam 1 menit.",
    };
  }

  const cookieStore = await cookies();
  const visitorLocale = resolveLocale(cookieStore.get(LOCALE_COOKIE)?.value);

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
      message: "Gagal menyimpan pesan. Silakan coba lagi atau hubungi kami langsung.",
    };
  }

  return {
    success: true,
    message: "Terima kasih! Pesan Anda telah diterima. Tim IJEF akan menghubungi Anda segera.",
  };
}
