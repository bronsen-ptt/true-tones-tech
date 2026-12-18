import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import "@fontsource-variable/newsreader/standard-italic.css";
import { contactEmail, facebook, plans } from "./offer";
import "./globals.css";

const canonicalUrl = "https://truetonestech.com/";

const title = "True Tones Tech | Remote Tech Manager for Churches";
const description = "Monthly church website care from $200, Facebook updates and local outreach. Request a custom quote for on-site sound, livestream and presentation systems.";

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "True Tones Tech",
  url: canonicalUrl,
  logo: `${canonicalUrl}assets/logos/ttt-primary-reverse.svg`,
  image: `${canonicalUrl}church-care.jpg`,
  description,
  email: `mailto:${contactEmail}`,
  telephone: "+1-207-217-5724",
  founder: {
    "@type": "Person",
    name: "Bronsen Hartley",
    jobTitle: "Servant / Founder",
  },
  areaServed: "Northeast United States and beyond",
  sameAs: [facebook],
  makesOffer: plans.map(plan => ({
    "@type": "Offer",
    itemOffered: { "@type": "Service", name: plan.name, description: plan.intro },
    priceSpecification: {
      "@type": "UnitPriceSpecification", price: plan.price, priceCurrency: "USD", unitText: "month",
    },
  })),
  knowsAbout: [
    "Monthly church website management",
    "Facebook outreach",
    "Church audio",
    "Church video",
    "Church livestreaming",
    "Church networking",
    "Church security",
    "Church websites",
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(canonicalUrl),
  title,
  description,
  alternates: {
    canonical: canonicalUrl,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title,
    description,
    url: canonicalUrl,
    siteName: "True Tones Tech",
    type: "website",
    images: [
      {
        url: "/church-care.jpg",
        width: 1200,
        height: 630,
        alt: "True Tones Tech — Remote Tech Manager for churches",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/church-care.jpg"],
  },
  icons: {
    icon: "/ttt.svg",
    shortcut: "/ttt.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </body>
    </html>
  );
}
