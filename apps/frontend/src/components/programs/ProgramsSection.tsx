"use client";

import { useState } from "react";
import { FadeIn } from "@/components/motion/FadeIn";
import { SectionHeading } from "@/components/motion/SectionHeading";
import { useI18n } from "@/components/i18n/I18nProvider";
import { ProgramCard } from "@/components/cards/ProgramCard";
import { Container } from "@/components/ui/container";
import type { ProgramItem } from "@/types";
import { ProgramDetailModal } from "./ProgramDetailModal";

interface ProgramsSectionProps {
  programs: ProgramItem[];
}

export function ProgramsSection({ programs }: ProgramsSectionProps) {
  const { t } = useI18n();
  const programsT = t.home.programs;
  const [selectedProgram, setSelectedProgram] = useState<ProgramItem | null>(null);
  const displayPrograms = programs.slice(0, 6);
  const featured = displayPrograms[0];
  const rest = displayPrograms.slice(1);

  return (
    <section id="program" className="section-padding scroll-mt-24">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow={programsT.eyebrow}
            title={
              <>
                {programsT.title}
                <span className="block text-primary">{programsT.titleAccent}</span>
              </>
            }
            description={programsT.description}
            className="max-w-2xl"
          />
          <p className="hidden font-display text-6xl font-bold text-primary/10 sm:block">05+</p>
        </div>

        {featured ? (
          <div className="mt-14 grid gap-6 lg:grid-cols-12">
            <FadeIn className="lg:col-span-5">
              <ProgramCard
                program={featured}
                index={1}
                variant="featured"
                onSelect={() => setSelectedProgram(featured)}
              />
            </FadeIn>
            <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
              {rest.map((program, index) => (
                <FadeIn key={program.documentId} delay={(index + 1) * 0.06}>
                  <ProgramCard
                    program={program}
                    index={index + 2}
                    onSelect={() => setSelectedProgram(program)}
                  />
                </FadeIn>
              ))}
            </div>
          </div>
        ) : null}
      </Container>

      <ProgramDetailModal program={selectedProgram} onClose={() => setSelectedProgram(null)} />
    </section>
  );
}
