import { draftMode } from 'next/headers';
import { redirect } from 'next/navigation';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const redirectPath = searchParams.get('redirect') || '/';
  const silent = searchParams.get('silent') === '1';

  const draft = await draftMode();
  draft.disable();

  if (silent) {
    return new Response(null, { status: 204 });
  }

  redirect(redirectPath.startsWith('/') ? redirectPath : '/');
}
