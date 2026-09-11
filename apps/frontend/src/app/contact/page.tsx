import { ContactPage } from "@/features/contact/ContactPage";
import { createPageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata() {
  return createPageMetadata({
    title: "Kontak",
    description: "Hubungi EDZero International untuk konsultasi program Jepang.",
    path: "/contact",
  });
}

export default function Page() {
  return <ContactPage />;
}
