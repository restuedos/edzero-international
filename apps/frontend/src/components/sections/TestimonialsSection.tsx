import { TestimonialsCarousel } from "@/components/sections/TestimonialsCarousel";
import type { TestimonialItem } from "@/types";

interface TestimonialsSectionProps {
  testimonials: TestimonialItem[];
}

export function TestimonialsSection({ testimonials }: TestimonialsSectionProps) {
  return <TestimonialsCarousel testimonials={testimonials} />;
}
