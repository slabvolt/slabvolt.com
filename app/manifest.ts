import type { MetadataRoute } from "next";
import { DESCRIPTION } from "@/lib/site";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Slabvolt",
    short_name: "Slabvolt",
    description: DESCRIPTION,
    start_url: "/",
    display: "standalone",
    background_color: "#060608",
    theme_color: "#060608",
    lang: "en",
    icons: [
      {
        src: "/brand/slabvolt-icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/brand/slabvolt-icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
