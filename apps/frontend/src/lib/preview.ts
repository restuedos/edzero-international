export function getArticlePreviewPath(slug?: string | null) {
  if (!slug) {
    return '/news';
  }

  return `/news/${slug}`;
}
