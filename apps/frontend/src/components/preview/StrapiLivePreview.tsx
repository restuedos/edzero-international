'use client';

import { vercelStegaClean, vercelStegaDecode } from '@vercel/stega';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { getStrapiPublicOrigin } from '@/lib/api/strapi-utils';

const STEGA_CDN_IMPORT =
  /await import\(\s*['"]https:\/\/cdn\.jsdelivr\.net\/npm\/@vercel\/stega@[^'"]+['"]\s*\)/;

function patchPreviewScript(script: string): string {
  if (!STEGA_CDN_IMPORT.test(script)) {
    return script;
  }

  return script.replace(
    STEGA_CDN_IMPORT,
    'Promise.resolve({ vercelStegaDecode: window.__STRAPI_VERCEL_STEGA__.vercelStegaDecode, vercelStegaClean: window.__STRAPI_VERCEL_STEGA__.vercelStegaClean })',
  );
}

declare global {
  interface Window {
    __STRAPI_VERCEL_STEGA__?: {
      vercelStegaDecode: typeof vercelStegaDecode;
      vercelStegaClean: typeof vercelStegaClean;
    };
  }
}

export function StrapiLivePreview() {
  const router = useRouter();

  useEffect(() => {
    window.__STRAPI_VERCEL_STEGA__ = {
      vercelStegaDecode,
      vercelStegaClean,
    };

    const strapiOrigin = getStrapiPublicOrigin();

    const handleMessage = (message: MessageEvent) => {
      if (message.origin !== strapiOrigin) {
        return;
      }

      const data = message.data as { type?: string; payload?: { script?: string } };

      if (data.type === 'strapiUpdate') {
        router.refresh();
        return;
      }

      if (data.type === 'strapiScript' && data.payload?.script) {
        try {
          const script = window.document.createElement('script');
          script.textContent = patchPreviewScript(data.payload.script);
          window.document.head.appendChild(script);
        } catch (error) {
          console.error('[StrapiLivePreview] Failed to inject preview script', error);
        }
      }
    };

    const disablePreviewOnUnload = () => {
      if (window.self === window.top) {
        return;
      }

      fetch('/api/exit-preview?silent=1', {
        method: 'GET',
        credentials: 'include',
        keepalive: true,
      }).catch(() => {});
    };

    window.addEventListener('message', handleMessage);
    window.addEventListener('pagehide', disablePreviewOnUnload);
    window.parent?.postMessage({ type: 'previewReady' }, '*');

    return () => {
      window.removeEventListener('message', handleMessage);
      window.removeEventListener('pagehide', disablePreviewOnUnload);
      delete window.__STRAPI_VERCEL_STEGA__;
    };
  }, [router]);

  return null;
}
