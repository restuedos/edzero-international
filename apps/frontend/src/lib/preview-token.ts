import crypto from "crypto";

type PreviewTokenPayload = {
  url: string;
  status: string;
  locale?: string;
  documentId?: string;
  contentType?: string;
  expiresAt: number;
};

export function verifyPreviewToken(
  secret: string | undefined,
  token: string | null,
): PreviewTokenPayload | null {
  if (!secret?.trim() || !token) {
    return null;
  }

  try {
    const decoded = JSON.parse(Buffer.from(token, "base64url").toString()) as {
      body: string;
      signature: string;
    };
    const expected = crypto
      .createHmac("sha256", secret)
      .update(decoded.body)
      .digest("base64url");

    if (decoded.signature !== expected) {
      return null;
    }

    const payload = JSON.parse(decoded.body) as PreviewTokenPayload;

    if (payload.expiresAt < Date.now()) {
      return null;
    }

    return payload;
  } catch {
    return null;
  }
}
