import type { Metadata } from "next";
import "./globals.css";

const canonicalUrl = "https://truetonestech.com/";

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "True Tones Tech",
  url: canonicalUrl,
  logo: `${canonicalUrl}assets/logos/ttt-primary-reverse.svg`,
  image: `${canonicalUrl}og.png`,
  description:
    "Practical, ministry-focused help with church audio, video, livestreaming, networking, security, and websites.",
  email: "mailto:bronsendh@gmail.com",
  telephone: "+1-207-217-5724",
  founder: {
    "@type": "Person",
    name: "Bronsen Hartley",
    jobTitle: "Servant / Founder",
  },
  areaServed: "Northeast United States and beyond",
  knowsAbout: [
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
  title: "True Tones Tech | Church Technology That Supports Ministry",
  description:
    "Practical, ministry-focused help with church audio, video, livestreaming, networking, security, and websites.",
  alternates: {
    canonical: canonicalUrl,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "True Tones Tech",
    description: "Helping churches be seen, heard, and connected.",
    url: canonicalUrl,
    siteName: "True Tones Tech",
    type: "website",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "True Tones Tech — Helping churches be seen, heard, and connected.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "True Tones Tech",
    description: "Helping churches be seen, heard, and connected.",
    images: ["/og.png"],
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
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
