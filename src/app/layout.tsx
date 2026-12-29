import type { Metadata, Viewport } from "next";
import Script from "next/script";
import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { WhatsAppProvider } from "@/components/WhatsAppContext";
import { PARTNERS, SITE, UNITS } from "@/data/site";
import { GA4_ID, GOOGLE_ADS_ID } from "@/lib/tracking";
import { monogram, sans, serif } from "./fonts";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: `${SITE.brandName} — ${SITE.tagline} | ES e PA`,
  description:
    "Ferreguete & Gregório Advocacia: orientação clara sobre aposentadoria por idade, revisão de valores, benefício negado, BPC/LOAS e auxílios do INSS no Espírito Santo e no Pará.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: SITE.url,
    siteName: SITE.fullName,
    title: `${SITE.brandName} — ${SITE.tagline} | ES e PA`,
    description:
      "Orientação jurídica clara sobre aposentadoria e benefícios do INSS no Espírito Santo e no Pará.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LegalService",
  name: SITE.fullName,
  taxID: SITE.cnpj,
  url: SITE.url,
  description:
    "Advocacia previdenciária com atuação no Espírito Santo (Vitória) e no Pará (Goianésia do Pará).",
  areaServed: ["Espírito Santo", "Pará"],
  telephone: [UNITS.ES.phoneDisplay, UNITS.PA.phoneDisplay],
  email: PARTNERS.map((p) => p.email),
  founder: PARTNERS.map((p) => ({
    "@type": "Person",
    name: p.name,
    jobTitle: p.role,
    email: p.email,
    identifier: p.oab,
  })),
  sameAs: [SITE.instagramUrl, SITE.facebookUrl],
};

const gtagInitSnippet = `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA4_ID}');
gtag('config', '${GOOGLE_ADS_ID}');
`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      className={`${serif.variable} ${monogram.variable} ${sans.variable}`}
      lang="pt-BR"
    >
      <body className="bg-canvas text-ink font-sans antialiased selection:bg-gold-champagne selection:text-bordo-dark pb-24 sm:pb-0">
        {/* Google tag (gtag.js) — carregado após interatividade para priorizar a dobra inicial */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-gtag-init" strategy="afterInteractive">
          {gtagInitSnippet}
        </Script>
        <a className="skip-link" href="#conteudo-principal">
          Pular para o conteúdo principal
        </a>
        <WhatsAppProvider>
          <Header />
          <main id="conteudo-principal" tabIndex={-1}>
            {children}
          </main>
          <Footer />
        </WhatsAppProvider>
        <script
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
          type="application/ld+json"
        />
      </body>
    </html>
  );
}
