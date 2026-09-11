/**
 * Strapi hardcodes <title>Strapi Admin</title> in the HTML shell and
 * Page.Title sets `${page} | Strapi`. Patch both favicon + document title
 * for EDZero International branding.
 */
const BRAND_DOCUMENT_TITLE = 'EDZero International';
const BRAND_TITLE_SUFFIX = 'EDZero International';

function rewriteTitle(value: string): string {
  const raw = String(value ?? '').trim();
  if (!raw || /^Strapi Admin$/i.test(raw)) {
    return BRAND_DOCUMENT_TITLE;
  }
  if (/\|\s*Strapi\s*$/i.test(raw)) {
    return raw.replace(/\|\s*Strapi\s*$/i, `| ${BRAND_TITLE_SUFFIX}`);
  }
  if (raw === BRAND_DOCUMENT_TITLE || raw.endsWith(`| ${BRAND_TITLE_SUFFIX}`)) {
    return raw;
  }
  return raw;
}

function ensureTitleElement(text: string) {
  let el = document.querySelector('head > title');
  if (!el) {
    el = document.createElement('title');
    document.head.appendChild(el);
  }
  el.textContent = text;
}

function patchDocumentTitle() {
  const currentDescriptor = Object.getOwnPropertyDescriptor(Document.prototype, 'title');
  if (!currentDescriptor?.configurable) {
    ensureTitleElement(BRAND_DOCUMENT_TITLE);
    return;
  }

  Object.defineProperty(document, 'title', {
    configurable: true,
    enumerable: true,
    get() {
      return document.querySelector('head > title')?.textContent ?? '';
    },
    set(value: string) {
      ensureTitleElement(rewriteTitle(value));
    },
  });

  document.title = BRAND_DOCUMENT_TITLE;
}

function ensureFavicon(href: string) {
  const rels = ['icon', 'shortcut icon'];
  for (const rel of rels) {
    let link = document.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement | null;
    if (!link) {
      link = document.createElement('link');
      link.rel = rel;
      document.head.appendChild(link);
    }
    link.type = href.endsWith('.ico') ? 'image/x-icon' : 'image/png';
    link.href = href;
  }
}

export function applyAdminDocumentBranding(faviconHref: string) {
  if (typeof document === 'undefined') {
    return;
  }
  patchDocumentTitle();
  ensureFavicon(faviconHref);
}
