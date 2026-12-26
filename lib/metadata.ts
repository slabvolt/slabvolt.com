import type { Metadata } from "next";
import { OG_IMAGE, SITE_URL } from "@/lib/site";

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
};

export function pageMetadata({ title, description, path }: PageMetaInput): Metadata {
  const url = path === "/" ? SITE_URL : `${SITE_URL}${path}`;

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url,
      siteName: "Slabvolt",
      title,
      description,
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
      title,
      description,
      images: [OG_IMAGE],
      creator: "@j4mj4r",
    },
  };
}
