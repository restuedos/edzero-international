import { getRequestLocale } from "@/lib/i18n/get-locale";
import { getMessages } from "@/lib/i18n/messages";
import { ServicesPage } from "@/features/services/ServicesPage";
import { createPageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata() {
  const t = getMessages(await getRequestLocale());
  return createPageMetadata({
    title: t.services.title,
    description: t.services.description,
    path: "/services",
  });
}

export default function Page() {
  return <ServicesPage />;
}
