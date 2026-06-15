import "server-only";

import { buildStrapiUrl } from "./strapi-utils";

export type ContactInquiryPayload = {
  name: string;
  email: string;
  phone?: string | null;
  subject: string;
  message: string;
  visitorLocale: string;
};

export async function createContactInquiry(payload: ContactInquiryPayload): Promise<boolean> {
  const token = process.env.STRAPI_API_TOKEN?.trim();

  if (!token) {
    console.error("[createContactInquiry] STRAPI_API_TOKEN is not configured.");
    return false;
  }

  try {
    const response = await fetch(buildStrapiUrl("/contact-inquiries"), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        data: {
          name: payload.name,
          email: payload.email,
          phone: payload.phone?.trim() || null,
          subject: payload.subject,
          message: payload.message,
          visitorLocale: payload.visitorLocale,
        },
      }),
      cache: "no-store",
    });

    if (!response.ok) {
      console.error(
        `[createContactInquiry] ${response.status} ${response.statusText}`,
      );
    }

    return response.ok;
  } catch (error) {
    console.error("[createContactInquiry] request failed", error);
    return false;
  }
}
