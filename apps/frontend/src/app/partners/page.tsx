import { getRequestLocale } from "@/lib/i18n/get-locale";
import { getMessages } from "@/lib/i18n/messages";
import { PartnersPage } from "@/features/partners/PartnersPage";
import { createPageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata() {
  const t = getMessages(await getRequestLocale());
  return createPageMetadata({
    title: t.partners.title,
    description: t.partners.description,
    path: "/partners",
  });
}

export default function Page() {
  return <PartnersPage />;
}
