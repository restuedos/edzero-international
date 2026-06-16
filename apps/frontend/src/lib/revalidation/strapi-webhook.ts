export type StrapiWebhookPayload = {
  event?: string;
  uid?: string;
  model?: string;
  entry?: Record<string, unknown>;
};

export type RevalidationPlan = {
  tags: string[];
  paths: string[];
};

const MODEL_TO_UID: Record<string, string> = {
  article: "api::articles.article",
  articles: "api::articles.article",
  program: "api::programs.program",
  programs: "api::programs.program",
  banner: "api::banners.banner",
  banners: "api::banners.banner",
  gallery: "api::galleries.gallery",
  galleries: "api::galleries.gallery",
  team: "api::teams.team",
  teams: "api::teams.team",
  partner: "api::partners.partner",
  partners: "api::partners.partner",
  testimonial: "api::testimonials.testimonial",
  testimonials: "api::testimonials.testimonial",
  stat: "api::stats.stat",
  stats: "api::stats.stat",
  "service-step": "api::service-steps.service-step",
  "service-steps": "api::service-steps.service-step",
  "home-highlight": "api::home-highlights.home-highlight",
  "home-highlights": "api::home-highlights.home-highlight",
  "global-setting": "api::global-setting.global-setting",
  "global-settings": "api::global-setting.global-setting",
};

/** Tags invalidated when media files change (thumbnails, gallery images, etc.). */
const MEDIA_DEPENDENT_TAGS = [
  "galleries",
  "banners",
  "programs",
  "articles",
  "teams",
  "partners",
] as const;

const MEDIA_DEPENDENT_PATHS = ["/", "/about", "/news", "/partners", "/programs"];

function asString(value: unknown): string | undefined {
  return typeof value === "string" && value.trim() ? value.trim() : undefined;
}

function resolveUid(payload: StrapiWebhookPayload): string | undefined {
  const uid = asString(payload.uid);
  if (uid) {
    return uid;
  }

  const model = asString(payload.model);
  if (!model) {
    return undefined;
  }

  return MODEL_TO_UID[model];
}

function planForMediaEvent(): RevalidationPlan {
  return {
    tags: [...MEDIA_DEPENDENT_TAGS],
    paths: [...MEDIA_DEPENDENT_PATHS],
  };
}

function planForContentType(uid: string, entry: Record<string, unknown>): RevalidationPlan {
  const slug = asString(entry.slug);
  const section = asString(entry.section);

  switch (uid) {
    case "api::global-setting.global-setting":
      return {
        tags: ["settings"],
        paths: ["/", "/about", "/contact", "/services"],
      };

    case "api::articles.article": {
      const tags = ["articles"];
      const paths = ["/news", "/sitemap.xml"];

      if (slug) {
        tags.push(`article-${slug}`);
        paths.push(`/news/${slug}`);
      }

      return { tags, paths };
    }

    case "api::programs.program": {
      const tags = ["programs"];
      const paths = ["/", "/sitemap.xml"];

      if (slug) {
        tags.push(`program-${slug}`);
        paths.push(`/programs/${slug}`);
      }

      return { tags, paths };
    }

    case "api::banners.banner":
      return { tags: ["banners"], paths: ["/"] };

    case "api::galleries.gallery":
      return { tags: ["galleries"], paths: ["/", "/about"] };

    case "api::teams.team":
      return { tags: ["teams"], paths: ["/", "/about"] };

    case "api::partners.partner":
      return { tags: ["partners"], paths: ["/partners"] };

    case "api::testimonials.testimonial":
      return { tags: ["testimonials"], paths: ["/"] };

    case "api::stats.stat":
      return { tags: ["stats"], paths: ["/"] };

    case "api::service-steps.service-step":
      return { tags: ["service-steps"], paths: ["/", "/services"] };

    case "api::home-highlights.home-highlight": {
      const tags = ["home-highlights"];
      const paths = ["/", "/services"];

      if (section) {
        tags.push(`home-highlights-${section}`);
      }

      return { tags, paths };
    }

    case "api::contact-inquiries.contact-inquiry":
      return { tags: [], paths: [] };

    default:
      return { tags: [], paths: [] };
  }
}

export function resolveRevalidationPlan(payload: StrapiWebhookPayload): RevalidationPlan | null {
  const event = asString(payload.event);
  if (!event) {
    return null;
  }

  if (event.startsWith("media.")) {
    return planForMediaEvent();
  }

  if (!event.startsWith("entry.")) {
    return null;
  }

  const uid = resolveUid(payload);
  if (!uid) {
    return null;
  }

  if (uid === "api::contact-inquiries.contact-inquiry") {
    return null;
  }

  return planForContentType(uid, payload.entry ?? {});
}

export function uniquePlan(plan: RevalidationPlan): RevalidationPlan {
  return {
    tags: [...new Set(plan.tags)],
    paths: [...new Set(plan.paths)],
  };
}
