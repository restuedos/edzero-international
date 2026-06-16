'use client';

import { useEffect } from 'react';

function scrollToHashTarget() {
  const { hash } = window.location;
  if (!hash) {
    return;
  }

  const id = decodeURIComponent(hash.slice(1));
  const target = document.getElementById(id);

  if (!target) {
    return;
  }

  target.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export function PreviewHashScroll() {
  useEffect(() => {
    const run = () => {
      window.requestAnimationFrame(() => {
        window.setTimeout(scrollToHashTarget, 150);
      });
    };

    run();
    window.addEventListener('hashchange', run);

    return () => {
      window.removeEventListener('hashchange', run);
    };
  }, []);

  return null;
}
