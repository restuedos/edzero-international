/**
 * Default Strapi admin theme is "system" (follows OS dark/light).
 * EDZero CMS always starts in light mode.
 */
if (typeof window !== 'undefined') {
  window.localStorage.setItem('STRAPI_THEME', 'light');
  if (!window.localStorage.getItem('strapi-admin-language')) {
    window.localStorage.setItem('strapi-admin-language', 'id');
  }
}
