import { TeamCard } from "@/components/cards/TeamCard";
import { PageHero } from "@/components/layout/PageHero";
import { SectionHeader } from "@/components/layout/SectionHeader";
import { CTASection } from "@/components/sections/CTASection";
import { Container } from "@/components/ui/container";
import { getTeams } from "@/lib/api/teams";
import { getGlobalSettings } from "@/lib/api/settings";
import { getRequestLocale } from "@/lib/i18n/get-locale";
import { getMessages } from "@/lib/i18n/messages";

export async function AboutPage() {
  const locale = await getRequestLocale();
  const t = getMessages(locale);
  const [settings, teams] = await Promise.all([getGlobalSettings(), getTeams()]);

  const visionText = settings.visionText?.trim() || t.about.visionText;
  const missionItems =
    settings.missionItems?.map((item) => item.text).filter(Boolean) ?? t.about.missionItems;

  const founders = teams.filter((member) => member.department === "Founder");
  const indonesiaTeam = teams.filter((member) => member.department === "Indonesia Team");
  const japanTeam = teams.filter((member) => member.department === "Japan Team");

  return (
    <>
      <PageHero
        eyebrow={t.about.eyebrow}
        title={t.about.title}
        description={settings.companyDescription || undefined}
      />

      <section className="section-padding">
        <Container className="grid gap-10 lg:grid-cols-2">
          <div className="card-elevated">
            <h3 className="text-2xl font-bold">{t.about.vision}</h3>
            <p className="mt-4 text-sm leading-7 text-muted-foreground">{visionText}</p>
          </div>
          <div className="card-elevated">
            <h3 className="text-2xl font-bold">{t.about.mission}</h3>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-muted-foreground">
              {missionItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section id="founder-team" className="section-muted scroll-mt-24">
        <Container>
          <SectionHeader eyebrow={t.about.founderEyebrow} title={t.about.founderTitle} />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {founders.map((member) => (
              <TeamCard key={member.documentId} member={member} />
            ))}
          </div>
        </Container>
      </section>

      <section id="indonesia-team" className="section-padding scroll-mt-24">
        <Container>
          <SectionHeader eyebrow={t.about.indonesiaEyebrow} title={t.about.indonesiaTitle} />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {indonesiaTeam.map((member) => (
              <TeamCard key={member.documentId} member={member} />
            ))}
          </div>
        </Container>
      </section>

      <section id="japan-team" className="section-muted scroll-mt-24">
        <Container>
          <SectionHeader eyebrow={t.about.japanEyebrow} title={t.about.japanTitle} />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {japanTeam.map((member) => (
              <TeamCard key={member.documentId} member={member} />
            ))}
          </div>
        </Container>
      </section>

      <CTASection settings={settings} />
    </>
  );
}
