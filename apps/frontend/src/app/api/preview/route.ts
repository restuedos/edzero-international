import { cookies, draftMode } from 'next/headers';
import { NextResponse } from 'next/server';
import { isLocale, LOCALE_COOKIE } from '@/lib/i18n/config';
import {
  PREVIEW_ENTRY_COOKIE,
  serializePreviewEntryContext,
} from '@/lib/preview-context';
import { verifyPreviewToken } from '@/lib/preview-token';
import { getPublicSiteOrigin } from '@/lib/site-url';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const token = searchParams.get('token');
  const payload = verifyPreviewToken(process.env.PREVIEW_SECRET, token);

  if (!payload) {
    return new Response('Invalid or expired preview token', { status: 401 });
  }

  if (!payload.url.startsWith('/')) {
    return new Response('Invalid preview path', { status: 400 });
  }

  const cookieStore = await cookies();

  if (payload.locale && isLocale(payload.locale)) {
    cookieStore.set(LOCALE_COOKIE, payload.locale, {
      path: '/',
      secure: true,
      sameSite: 'none',
    });
  }

  if (payload.documentId && payload.contentType) {
    cookieStore.set(
      PREVIEW_ENTRY_COOKIE,
      serializePreviewEntryContext({
        documentId: payload.documentId,
        contentType: payload.contentType,
        status: payload.status === 'published' ? 'published' : 'draft',
      }),
      {
        path: '/',
        secure: true,
        sameSite: 'none',
        httpOnly: true,
      },
    );
  } else {
    cookieStore.delete(PREVIEW_ENTRY_COOKIE);
  }

  const draft = await draftMode();

  if (payload.status === 'published') {
    draft.disable();
  } else {
    draft.enable();
  }

  const target = new URL(payload.url, `${getPublicSiteOrigin(request)}/`);
  return NextResponse.redirect(target);
}
