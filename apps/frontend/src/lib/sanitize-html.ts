import DOMPurify from "isomorphic-dompurify";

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
  "style",
  "colspan",
  "rowspan",
  "width",
  "height",
  "loading",
];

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
