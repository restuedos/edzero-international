type PreviewDocument = {
  slug?: string | null;
};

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
    default:
      return null;
  }
}
