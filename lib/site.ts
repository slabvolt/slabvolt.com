export const SITE_URL = "https://slabvolt.com";
export const SITE_NAME = "Slabvolt";
export const DESCRIPTION =
  "Open-source ESP32 circuit simulator written in Rust. Run real, unmodified firmware against a SPICE-grade analog circuit.";
export const REPO_URL = "https://github.com/slabvolt/slabvolt";
export const ORG_URL = "https://github.com/slabvolt";
export const WIKI_URL = "https://github.com/slabvolt/slabvolt/wiki";
export const DISCUSSIONS_URL = "https://github.com/slabvolt/slabvolt/discussions";
export const ISSUES_URL = "https://github.com/slabvolt/slabvolt/issues/new/choose";
export const ROADMAP_URL = "https://github.com/slabvolt/slabvolt/blob/main/docs/ROADMAP.md";
export const PARTS_URL = "https://github.com/slabvolt/slabvolt/tree/main/parts";
export const X_URL = "https://x.com/j4mj4r";
export const AUTHOR_NAME = "Stefan Norval";
export const AUTHOR_GITHUB = "https://github.com/sjnorval";
export const AUTHOR_DESCRIPTION =
  "Stefan Norval created Slabvolt, an open-source ESP32 circuit simulator written in Rust, and maintains the project from South Africa.";
export const LICENSE_NAME = "AGPL-3.0-or-later";
export const LICENSE_URL = "https://www.gnu.org/licenses/agpl-3.0.html";
export const INTEROP_LICENSE_NAME = "MIT OR Apache-2.0";
export const INTEROP_LICENSE_URL = "https://github.com/slabvolt/slabvolt/blob/main/LICENSE-MIT";
export const OG_IMAGE = "/brand/slabvolt-social-preview.png";
export const LAST_MODIFIED = "2026-12-26";

export const NAV_PAGES = [
  { href: "/compare", label: "Compare" },
  { href: "/hardware", label: "Hardware" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const SITEMAP_PATHS = ["/", "/compare", "/hardware", "/about", "/contact"] as const;

export const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareSourceCode",
  name: "Slabvolt",
  alternateName: "Ohmforge",
  description: DESCRIPTION,
  url: SITE_URL,
  codeRepository: REPO_URL,
  programmingLanguage: "Rust",
  applicationCategory: "DeveloperApplication",
  license: LICENSE_URL,
  version: "0.0.1",
  keywords: "ESP32 circuit simulator, ESP32-C3, SPICE, MNA, Rust",
  sameAs: [ORG_URL, REPO_URL, X_URL],
  author: {
    "@type": "Person",
    name: AUTHOR_NAME,
    url: AUTHOR_GITHUB,
    description: AUTHOR_DESCRIPTION,
    sameAs: [AUTHOR_GITHUB, X_URL],
  },
};
