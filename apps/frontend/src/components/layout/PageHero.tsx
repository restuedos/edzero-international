import { SectionHeader } from "@/components/layout/SectionHeader";
import { Container } from "@/components/ui/container";

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  description?: string;
}

export function PageHero({ eyebrow, title, description }: PageHeroProps) {
  return (
    <section className="page-hero">
      <Container className="relative z-10">
        <SectionHeader
          eyebrow={eyebrow}
          title={title}
          description={description}
          variant="inverse"
          as="h1"
        />
      </Container>
    </section>
  );
}
