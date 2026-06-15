import DOMPurify from "isomorphic-dompurify";
import { getStrapiBaseUrl } from "@/lib/api/strapi-utils";

const RICH_TEXT_ALLOWED_TAGS = [
  "p",
  "br",
  "strong",
  "b",
  "em",
  "i",
  "u",
  "s",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "ul",
  "ol",
  "li",
  "a",
  "blockquote",
  "img",
  "table",
  "thead",
  "tbody",
  "tr",
  "th",
  "td",
  "figure",
  "figcaption",
  "hr",
  "sup",
  "sub",
  "code",
  "pre",
  "span",
  "div",
];

const RICH_TEXT_ALLOWED_ATTR = [
  "href",
  "src",
  "alt",
  "title",
  "target",
  "rel",
  "class",
  "colspan",
  "rowspan",
  "width",
  "height",
  "loading",
];

let sanitizerHooksRegistered = false;
let allowedMediaHosts: Set<string> | null = null;

function collectAllowedMediaHosts(): Set<string> {
  const hosts = new Set<string>(["localhost", "127.0.0.1"]);

  const addFromUrl = (value?: string | null) => {
    if (!value?.trim()) {
      return;
    }

    try {
      hosts.add(new URL(value).hostname);
    } catch {
      // ignore invalid URLs
    }
  };

  addFromUrl(process.env.NEXT_PUBLIC_MEDIA_URL);
  addFromUrl(process.env.NEXT_PUBLIC_STRAPI_URL);
  addFromUrl(getStrapiBaseUrl());

  return hosts;
}

function getAllowedMediaHosts() {
  if (!allowedMediaHosts) {
    allowedMediaHosts = collectAllowedMediaHosts();
  }

  return allowedMediaHosts;
}

function isAllowedMediaSrc(src: string) {
  if (src.startsWith("/") && !src.startsWith("//")) {
    return src.startsWith("/uploads/");
  }

  try {
    const url = new URL(src);
    return getAllowedMediaHosts().has(url.hostname);
  } catch {
    return false;
  }
}

function ensureSanitizerHooks() {
  if (sanitizerHooksRegistered) {
    return;
  }

  DOMPurify.addHook("afterSanitizeAttributes", (node) => {
    if (node.tagName === "A" && node.getAttribute("target") === "_blank") {
      node.setAttribute("rel", "noopener noreferrer");
    }

    if (node.tagName === "IMG") {
      const src = node.getAttribute("src");

      if (src && !isAllowedMediaSrc(src)) {
        node.removeAttribute("src");
      }
    }
  });

  sanitizerHooksRegistered = true;
}

const GOOGLE_MAPS_HOSTS = new Set([
  "www.google.com",
  "maps.google.com",
  "google.com",
  "www.google.co.id",
]);

function isAllowedGoogleMapsSrc(src: string) {
  try {
    const url = new URL(src);
    if (!GOOGLE_MAPS_HOSTS.has(url.hostname)) {
      return false;
    }

    return url.pathname.includes("/maps") || url.pathname.includes("/embed");
  } catch {
    return false;
  }
}

export function sanitizeRichTextHtml(html: string): string {
  if (!html.trim()) {
    return "";
  }

  ensureSanitizerHooks();

  return DOMPurify.sanitize(html, {
    ALLOWED_TAGS: RICH_TEXT_ALLOWED_TAGS,
    ALLOWED_ATTR: RICH_TEXT_ALLOWED_ATTR,
    ALLOW_DATA_ATTR: false,
  });
}

export function sanitizeGoogleMapsEmbed(html: string): string {
  if (!html.trim()) {
    return "";
  }

  const purified = DOMPurify.sanitize(html, {
    ALLOWED_TAGS: ["iframe"],
    ALLOWED_ATTR: [
      "src",
      "width",
      "height",
      "style",
      "loading",
      "referrerpolicy",
      "allowfullscreen",
      "title",
      "frameborder",
    ],
    ALLOW_DATA_ATTR: false,
  });

  const match = purified.match(/<iframe[^>]+src=["']([^"']+)["']/i);
  if (!match?.[1] || !isAllowedGoogleMapsSrc(match[1])) {
    return "";
  }

  return purified;
}
