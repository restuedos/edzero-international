import { ProgramsSection } from "@/components/programs/ProgramsSection";
import { AboutIntroSection } from "@/components/sections/AboutIntroSection";
import { CTASection } from "@/components/sections/CTASection";
import { HeroSection } from "@/components/sections/HeroSection";
import { JoinUsSection } from "@/components/sections/JoinUsSection";
import { JourneySection } from "@/components/sections/JourneySection";
import { NewsSection } from "@/components/sections/NewsSection";
import { PartnersSection } from "@/components/sections/PartnersSection";
import { StatsSection } from "@/components/sections/StatsSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { WhyEdzeroSection } from "@/components/sections/WhyEdzeroSection";
import { WhyJapanSection } from "@/components/sections/WhyJapanSection";
import { getArticles } from "@/lib/api/articles";
import { getActiveBanners, getHeroBanner } from "@/lib/api/banners";
import { getPartners } from "@/lib/api/partners";
import { getPrograms } from "@/lib/api/programs";
import { getTestimonials } from "@/lib/api/testimonials";
import { getGlobalSettings } from "@/lib/api/settings";
import { getPreviewEntryContext } from "@/lib/preview-context";
import { getRequestLocale } from "@/lib/i18n/get-locale";

export async function HomePage() {
  const locale = await getRequestLocale();
  const previewEntry = await getPreviewEntryContext();

  const [settings, heroBanner, banners, programs, partners, testimonials, articles] =
    await Promise.all([
    getGlobalSettings(),
    getHeroBanner(previewEntry),
    getActiveBanners(),
    getPrograms({ featured: true }),
    getPartners(),
    getTestimonials(),
    getArticles(),
  ]);

  return (
    <>
      <HeroSection banner={heroBanner ?? undefined} programs={programs} />
      <AboutIntroSection settings={settings} />
      <JourneySection />
      <WhyJapanSection />
      <WhyEdzeroSection settings={settings} />
      <ProgramsSection programs={programs} />
      <StatsSection />
      <PartnersSection partners={partners} />
      <TestimonialsSection testimonials={testimonials} />
      <NewsSection articles={articles} locale={locale} />
      <JoinUsSection banners={banners} settings={settings} />
      <CTASection settings={settings} />
    </>
  );
}
