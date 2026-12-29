"use client";

import Script from "next/script";
import { useCallback, useEffect, useRef, useState } from "react";

type CaptchaApi = {
  render: (element: HTMLElement, options: Record<string, unknown>) => string | number;
  reset: (id: string | number) => void;
  ready?: (callback: () => void) => void;
};

type Props = {
  provider: "turnstile" | "recaptcha";
  siteKey: string;
  /** Changes after each submission, because a token can only be used once. */
  resetKey: unknown;
};

const SCRIPTS = {
  turnstile: "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit",
  recaptcha: "https://www.google.com/recaptcha/api.js?render=explicit",
};

export function CaptchaWidget({ provider, siteKey, resetKey }: Props) {
  const container = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | number | null>(null);
  const [token, setToken] = useState("");

  const render = useCallback(() => {
    const api = (window as unknown as Record<string, CaptchaApi | undefined>)[
      provider === "recaptcha" ? "grecaptcha" : "turnstile"
    ];
    if (!api) return;
    const mount = () => {
      if (!container.current || widgetId.current !== null) return;
      widgetId.current = api.render(container.current, {
        sitekey: siteKey,
        callback: (value: string) => setToken(value),
        "expired-callback": () => setToken(""),
      });
    };
    if (provider === "recaptcha" && api.ready) api.ready(mount);
    else mount();
  }, [provider, siteKey]);

  useEffect(() => {
    if (widgetId.current === null) return;
    const api = (window as unknown as Record<string, CaptchaApi | undefined>)[
      provider === "recaptcha" ? "grecaptcha" : "turnstile"
    ];
    api?.reset(widgetId.current);
  }, [provider, resetKey]);

  return (
    <>
      <Script src={SCRIPTS[provider]} strategy="afterInteractive" onReady={render} />
      <div ref={container} />
      <input type="hidden" name="captchaToken" value={token} />
    </>
  );
}
