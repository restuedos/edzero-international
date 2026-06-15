'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { getStrapiPublicOrigin } from '@/lib/api/strapi-utils';

export function StrapiLivePreview() {
  const router = useRouter();

  useEffect(() => {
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
        const script = window.document.createElement('script');
        script.textContent = data.payload.script;
        window.document.head.appendChild(script);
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
    };
  }, [router]);

  return null;
}
