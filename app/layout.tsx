import type { Metadata } from "next";
import { Fraunces, IBM_Plex_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  axes: ["opsz", "SOFT", "WONK"],
});

const sans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://idphotoai.app"),
  title: "IDPhotoAI — The Darkroom for AI ID Photos",
  description:
    "AI background removal, one-tap color switch, precision KB compression, compliance check, print layout. Free, no sign-up.",
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: "IDPhotoAI — Precision ID photos, developed.",
    description:
      "AI-powered passport & visa photos. 13 countries. Background removal, KB compression, compliance check.",
    url: "https://idphotoai.app",
    siteName: "IDPhotoAI",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "IDPhotoAI — Precision ID photos, developed.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "IDPhotoAI — Precision ID photos, developed.",
    description:
      "AI-powered passport & visa photos. 13 countries. Free, no sign-up.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body className="font-sans min-h-screen">{children}</body>
    </html>
  );
}
