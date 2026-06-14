import type { Locale } from "./config";
import { getMessages } from "./messages";
import type { ArticleItem, BannerItem, PartnerItem, ProgramItem, TestimonialItem } from "@/types";

export function getFallbackSettings(locale: Locale) {
  const t = getMessages(locale);
  return {
    companyName: "LPK IJEF CORP",
    companyDescription: t.fallback.companyDescription,
    serviceLineupDescription: t.services.description,
    visionText: t.home.about.visionText,
    missionItems: t.home.about.missionItems.map((text) => ({ text })),
    whyIjefDescription: t.home.whyIjef.description,
    joinUsTitle: t.home.joinUs.title,
    joinUsSubtitle: t.home.joinUs.subtitle,
    address:
      "Jl. Raya Padalarang Cisarua KM 2.5 No.5, Kampung Babakan Cinta RT.002 RW.004 Pasirhalang, Cisarua, Bandung Barat, Jawa Barat 40551",
    phone: "+62 821-2998-5660",
    email: "info@ijefcorp.com",
    whatsapp: "+6282129985660",
    googleMapsEmbed: undefined as string | undefined,
  };
}

export function getFallbackBanners(locale: Locale): BannerItem[] {
  const t = getMessages(locale);
  return [
    {
      id: 1,
      documentId: "banner-1",
      title: t.fallback.banner.title,
      subtitle: t.fallback.banner.subtitle,
      buttonLabel: t.fallback.banner.buttonLabel,
      buttonLink: "/#program",
      isActive: true,
      displayOrder: 1,
    },
  ];
}

export function getFallbackPrograms(locale: Locale): ProgramItem[] {
  const t = getMessages(locale);
  return t.fallback.programs.map((program, index) => ({
    id: index + 1,
    documentId: `program-${index + 1}`,
    title: program.title,
    slug: program.slug,
    excerpt: program.excerpt,
    category: program.category,
    isFeatured: true,
    displayOrder: index + 1,
  }));
}

export function getFallbackArticles(locale: Locale): ArticleItem[] {
  const t = getMessages(locale);
  return t.fallback.articles.map((article, index) => ({
    id: index + 1,
    documentId: `article-${index + 1}`,
    title: article.title,
    slug: article.slug,
    excerpt: article.excerpt,
    category: article.category,
    categoryKey: article.categoryKey,
    author: "IJEF Editorial",
    publishedAt: new Date().toISOString(),
    isFeatured: index === 0,
  }));
}

export function getFallbackPartners(locale: Locale): PartnerItem[] {
  const t = getMessages(locale);
  return t.fallback.partners.map((partner, index) => ({
    id: index + 1,
    documentId: `partner-${index + 1}`,
    name: partner.name,
    description: partner.description,
    displayOrder: index + 1,
  }));
}

export function getFallbackTestimonials(locale: Locale): TestimonialItem[] {
  const t = getMessages(locale);
  return t.fallback.testimonials.map((item, index) => ({
    id: index + 1,
    documentId: `testimonial-${index + 1}`,
    name: item.name,
    company: item.company,
    content: item.content,
    displayOrder: index + 1,
  }));
}
