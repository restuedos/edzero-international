/** Public site origin for redirects behind reverse proxies (Docker/nginx). */
export function getPublicSiteOrigin(request?: Request): string {
  const forwardedHost = request?.headers.get('x-forwarded-host');
  const forwardedProto = request?.headers.get('x-forwarded-proto');

  if (forwardedHost?.trim()) {
    const host = forwardedHost.split(',')[0].trim();
    const proto = forwardedProto?.split(',')[0].trim() || 'https';
    return `${proto}://${host}`;
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (siteUrl) {
    return new URL(siteUrl).origin;
  }

  if (request) {
    return new URL(request.url).origin;
  }

  return 'http://localhost:3000';
}
