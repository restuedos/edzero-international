import { cookies, draftMode } from 'next/headers';
import { redirect } from 'next/navigation';
import { PREVIEW_ENTRY_COOKIE } from '@/lib/preview-context';
import { safeRedirectPath } from '@/lib/safe-redirect';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const redirectPath = searchParams.get('redirect') || '/';
  const silent = searchParams.get('silent') === '1';

  const draft = await draftMode();
  draft.disable();

  const cookieStore = await cookies();
  cookieStore.delete(PREVIEW_ENTRY_COOKIE);

  if (silent) {
    return new Response(null, { status: 204 });
  }

  redirect(safeRedirectPath(redirectPath));
}
