import { timingSafeEqual } from "crypto";

export function getRevalidationSecret(): string | undefined {
  return process.env.REVALIDATION_SECRET?.trim() || undefined;
}

export function isValidRevalidationSecret(provided: string | null | undefined): boolean {
  const expected = getRevalidationSecret();
  if (!expected || !provided) {
    return false;
  }

  const providedBuffer = Buffer.from(provided);
  const expectedBuffer = Buffer.from(expected);

  if (providedBuffer.length !== expectedBuffer.length) {
    return false;
  }

  return timingSafeEqual(providedBuffer, expectedBuffer);
}

export function readSecretFromRequest(request: Request): string | null {
  const headerSecret = request.headers.get("x-revalidation-secret");
  if (headerSecret) {
    return headerSecret;
  }

  const authHeader = request.headers.get("authorization");
  if (authHeader?.startsWith("Bearer ")) {
    return authHeader.slice("Bearer ".length);
  }

  const { searchParams } = new URL(request.url);
  return searchParams.get("secret");
}
