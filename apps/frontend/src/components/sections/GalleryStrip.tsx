"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { CoverReveal } from "@/components/motion/CoverReveal";
import { useI18n } from "@/components/i18n/I18nProvider";
import { cn } from "@/lib/utils/cn";

export type GalleryStripItem = {
  id: string;
  src: string;
  alt: string;
};

interface GalleryStripProps {
  items: GalleryStripItem[];
  className?: string;
}

function useGalleryVisibleCount() {
  const [visibleCount, setVisibleCount] = useState(4);

  useEffect(() => {
    const queries = [
      { media: window.matchMedia("(min-width: 1024px)"), count: 4 },
      { media: window.matchMedia("(min-width: 768px)"), count: 3 },
      { media: window.matchMedia("(min-width: 640px)"), count: 2 },
    ];

    const update = () => {
      const matched = queries.find(({ media }) => media.matches);
      setVisibleCount(matched?.count ?? 1);
    };

    update();

    for (const { media } of queries) {
      media.addEventListener("change", update);
    }

    return () => {
      for (const { media } of queries) {
        media.removeEventListener("change", update);
      }
    };
  }, []);

  return visibleCount;
}

function GalleryImage({
  item,
  priority,
  visibleCount,
}: {
  item: GalleryStripItem;
  priority?: boolean;
  visibleCount: number;
}) {
  return (
    <CoverReveal
      className={cn(
        "relative overflow-hidden",
        visibleCount === 1
          ? "aspect-[16/10] sm:aspect-[5/3]"
          : "aspect-[4/3] sm:aspect-[16/10] lg:aspect-[5/4]",
      )}
    >
      <Image
        src={item.src}
        alt={item.alt}
        fill
        className="object-cover transition-transform duration-500 hover:scale-105"
        sizes={
          visibleCount === 1
            ? "100vw"
            : visibleCount === 2
              ? "50vw"
              : visibleCount === 3
                ? "33vw"
                : "25vw"
        }
        priority={priority}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-secondary/40 via-transparent to-transparent" />
    </CoverReveal>
  );
}

function GalleryStaticGrid({
  items,
  visibleCount,
}: {
  items: GalleryStripItem[];
  visibleCount: number;
}) {
  return (
    <div
      className={cn(
        "grid gap-2 sm:gap-3",
        visibleCount === 1 && "grid-cols-1",
        visibleCount === 2 && "grid-cols-2",
        visibleCount === 3 && "grid-cols-2 md:grid-cols-3",
        visibleCount >= 4 && "grid-cols-2 lg:grid-cols-4",
      )}
    >
      {items.map((item, index) => (
        <GalleryImage
          key={item.id}
          item={item}
          visibleCount={visibleCount}
          priority={index === 0}
        />
      ))}
    </div>
  );
}

export function GalleryStrip({ items, className }: GalleryStripProps) {
  const visibleCount = useGalleryVisibleCount();
  const count = items.length;

  if (count === 0) return null;

  if (count <= visibleCount) {
    return (
      <div className={className}>
        <GalleryStaticGrid items={items} visibleCount={visibleCount} />
      </div>
    );
  }

  return (
    <div className={className}>
      <GalleryCarousel items={items} visibleCount={visibleCount} />
    </div>
  );
}

function GalleryCarousel({
  items,
  visibleCount,
}: {
  items: GalleryStripItem[];
  visibleCount: number;
}) {
  const { t } = useI18n();
  const count = items.length;
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const extendedItems = useMemo(() => [...items, ...items], [items]);

  const [startIndex, setStartIndex] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [itemStep, setItemStep] = useState(0);
  const [itemWidth, setItemWidth] = useState(0);

  const logicalStart = ((startIndex % count) + count) % count;

  const measureTrack = useCallback(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    const gap =
      Number.parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap || "0") || 0;
    const width = (viewport.clientWidth - gap * (visibleCount - 1)) / visibleCount;

    setItemWidth(width);
    setItemStep(width + gap);
  }, [visibleCount]);

  useEffect(() => {
    setStartIndex(0);
    setAnimate(false);
    measureTrack();
  }, [visibleCount, measureTrack]);

  useEffect(() => {
    measureTrack();
    const viewport = viewportRef.current;
    if (!viewport) return;

    const observer = new ResizeObserver(measureTrack);
    observer.observe(viewport);
    return () => observer.disconnect();
  }, [measureTrack]);

  useEffect(() => {
    if (!animate) {
      const frame = requestAnimationFrame(() => {
        requestAnimationFrame(() => setAnimate(true));
      });
      return () => cancelAnimationFrame(frame);
    }
  }, [animate, startIndex]);

  const go = useCallback((direction: -1 | 1) => {
    setAnimate(true);
    setStartIndex((current) => current + direction);
  }, []);

  const handleTransitionEnd = () => {
    if (startIndex >= count) {
      setAnimate(false);
      setStartIndex(startIndex - count);
      return;
    }

    if (startIndex < 0) {
      setAnimate(false);
      setStartIndex(startIndex + count);
    }
  };

  useEffect(() => {
    const timer = window.setInterval(() => {
      go(1);
    }, 6000);

    return () => window.clearInterval(timer);
  }, [go]);

  const goToStart = (targetIndex: number) => {
    if (targetIndex === logicalStart) return;

    setAnimate(true);

    if (startIndex >= count) {
      setStartIndex(targetIndex + count);
      return;
    }

    setStartIndex(targetIndex);
  };

  const goPrevious = () => {
    if (startIndex === 0) {
      setAnimate(false);
      setStartIndex(count);
      requestAnimationFrame(() => {
        setAnimate(true);
        setStartIndex(count - 1);
      });
      return;
    }

    go(-1);
  };

  return (
    <div className="relative">
      <div ref={viewportRef} className="overflow-hidden">
        <div
          ref={trackRef}
          className="flex gap-2 sm:gap-3"
          style={{
            transform: itemStep ? `translateX(-${startIndex * itemStep}px)` : undefined,
            transition: animate && itemStep ? "transform 500ms ease-out" : "none",
          }}
          onTransitionEnd={handleTransitionEnd}
        >
          {extendedItems.map((item, index) => (
            <div
              key={`${item.id}-${index}`}
              className="shrink-0"
              style={
                itemWidth
                  ? { width: itemWidth }
                  : { width: `calc((100% - 0.5rem * ${visibleCount - 1}) / ${visibleCount})` }
              }
            >
              <GalleryImage item={item} visibleCount={visibleCount} priority={index === 0} />
            </div>
          ))}
        </div>
      </div>

      <button
        type="button"
        onClick={goPrevious}
        className="absolute left-2 top-1/2 z-10 -translate-y-1/2 rounded-full border border-border/80 bg-card/95 p-2 text-foreground shadow-md backdrop-blur-sm transition-colors hover:bg-primary hover:text-white sm:left-3"
        aria-label={t.common.previous}
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        type="button"
        onClick={() => go(1)}
        className="absolute right-2 top-1/2 z-10 -translate-y-1/2 rounded-full border border-border/80 bg-card/95 p-2 text-foreground shadow-md backdrop-blur-sm transition-colors hover:bg-primary hover:text-white sm:right-3"
        aria-label={t.common.next}
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      <div className="mt-4 flex justify-center gap-2">
        {items.map((item, dotIndex) => (
          <button
            key={item.id}
            type="button"
            onClick={() => goToStart(dotIndex)}
            className={cn(
              "h-1.5 rounded-full transition-all",
              dotIndex === logicalStart
                ? "w-8 bg-primary"
                : "w-4 bg-muted-foreground/30 hover:bg-muted-foreground/50",
            )}
            aria-label={t.common.goToSlide.replace("{index}", String(dotIndex + 1))}
          />
        ))}
      </div>
    </div>
  );
}
