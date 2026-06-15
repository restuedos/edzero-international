import Link from "next/link";
import { Container } from "@/components/ui/container";
import { getRequestLocale } from "@/lib/i18n/get-locale";
import { getMessages } from "@/lib/i18n/messages";

export default async function NotFound() {
  const locale = await getRequestLocale();
  const t = getMessages(locale);

  return (
    <section className="py-32">
      <Container className="text-center">
        <h1 className="text-4xl font-bold">{t.notFound.title}</h1>
        <p className="mt-4 text-muted-foreground">{t.notFound.description}</p>
        <Link href="/" className="mt-8 inline-block text-sm font-semibold text-primary">
          {t.notFound.backHome}
        </Link>
      </Container>
    </section>
  );
}
