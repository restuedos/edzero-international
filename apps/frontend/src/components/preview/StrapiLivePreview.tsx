'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

function getStrapiOrigin() {
  const strapiUrl = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';

  try {
    return new URL(strapiUrl).origin;
  } catch {
    return 'http://localhost:1337';
  }
}

export function StrapiLivePreview() {
  const router = useRouter();

  useEffect(() => {
    const strapiOrigin = getStrapiOrigin();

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
        const script = window.document.createElement('script');
        script.textContent = data.payload.script;
        window.document.head.appendChild(script);
      }
    };

    window.addEventListener('message', handleMessage);
    window.parent?.postMessage({ type: 'previewReady' }, '*');

    return () => {
      window.removeEventListener('message', handleMessage);
    };
  }, [router]);

  return null;
}
