import { ServicesPage } from "@/features/services/ServicesPage";
import { createPageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata() {
  return createPageMetadata({
    title: "Layanan",
    description: "Pelatihan bahasa Jepang, job matching, dan penempatan kerja di Jepang.",
    path: "/services",
  });
}

export default function Page() {
  return <ServicesPage />;
}
