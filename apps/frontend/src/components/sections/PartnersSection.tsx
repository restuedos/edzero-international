import { PartnersMarquee } from "@/components/sections/PartnersMarquee";
import type { PartnerItem } from "@/types";

interface PartnersSectionProps {
  partners: PartnerItem[];
}

export function PartnersSection({ partners }: PartnersSectionProps) {
  return <PartnersMarquee partners={partners} />;
}
