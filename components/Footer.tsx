import Link from "next/link";
import { ExternalLink } from "@/components/ExternalLink";
import {
  AUTHOR_GITHUB,
  AUTHOR_NAME,
  INTEROP_LICENSE_NAME,
  INTEROP_LICENSE_URL,
  LICENSE_NAME,
  LICENSE_URL,
  NAV_PAGES,
  REPO_URL,
  X_URL,
} from "@/lib/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <p className="footer-name">Slabvolt™</p>
        <p className="footer-note">Formerly Ohmforge.</p>
        <p>
          Licence: <ExternalLink href={LICENSE_URL}>{LICENSE_NAME}</ExternalLink>
          {" · "}
          interop crates <ExternalLink href={INTEROP_LICENSE_URL}>{INTEROP_LICENSE_NAME}</ExternalLink>
        </p>
        <p>A commercial licence is available separately.</p>
        <p>
          Built by <ExternalLink href={AUTHOR_GITHUB}>{AUTHOR_NAME}</ExternalLink> in South
          Africa.
        </p>
        <p className="footer-links">
          {NAV_PAGES.map((page) => (
            <Link key={page.href} href={page.href}>
              {page.label}
            </Link>
          ))}
          <ExternalLink href={REPO_URL}>GitHub</ExternalLink>
          <ExternalLink href={X_URL}>X</ExternalLink>
        </p>
      </div>
    </footer>
  );
}
