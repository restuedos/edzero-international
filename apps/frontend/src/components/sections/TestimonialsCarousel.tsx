"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { InViewSlideUp } from "@/components/motion/InViewSlideUp";
import { SectionHeading } from "@/components/motion/SectionHeading";
import { TestimonialCard } from "@/components/cards/TestimonialCard";
import { useI18n } from "@/components/i18n/I18nProvider";
import { Container } from "@/components/ui/container";
import type { TestimonialItem } from "@/types";

interface TestimonialsCarouselProps {
  testimonials: TestimonialItem[];
}

export function TestimonialsCarousel({ testimonials }: TestimonialsCarouselProps) {
  const { t } = useI18n();
  const items = testimonials.slice(0, 8);
  const [index, setIndex] = useState(0);
  const count = items.length;

  useEffect(() => {
    if (count <= 1) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % count);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [count]);

  if (!count) return null;

  const go = (direction: -1 | 1) => {
    setIndex((current) => (current + direction + count) % count);
  };

  return (
    <section id="testimonials" className="section-dark py-20 sm:py-24 scroll-mt-24">
      <Container>
        <SectionHeading
          eyebrow={t.home.testimonials.eyebrow}
          title={t.home.testimonials.title}
          align="center"
          inverse
        />

        <InViewSlideUp delay={0.1} className="relative mt-12">
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${index * 100}%)` }}
            >
              {items.map((testimonial) => (
                <div key={testimonial.documentId} className="w-full shrink-0 px-1">
                  <TestimonialCard testimonial={testimonial} variant="inverse" centered />
                </div>
              ))}
            </div>
          </div>

          {count > 1 ? (
            <>
              <button
                type="button"
                onClick={() => go(-1)}
                className="absolute left-0 top-1/2 z-10 -translate-y-1/2 rounded-full border border-white/20 bg-secondary/80 p-2 text-white transition-colors hover:bg-primary sm:-left-4"
                aria-label={t.common.previous}
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                className="absolute right-0 top-1/2 z-10 -translate-y-1/2 rounded-full border border-white/20 bg-secondary/80 p-2 text-white transition-colors hover:bg-primary sm:-right-4"
                aria-label={t.common.next}
              >
                <ChevronRight className="h-5 w-5" />
              </button>

              <div className="mt-6 flex justify-center gap-2">
                {items.map((item, dotIndex) => (
                  <button
                    key={item.documentId}
                    type="button"
                    onClick={() => setIndex(dotIndex)}
                    className={`h-1.5 rounded-full transition-all ${
                      dotIndex === index ? "w-8 bg-primary" : "w-4 bg-white/30 hover:bg-white/50"
                    }`}
                    aria-label={t.common.goToSlide.replace("{index}", String(dotIndex + 1))}
                  />
                ))}
              </div>
            </>
          ) : null}
        </InViewSlideUp>
      </Container>
    </section>
  );
}
