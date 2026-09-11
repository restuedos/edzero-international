import {
  Award,
  BookOpen,
  Briefcase,
  Building2,
  CheckCircle2,
  CircleCheck,
  Globe,
  GraduationCap,
  Handshake,
  Heart,
  Lightbulb,
  MapPin,
  Plane,
  Shield,
  Sparkles,
  Star,
  Target,
  TrendingUp,
  Users,
  Zap,
  type LucideIcon,
} from "lucide-react";
import iconConfig from "../../../shared/home-highlight-icons.json";

export type HomeHighlightIconName = (typeof iconConfig.icons)[number];

const ICON_MAP: Record<HomeHighlightIconName, LucideIcon> = {
  "trending-up": TrendingUp,
  sparkles: Sparkles,
  globe: Globe,
  shield: Shield,
  award: Award,
  users: Users,
  "check-circle-2": CheckCircle2,
  briefcase: Briefcase,
  "graduation-cap": GraduationCap,
  "building-2": Building2,
  "book-open": BookOpen,
  lightbulb: Lightbulb,
  heart: Heart,
  star: Star,
  "map-pin": MapPin,
  plane: Plane,
  handshake: Handshake,
  target: Target,
  zap: Zap,
  "circle-check": CircleCheck,
};

export function isHomeHighlightIconName(value: string): value is HomeHighlightIconName {
  return (iconConfig.icons as string[]).includes(value);
}

export function resolveLucideIcon(
  name?: string | null,
  fallback: LucideIcon = CheckCircle2,
): LucideIcon {
  if (name && isHomeHighlightIconName(name)) {
    return ICON_MAP[name];
  }
  return fallback;
}

export function getDefaultHighlightIcon(
  section: "Why Japan" | "Why EDZero",
  index: number,
): HomeHighlightIconName {
  const defaults =
    section === "Why Japan" ? iconConfig.defaults.whyJapan : iconConfig.defaults.whyEdzero;
  return defaults[index % defaults.length] as HomeHighlightIconName;
}
