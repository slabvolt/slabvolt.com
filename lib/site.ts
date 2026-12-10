export const SITE_URL = "https://slabvolt.com";
export const SITE_NAME = "Slabvolt";
export const DESCRIPTION =
  "Open-source ESP32 circuit simulator written in Rust. Run real, unmodified firmware against a SPICE-grade analog circuit.";
export const REPO_URL = "https://github.com/sjnorval/Ohmforge";
export const X_URL = "https://x.com/j4mj4r";
export const AUTHOR_NAME = "Stefan Norval";
export const AUTHOR_GITHUB = "https://github.com/sjnorval";
export const LICENSE_NAME = "AGPL-3.0-or-later";
export const LICENSE_URL = "https://www.gnu.org/licenses/agpl-3.0.html";
export const OG_IMAGE = "/brand/slabvolt-social-preview.png";

export const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareSourceCode",
  name: "Slabvolt",
  description: DESCRIPTION,
  url: SITE_URL,
  codeRepository: REPO_URL,
  programmingLanguage: "Rust",
  license: LICENSE_URL,
  version: "0.0.1",
  author: {
    "@type": "Person",
    name: AUTHOR_NAME,
    url: AUTHOR_GITHUB,
  },
};
