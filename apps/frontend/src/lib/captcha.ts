import type { GlobalSettings } from "@/types";

type CaptchaSettings = Pick<
  GlobalSettings,
  "captchaEnabled" | "captchaProvider" | "captchaSiteKey"
>;

async function verifyTurnstile(token: string, secret: string, remoteIp?: string) {
  const body = new URLSearchParams({
    secret,
    response: token,
  });

  if (remoteIp) {
    body.set("remoteip", remoteIp);
  }

  const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body,
  });

  if (!response.ok) {
    return false;
  }

  const result = (await response.json()) as { success?: boolean };
  return Boolean(result.success);
}

async function verifyRecaptcha(token: string, secret: string, remoteIp?: string) {
  const body = new URLSearchParams({
    secret,
    response: token,
  });

  if (remoteIp) {
    body.set("remoteip", remoteIp);
  }

  const response = await fetch("https://www.google.com/recaptcha/api/siteverify", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body,
  });

  if (!response.ok) {
    return false;
  }

  const result = (await response.json()) as { success?: boolean };
  return Boolean(result.success);
}

export async function verifyContactCaptcha(
  token: string | undefined,
  settings: CaptchaSettings,
  remoteIp?: string,
): Promise<boolean> {
  if (!settings.captchaEnabled) {
    return true;
  }

  const siteKey = settings.captchaSiteKey?.trim();
  const secret = process.env.CAPTCHA_SECRET_KEY?.trim();

  if (!siteKey || !secret) {
    console.error("[captcha] enabled but the site key or CAPTCHA_SECRET_KEY is missing; rejecting submission.");
    return false;
  }

  if (!token?.trim()) {
    return false;
  }

  if (settings.captchaProvider === "recaptcha") {
    return verifyRecaptcha(token, secret, remoteIp);
  }

  return verifyTurnstile(token, secret, remoteIp);
}
