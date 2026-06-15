import { cookies, draftMode } from 'next/headers';
import { redirect } from 'next/navigation';
import { isLocale, LOCALE_COOKIE } from '@/lib/i18n/config';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const secret = searchParams.get('secret');
  const url = searchParams.get('url');
  const status = searchParams.get('status');
  const locale = searchParams.get('locale');

  if (!secret || secret !== process.env.PREVIEW_SECRET) {
    return new Response('Invalid token', { status: 401 });
  }

  if (!url || !url.startsWith('/')) {
    return new Response('Invalid preview path', { status: 400 });
  }

  if (locale && isLocale(locale)) {
    const cookieStore = await cookies();
    cookieStore.set(LOCALE_COOKIE, locale, {
      path: '/',
      secure: true,
      sameSite: 'none',
    });
  }

  const draft = await draftMode();

  if (status === 'published') {
    draft.disable();
  } else {
    draft.enable();
  }

  redirect(url);
}
