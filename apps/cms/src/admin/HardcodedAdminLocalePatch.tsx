import { useEffect } from 'react';

const ADMIN_LANGUAGE_STORAGE_KEY = 'strapi-admin-language';

/**
 * Strapi hardcodes these strings (no formatMessage id) in token selects,
 * user list status, filter field labels, and token expiration display.
 */
const EXACT_REPLACEMENTS: Record<string, string> = {
  Select: 'Pilih',
  Active: 'Aktif',
  Inactive: 'Tidak aktif',
  Unlimited: 'Tidak terbatas',
  Firstname: 'Nama depan',
  Lastname: 'Nama belakang',
  Username: 'Nama pengguna',
  'Active user': 'Pengguna aktif',
};

function getAdminLocale(): string {
  if (typeof window === 'undefined') {
    return 'id';
  }

  const fromHtml = document.documentElement.getAttribute('lang');
  if (fromHtml) {
    return fromHtml;
  }

  return window.localStorage.getItem(ADMIN_LANGUAGE_STORAGE_KEY) || 'id';
}

function replaceExactText(text: string): string {
  const trimmed = text.trim();
  const replacement = EXACT_REPLACEMENTS[trimmed];

  if (!replacement) {
    return text;
  }

  return text.replace(trimmed, replacement);
}

function patchHardcodedStrings(root: Node) {
  if (!getAdminLocale().startsWith('id')) {
    return;
  }

  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let current: Node | null;

  while ((current = walker.nextNode())) {
    const textNode = current as Text;
    const content = textNode.textContent;

    if (!content?.trim()) {
      continue;
    }

    const next = replaceExactText(content);

    if (next !== content) {
      textNode.textContent = next;
    }
  }

  document.querySelectorAll('[role="combobox"]').forEach((element) => {
    const text = element.textContent?.trim();

    if (text === 'Select') {
      element.textContent = 'Pilih';
    }
  });
}

/**
 * Replaces hardcoded English admin strings when the UI locale is Indonesian.
 */
export function HardcodedAdminLocalePatch() {
  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    let frame = 0;

    const schedulePatch = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        patchHardcodedStrings(document.body);
      });
    };

    schedulePatch();

    const observer = new MutationObserver(schedulePatch);
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
    });

    const htmlObserver = new MutationObserver(schedulePatch);
    htmlObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['lang'],
    });

    window.addEventListener('storage', schedulePatch);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      htmlObserver.disconnect();
      window.removeEventListener('storage', schedulePatch);
    };
  }, []);

  return null;
}
