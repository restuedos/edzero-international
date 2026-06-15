import { ContactForm } from "@/features/contact/ContactForm";
import { getGlobalSettings } from "@/lib/api/settings";
import { getRequestLocale } from "@/lib/i18n/get-locale";
import { getMessages } from "@/lib/i18n/messages";
import { sanitizeGoogleMapsEmbed } from "@/lib/sanitize-html";
import { Container } from "@/components/ui/container";

export async function ContactPage() {
  const locale = await getRequestLocale();
  const t = getMessages(locale);
  const settings = await getGlobalSettings();
  const mapsEmbed = settings.googleMapsEmbed
    ? sanitizeGoogleMapsEmbed(settings.googleMapsEmbed)
    : "";

  return (
    <section className="section-padding">
      <Container className="mx-auto max-w-3xl">
        <div className="text-center">
          <p className="eyebrow">{t.contact.eyebrow}</p>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">
            {t.contact.title}
          </h1>
          <p className="mt-4 text-muted-foreground leading-7">{t.contact.description}</p>
        </div>

        <div className="mt-10 rounded-[2rem] border border-border bg-card p-8 sm:p-10">
          <ContactForm
            captchaEnabled={Boolean(settings.captchaEnabled && settings.captchaSiteKey?.trim())}
            captchaProvider={settings.captchaProvider ?? "turnstile"}
            captchaSiteKey={settings.captchaSiteKey ?? ""}
          />
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
          {settings.phone ? <p>{t.common.phone}: {settings.phone}</p> : null}
          {settings.email ? <p>{t.common.email}: {settings.email}</p> : null}
          {settings.whatsapp ? <p>{t.footer.whatsapp}: {settings.whatsapp}</p> : null}
        </div>

        {mapsEmbed ? (
          <div className="mt-10 overflow-hidden rounded-[2rem] border border-border">
            <div
              className="aspect-[16/10] w-full [&>iframe]:h-full [&>iframe]:w-full"
              dangerouslySetInnerHTML={{ __html: mapsEmbed }}
            />
          </div>
        ) : null}
      </Container>
    </section>
  );
}
