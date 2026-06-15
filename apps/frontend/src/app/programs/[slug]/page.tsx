import { ProgramDetailPage } from "@/features/programs/ProgramDetailPage";
import { getProgramBySlug } from "@/lib/api/programs";
import { getRequestLocale } from "@/lib/i18n/get-locale";
import { getMessages } from "@/lib/i18n/messages";
import { createPageMetadata } from "@/lib/seo/metadata";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const program = await getProgramBySlug(slug);
  const t = getMessages(await getRequestLocale());

  return createPageMetadata({
    title: program?.title || t.nav.program,
    description: program?.excerpt || undefined,
    path: `/programs/${slug}`,
  });
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  return <ProgramDetailPage slug={slug} />;
}
