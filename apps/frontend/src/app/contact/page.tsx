import { getRequestLocale } from "@/lib/i18n/get-locale";
import { getMessages } from "@/lib/i18n/messages";
import { ContactPage } from "@/features/contact/ContactPage";
import { createPageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata() {
  const t = getMessages(await getRequestLocale());
  return createPageMetadata({
    title: t.contact.title,
    description: t.contact.description,
    path: "/contact",
  });
}

export default function Page() {
  return <ContactPage />;
}
