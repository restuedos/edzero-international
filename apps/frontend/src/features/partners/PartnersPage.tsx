import { PartnerCard } from "@/components/cards/PartnerCard";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/ui/container";
import { getPartners } from "@/lib/api/partners";
import { getRequestLocale } from "@/lib/i18n/get-locale";
import { getMessages } from "@/lib/i18n/messages";

export async function PartnersPage() {
  const t = getMessages(await getRequestLocale());
  const partners = await getPartners();

  return (
    <>
      <PageHero
        eyebrow={t.partners.eyebrow}
        title={t.partners.title}
        description={t.partners.description}
      />

      <section id="partners-list" className="section-padding scroll-mt-24">
        <Container className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {partners.map((partner) => (
            <PartnerCard key={partner.documentId} partner={partner} />
          ))}
        </Container>
      </section>
    </>
  );
}
