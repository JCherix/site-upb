import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

import { routing } from "@/i18n/routing";
import { CONTACTS, SITE_URL } from "@/lib/site";

import "../globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
  weight: ["600", "700", "800"],
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

function organizationJsonLd(locale: string, description: string) {
  const pt = locale === "pt";
  const home = pt ? `${SITE_URL}/` : `${SITE_URL}/${locale}/`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "UP Bioprodutos",
        legalName: "UP Bioprodutos Ltda",
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}/images/logo-upb.png`,
        image: `${SITE_URL}/images/og-upb.jpg`,
        description,
        foundingLocation: { "@type": "Place", name: "Brasil" },
        areaServed: "Worldwide",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Fazenda Jacutinga, s/n, Prédio 3, Sala 1, Bairro Mil Alqueires (Zona Rural)",
          addressLocality: "Lucélia",
          addressRegion: "SP",
          postalCode: "17789-899",
          addressCountry: "BR",
        },
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: pt ? "comercial" : "sales",
            name: CONTACTS.commercial.name,
            email: CONTACTS.commercial.email,
            availableLanguage: ["Portuguese", "English"],
          },
          {
            "@type": "ContactPoint",
            contactType: pt ? "suporte técnico" : "technical support",
            name: CONTACTS.technical.name,
            email: CONTACTS.technical.email,
            availableLanguage: ["Portuguese", "English"],
          },
        ],
        knowsAbout: pt
          ? ["ácido butírico", "ácidos orgânicos", "fermentação", "biotecnologia", "biorrefinaria", "química renovável", "resíduos agroindustriais"]
          : ["butyric acid", "organic acids", "fermentation", "biotechnology", "biorefinery", "renewable chemicals", "agro-industrial residues"],
        makesOffer: {
          "@type": "Offer",
          itemOffered: {
            "@type": "Product",
            name: pt ? "Ácido butírico de origem biológica" : "Bio-based butyric acid",
            category: pt ? "Química renovável" : "Renewable chemicals",
          },
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: home,
        name: "UP Bioprodutos",
        inLanguage: pt ? "pt-BR" : "en",
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
    ],
  };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  return {
    title: t("title"),
    description: t("description"),
    metadataBase: new URL(SITE_URL),
    alternates: {
      canonical: locale === "pt" ? "/" : `/${locale}/`,
      languages: { "pt-BR": "/", en: "/en/" },
    },
    openGraph: {
      title: t("title"),
      description: t("description"),
      url: locale === "pt" ? "/" : `/${locale}/`,
      siteName: "UP Bioprodutos",
      locale: locale === "pt" ? "pt_BR" : "en_US",
      type: "website",
      images: [{ url: "/images/og-upb.jpg", width: 1200, height: 630, alt: "UP Bioprodutos" }],
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const meta = await getTranslations({ locale, namespace: "meta" });
  const jsonLd = organizationJsonLd(locale, meta("description"));

  return (
    <html
      lang={locale === "pt" ? "pt-BR" : locale}
      className={`${inter.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-paper text-ink">
        <script
          type="application/ld+json"
          // JSON.stringify output is safe here; "<" is escaped to avoid closing the script tag
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <NextIntlClientProvider>{children}</NextIntlClientProvider>
      </body>
    </html>
  );
}
