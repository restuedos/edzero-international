import { PageHero } from "@/components/layout/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import { Container } from "@/components/ui/container";
import { getHomeHighlights } from "@/lib/api/home-highlights";
import { getGlobalSettings } from "@/lib/api/settings";
import { getRequestLocale } from "@/lib/i18n/get-locale";
import { getMessages } from "@/lib/i18n/messages";

export async function ServicesPage() {
  const locale = await getRequestLocale();
  const t = getMessages(locale);
  const [settings, serviceItems] = await Promise.all([
    getGlobalSettings(),
    getHomeHighlights("Services Page"),
  ]);

  return (
    <>
      <PageHero
        eyebrow={t.services.eyebrow}
        title={t.services.title}
        description={settings.serviceLineupDescription || t.services.description}
      />

      <section id="service-highlights" className="section-padding scroll-mt-24">
        <Container className="grid gap-6 md:grid-cols-3">
          {serviceItems.map((service) => (
            <article key={service.documentId} className="card-elevated">
              <h3 className="text-xl font-bold">{service.title || service.content}</h3>
              <p className="mt-4 text-sm leading-7 text-muted-foreground">{service.content}</p>
            </article>
          ))}
        </Container>
      </section>

      <CTASection settings={settings} />
    </>
  );
}
