import { PartnersPage } from "@/features/partners/PartnersPage";
import { createPageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata() {
  return createPageMetadata({
    title: "Mitra",
    description: "Mitra perusahaan, universitas, dan institusi pendidikan IJEF.",
    path: "/partners",
  });
}

export default function Page() {
  return <PartnersPage />;
}
