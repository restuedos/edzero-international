export interface StrapiMedia {
  url: string;
  alternativeText?: string | null;
  width?: number;
  height?: number;
  formats?: {
    large?: { url?: string };
    medium?: { url?: string };
    small?: { url?: string };
    thumbnail?: { url?: string };
  };
}

export interface StrapiEntity<T> {
  id: number;
  documentId: string;
  attributes?: T;
}

export interface StrapiResponse<T> {
  data: T;
  meta?: {
    pagination?: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}

export interface Program {
  title: string;
  slug: string;
  excerpt?: string | null;
  thumbnail?: StrapiMedia | null;
  coverImage?: StrapiMedia | null;
  content?: string | null;
  category: string;
  isFeatured?: boolean;
  displayOrder?: number;
  publishedAt?: string | null;
}

export interface Article {
  title: string;
  slug: string;
  excerpt?: string | null;
  thumbnail?: StrapiMedia | null;
  content?: string | null;
  author?: string | null;
  category?: string | null;
  seoTitle?: string | null;
  seoDescription?: string | null;
  isFeatured?: boolean;
  publishedAt?: string | null;
}

export interface TeamMember {
  name: string;
  position: string;
  department: string;
  country: "Indonesia" | "Japan";
  photo?: StrapiMedia | null;
  linkedin?: string | null;
  displayOrder?: number;
}

export interface Partner {
  name: string;
  logo?: StrapiMedia | null;
  description?: string | null;
  website?: string | null;
  displayOrder?: number;
}

export interface Testimonial {
  name: string;
  company?: string | null;
  photo?: StrapiMedia | null;
  content: string;
  displayOrder?: number;
}

export interface Banner {
  title: string;
  subtitle?: string | null;
  image?: StrapiMedia | null;
  buttonLabel?: string | null;
  buttonLink?: string | null;
  displayOrder?: number;
  isActive?: boolean;
}

export interface MissionItem {
  text: string;
}

export interface GlobalSettings {
  companyName: string;
  companyDescription?: string | null;
  serviceLineupDescription?: string | null;
  visionText?: string | null;
  missionItems?: MissionItem[] | null;
  whyEdzeroDescription?: string | null;
  joinUsTitle?: string | null;
  joinUsSubtitle?: string | null;
  address?: string | null;
  phone?: string | null;
  email?: string | null;
  whatsapp?: string | null;
  googleMapsEmbed?: string | null;
  facebook?: string | null;
  instagram?: string | null;
  linkedin?: string | null;
  youtube?: string | null;
  captchaEnabled?: boolean;
  captchaProvider?: "turnstile" | "recaptcha";
  captchaSiteKey?: string | null;
}

export interface ServiceStep {
  key: string;
  stepNumber: string;
  label: string;
  title: string;
  description: string;
  detailTitle?: string | null;
  detailBody?: string | null;
  image?: StrapiMedia | null;
  displayOrder?: number;
}

export interface HomeHighlight {
  key: string;
  section: "Why Japan" | "Why EDZero" | "Services Page";
  title?: string | null;
  content: string;
  icon?: string | null;
  displayOrder?: number;
}

export interface StatItem {
  key: string;
  value: string;
  label: string;
  displayOrder?: number;
}

export interface GalleryItem {
  title: string;
  image: StrapiMedia;
  category?: string | null;
  displayOrder?: number;
  isActive?: boolean;
}

export type ProgramItem = StrapiEntity<Program> & Program;
export type ArticleItem = StrapiEntity<Article> & Article;
export type TeamItem = StrapiEntity<TeamMember> & TeamMember;
export type PartnerItem = StrapiEntity<Partner> & Partner;
export type TestimonialItem = StrapiEntity<Testimonial> & Testimonial;
export type BannerItem = StrapiEntity<Banner> & Banner;
export type ServiceStepItem = StrapiEntity<ServiceStep> & ServiceStep;
export type HomeHighlightItem = StrapiEntity<HomeHighlight> & HomeHighlight;
export type StatItemRecord = StrapiEntity<StatItem> & StatItem;
export type GalleryImageItem = StrapiEntity<GalleryItem> & GalleryItem;
