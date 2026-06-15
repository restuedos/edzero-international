import { cookies, draftMode } from 'next/headers';
import { redirect } from 'next/navigation';
import { isLocale, LOCALE_COOKIE } from '@/lib/i18n/config';
import { verifyPreviewToken } from '@/lib/preview-token';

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

  if (payload.locale && isLocale(payload.locale)) {
    const cookieStore = await cookies();
    cookieStore.set(LOCALE_COOKIE, payload.locale, {
      path: '/',
      secure: true,
      sameSite: 'none',
    });
  }

  const draft = await draftMode();

  if (payload.status === 'published') {
    draft.disable();
  } else {
    draft.enable();
  }

  redirect(payload.url);
}
