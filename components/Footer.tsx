import { ExternalLink } from "@/components/ExternalLink";
import { SiteNav } from "@/components/SiteNav";
import {
  AUTHOR_GITHUB,
  AUTHOR_NAME,
  INTEROP_LICENSE_NAME,
  INTEROP_LICENSE_URL,
  LICENSE_NAME,
  LICENSE_URL,
} from "@/lib/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <p className="footer-name">Slabvolt™</p>
          <p className="footer-note">Formerly Ohmforge.</p>
        </div>
        <div className="footer-meta">
          <p>
            Licence: <ExternalLink href={LICENSE_URL}>{LICENSE_NAME}</ExternalLink>
            {" · "}
            interop crates{" "}
            <ExternalLink href={INTEROP_LICENSE_URL}>{INTEROP_LICENSE_NAME}</ExternalLink>
          </p>
          <p>A commercial licence is available separately.</p>
          <p>
            Built by <ExternalLink href={AUTHOR_GITHUB}>{AUTHOR_NAME}</ExternalLink> in South
            Africa.
          </p>
        </div>
        <SiteNav variant="footer" />
      </div>
    </footer>
  );
}
