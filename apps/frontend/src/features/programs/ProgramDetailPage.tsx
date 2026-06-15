import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { getProgramBySlug } from "@/lib/api/programs";
import { resolveMediaUrl } from "@/lib/api/client";
import { getRequestLocale } from "@/lib/i18n/get-locale";
import { getMessages } from "@/lib/i18n/messages";
import { sanitizeRichTextHtml } from "@/lib/sanitize-html";

interface ProgramDetailPageProps {
  slug: string;
}

export async function ProgramDetailPage({ slug }: ProgramDetailPageProps) {
  const locale = await getRequestLocale();
  const t = getMessages(locale);
  const program = await getProgramBySlug(slug);

  if (!program) {
    notFound();
  }

  const imageUrl = resolveMediaUrl(program.coverImage ?? program.thumbnail);
  const sanitizedContent = program.content ? sanitizeRichTextHtml(program.content) : "";

  return (
    <section className="section-padding">
      <Container className="max-w-4xl">
        <Link href="/#program" className="text-sm font-semibold text-primary hover:underline">
          ← {t.program.backToPrograms}
        </Link>

        <div className="mt-6 flex flex-col gap-4">
          {program.category ? <Badge>{program.category}</Badge> : null}
          <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
            {program.title}
          </h1>
          {program.excerpt ? (
            <p className="text-lg leading-8 text-muted-foreground">{program.excerpt}</p>
          ) : null}
        </div>

        {imageUrl ? (
          <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-[2rem] border border-border">
            <Image
              src={imageUrl}
              alt={program.title}
              fill
              className="object-cover"
              sizes="(max-width: 896px) 100vw, 896px"
              priority
            />
          </div>
        ) : null}

        {sanitizedContent ? (
          <div
            className="cms-rich-text mt-10"
            dangerouslySetInnerHTML={{ __html: sanitizedContent }}
          />
        ) : (
          <p className="mt-10 text-muted-foreground leading-7">
            {t.program.noContent} {program.title}.
          </p>
        )}

        <div className="mt-10">
          <Button asChild>
            <Link href="/contact">{t.program.consult}</Link>
          </Button>
        </div>
      </Container>
    </section>
  );
}
