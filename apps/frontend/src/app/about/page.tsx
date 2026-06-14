import { AboutPage } from "@/features/about/AboutPage";
import { createPageMetadata } from "@/lib/seo/metadata";

export async function generateMetadata() {
  return createPageMetadata({
    title: "Tentang Kami",
    description: "Profil, visi, misi, founder, dan tim LPK IJEF CORP.",
    path: "/about",
  });
}

export default function Page() {
  return <AboutPage />;
}
