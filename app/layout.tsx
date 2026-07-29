import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";

const canonicalUrl = "https://truetonestech.com/";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const forwardedHost = requestHeaders
    .get("x-forwarded-host")
    ?.split(",")[0]
    ?.trim();
  const host = forwardedHost || requestHeaders.get("host") || "truetonestech.com";
  const safeHost = /^[a-z0-9.-]+(?::\d+)?$/i.test(host)
    ? host
    : "truetonestech.com";
  const forwardedProtocol = requestHeaders
    .get("x-forwarded-proto")
    ?.split(",")[0]
    ?.trim();
  const protocol =
    forwardedProtocol === "http" || forwardedProtocol === "https"
      ? forwardedProtocol
      : safeHost.includes("localhost")
        ? "http"
        : "https";
  const requestOrigin = new URL(`${protocol}://${safeHost}`);
  const hostname = requestOrigin.hostname.replace(/^www\./, "");
  const isProduction = hostname === "truetonestech.com";
  const socialImage = new URL("/og.png", requestOrigin).toString();

  return {
    metadataBase: requestOrigin,
    title: "True Tones Tech | Church Technology That Supports Ministry",
    description:
      "Practical, ministry-focused help with church audio, video, livestreaming, networking, security, and websites.",
    alternates: {
      canonical: canonicalUrl,
    },
    robots: isProduction
      ? { index: true, follow: true }
      : { index: false, follow: false },
    openGraph: {
      title: "True Tones Tech",
      description: "Helping churches be seen, heard, and connected.",
      url: canonicalUrl,
      siteName: "True Tones Tech",
      type: "website",
      images: [
        {
          url: socialImage,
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
      images: [socialImage],
    },
    icons: {
      icon: "/favicon.svg",
      shortcut: "/favicon.svg",
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
