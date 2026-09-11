type PreviewDocument = {
  slug?: string | null;
  section?: string | null;
  department?: string | null;
};

const SLUG_CONTENT_TYPES = new Set([
  'api::articles.article',
  'api::programs.program',
]);

const PREVIEW_DISABLED_CONTENT_TYPES = new Set([
  'api::contact-inquiries.contact-inquiry',
  'api::global-setting.global-setting',
]);

/** Maps CMS entries to frontend paths (and optional #anchors). Keep in sync with section ids in apps/frontend. */
const CONTENT_TYPE_PREVIEW_TARGETS: Record<string, string> = {
  'api::partners.partner': '/partners#partners-list',
  'api::service-steps.service-step': '/#services',
  'api::stats.stat': '/#achievement',
  'api::testimonials.testimonial': '/#testimonials',
  'api::banners.banner': '/#hero',
  'api::galleries.gallery': '/#about-edzero',
};

const HOME_HIGHLIGHT_SECTION_TARGETS: Record<string, string> = {
  'Why Japan': '/#why-japan',
  'Why EDZero': '/#why-edzero',
  'Services Page': '/services#service-highlights',
};

const TEAM_DEPARTMENT_TARGETS: Record<string, string> = {
  Founder: '/about#founder-team',
  'Indonesia Team': '/about#indonesia-team',
  'Japan Team': '/about#japan-team',
};

export function contentTypeHasSlug(uid: string): boolean {
  return SLUG_CONTENT_TYPES.has(uid);
}

export function getPreviewDocumentFields(uid: string): string[] | undefined {
  if (contentTypeHasSlug(uid)) {
    return ['slug'];
  }

  if (uid === 'api::home-highlights.home-highlight') {
    return ['section'];
  }

  if (uid === 'api::teams.team') {
    return ['department'];
  }

  return undefined;
}

export function isPreviewEnabledForContentType(uid: string): boolean {
  return !PREVIEW_DISABLED_CONTENT_TYPES.has(uid);
}

export function getPreviewPathname(
  uid: string,
  { document }: { locale?: string; document: PreviewDocument },
): string | null {
  switch (uid) {
    case 'api::articles.article': {
      if (!document.slug) {
        return '/news';
      }
      return `/news/${document.slug}`;
    }
    case 'api::programs.program': {
      if (!document.slug) {
        return '/programs';
      }
      return `/programs/${document.slug}`;
    }
    case 'api::home-highlights.home-highlight': {
      if (!document.section) {
        return '/';
      }
      return HOME_HIGHLIGHT_SECTION_TARGETS[document.section] ?? '/';
    }
    case 'api::teams.team': {
      if (!document.department) {
        return '/about';
      }
      return TEAM_DEPARTMENT_TARGETS[document.department] ?? '/about';
    }
    default:
      return CONTENT_TYPE_PREVIEW_TARGETS[uid] ?? null;
  }
}
