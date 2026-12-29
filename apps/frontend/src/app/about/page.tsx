import { getRequestLocale } from "@/lib/i18n/get-locale";
import { getMessages } from "@/lib/i18n/messages";
import { AboutPage } from "@/features/about/AboutPage";
import { createPageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata() {
  const t = getMessages(await getRequestLocale());
  return createPageMetadata({
    title: t.about.title,
    description: undefined,
    path: "/about",
  });
}

export default function Page() {
  return <AboutPage />;
}
