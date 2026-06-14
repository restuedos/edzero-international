import { ProgramsSection } from "@/components/programs/ProgramsSection";
import { AboutIntroSection } from "@/components/sections/AboutIntroSection";
import { CTASection } from "@/components/sections/CTASection";
import { FloatingNews } from "@/components/sections/FloatingNews";
import { HeroSection } from "@/components/sections/HeroSection";
import { JoinUsSection } from "@/components/sections/JoinUsSection";
import { JourneySection } from "@/components/sections/JourneySection";
import { NewsSection } from "@/components/sections/NewsSection";
import { PartnersSection } from "@/components/sections/PartnersSection";
import { StatsSection } from "@/components/sections/StatsSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { WhyIjefSection } from "@/components/sections/WhyIjefSection";
import { WhyJapanSection } from "@/components/sections/WhyJapanSection";
import { getArticles } from "@/lib/api/articles";
import { getActiveBanners } from "@/lib/api/banners";
import { getPartners } from "@/lib/api/partners";
import { getPrograms } from "@/lib/api/programs";
import { getTestimonials } from "@/lib/api/testimonials";
import { getGlobalSettings } from "@/lib/api/settings";
import { getRequestLocale } from "@/lib/i18n/get-locale";

export async function HomePage() {
  const locale = await getRequestLocale();
  const [settings, banners, programs, partners, testimonials, articles] = await Promise.all([
    getGlobalSettings(),
    getActiveBanners(),
    getPrograms({ featured: true }),
    getPartners(),
    getTestimonials(),
    getArticles(),
  ]);

  const floatingArticle = articles.find((article) => article.isFeatured) ?? articles[0];

  return (
    <>
      <HeroSection banners={banners} programs={programs} />
      <AboutIntroSection settings={settings} />
      <JourneySection />
      <WhyJapanSection />
      <WhyIjefSection settings={settings} />
      <ProgramsSection programs={programs} />
      <StatsSection />
      <PartnersSection partners={partners} />
      <TestimonialsSection testimonials={testimonials} />
      <NewsSection articles={articles} locale={locale} />
      <JoinUsSection banners={banners} settings={settings} />
      <CTASection settings={settings} />
      <FloatingNews article={floatingArticle} />
    </>
  );
}
