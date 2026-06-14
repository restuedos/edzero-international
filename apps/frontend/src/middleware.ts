import { NextResponse } from 'next/server';

function getStrapiAdminOrigin() {
  const strapiUrl =
    process.env.STRAPI_ADMIN_URL ||
    process.env.NEXT_PUBLIC_STRAPI_URL ||
    'http://localhost:1337';

  try {
    return new URL(strapiUrl).origin;
  } catch {
    return 'http://localhost:1337';
  }
}

export function middleware() {
  const response = NextResponse.next();
  const strapiOrigin = getStrapiAdminOrigin();

  response.headers.set(
    'Content-Security-Policy',
    `frame-ancestors 'self' ${strapiOrigin}`,
  );

  return response;
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)'],
};
