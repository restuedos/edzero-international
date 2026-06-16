import crypto from 'crypto';

const PREVIEW_TOKEN_TTL_MS = 5 * 60 * 1000;

type PreviewTokenPayload = {
  url: string;
  status: string;
  locale?: string;
  documentId?: string;
  contentType?: string;
  expiresAt: number;
};

export function createPreviewToken(
  secret: string,
  payload: Omit<PreviewTokenPayload, 'expiresAt'>,
): string {
  const expiresAt = Date.now() + PREVIEW_TOKEN_TTL_MS;
  const body = JSON.stringify({ ...payload, expiresAt });
  const signature = crypto.createHmac('sha256', secret).update(body).digest('base64url');

  return Buffer.from(JSON.stringify({ body, signature })).toString('base64url');
}
