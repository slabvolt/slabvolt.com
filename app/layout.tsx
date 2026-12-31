import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { Analytics } from "@vercel/analytics/next";
import { DESCRIPTION, jsonLd, OG_IMAGE, SITE_URL } from "@/lib/site";
import "./globals.css";

const jetbrainsMono = localFont({
  src: "../fonts/JetBrainsMonoNL-Regular.woff2",
  weight: "400",
  style: "normal",
  display: "swap",
  variable: "--font-mono",
  adjustFontFallback: "Arial",
  preload: true,
  fallback: ["ui-monospace", "Menlo", "Consolas", "monospace"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Slabvolt™ — ESP32 circuit simulator",
  description: DESCRIPTION,
  applicationName: "Slabvolt",
  keywords: [
    "Slabvolt",
    "ESP32 circuit simulator",
    "ESP32-C3",
    "SPICE",
    "Rust",
  ],
  authors: [{ name: "Stefan Norval", url: "https://github.com/sjnorval" }],
  creator: "Stefan Norval",
  alternates: { canonical: "/" },
  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Slabvolt",
    title: "Slabvolt™ — ESP32 circuit simulator",
    description: DESCRIPTION,
    locale: "en",
    images: [
      {
        url: OG_IMAGE,
        width: 1280,
        height: 640,
        alt: "Slabvolt. Rust ESP32 circuit simulator.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Slabvolt™ — ESP32 circuit simulator",
    description: DESCRIPTION,
    images: [OG_IMAGE],
    creator: "@j4mj4r",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#060608",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={jetbrainsMono.variable}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
