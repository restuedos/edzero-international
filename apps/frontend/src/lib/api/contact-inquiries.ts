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
  try {
    const response = await fetch(buildStrapiUrl("/contact-inquiries"), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        data: {
          ...payload,
          phone: payload.phone?.trim() || null,
          status: "baru",
        },
      }),
      cache: "no-store",
    });

    return response.ok;
  } catch {
    return false;
  }
}
