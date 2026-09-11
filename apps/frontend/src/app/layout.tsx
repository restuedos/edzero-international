import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { I18nProvider } from "@/components/i18n/I18nProvider";
import { PreviewHashScroll } from "@/components/preview/PreviewHashScroll";
import { PreviewBanner } from "@/components/preview/PreviewBanner";
import { StrapiLivePreview } from "@/components/preview/StrapiLivePreview";
import { OrganizationJsonLd } from "@/components/seo/OrganizationJsonLd";
import { getGlobalSettings } from "@/lib/api/settings";
import { getRequestLocale } from "@/lib/i18n/get-locale";
import { isPreviewSessionActive } from "@/lib/preview-context";
import { createPageMetadata } from "@/lib/seo/metadata";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
});

export async function generateMetadata(): Promise<Metadata> {
  return createPageMetadata({
    title: "EDZero International",
    description:
      "LPK pelatihan bahasa & budaya Jepang serta penyaluran tenaga kerja Indonesia ke Jepang. From Zero to Global Career.",
    path: "/",
  });
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = await getGlobalSettings();
  const isPreview = await isPreviewSessionActive();
  const locale = await getRequestLocale();

  return (
    <html lang={locale} className={`${inter.variable} ${plusJakarta.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <OrganizationJsonLd
          description={settings.companyDescription}
          email={settings.email}
          telephone={settings.phone}
        />
        <I18nProvider locale={locale}>
          {isPreview ? <PreviewBanner /> : null}
          <Navbar previewMode={isPreview} />
          <main className="flex-1">{children}</main>
          <Footer previewMode={isPreview} settings={settings} />
          {isPreview ? <PreviewHashScroll /> : null}
          {isPreview ? <StrapiLivePreview /> : null}
        </I18nProvider>
      </body>
    </html>
  );
}
