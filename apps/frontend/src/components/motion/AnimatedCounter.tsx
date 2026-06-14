"use client";

import { useEffect, useRef, useState } from "react";

interface AnimatedCounterProps {
  value: string;
  className?: string;
}

function parseCounter(value: string) {
  const match = value.match(/^(\d+)(.*)$/);
  if (!match) return null;
  return { number: Number(match[1]), suffix: match[2] };
}

export function AnimatedCounter({ value, className }: AnimatedCounterProps) {
  const parsed = parseCounter(value);
  const [display, setDisplay] = useState(parsed ? 0 : null);
  const ref = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!parsed || !ref.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || hasAnimated.current) return;
        hasAnimated.current = true;

        const duration = 1400;
        const start = performance.now();
        const target = parsed.number;

        const tick = (now: number) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - (1 - progress) ** 3;
          setDisplay(Math.round(target * eased));
          if (progress < 1) requestAnimationFrame(tick);
        };

        requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );

    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [parsed]);

  if (!parsed) {
    return <span className={className}>{value}</span>;
  }

  return (
    <span ref={ref} className={className}>
      {display ?? 0}
      {parsed.suffix}
    </span>
  );
}
