import { ExternalLink } from "@/components/ExternalLink";
import {
  AUTHOR_GITHUB,
  AUTHOR_NAME,
  LICENSE_NAME,
  LICENSE_URL,
  REPO_URL,
  X_URL,
} from "@/lib/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <p className="footer-name">Slabvolt™</p>
        <p>
          <ExternalLink href={LICENSE_URL}>{LICENSE_NAME}</ExternalLink>
        </p>
        <p>
          Built by <ExternalLink href={AUTHOR_GITHUB}>{AUTHOR_NAME}</ExternalLink> in South
          Africa.
        </p>
        <p className="footer-links">
          <ExternalLink href={REPO_URL}>GitHub</ExternalLink>
          <ExternalLink href={X_URL}>X</ExternalLink>
        </p>
        <p className="footer-note">
          Formerly Ohmforge. The source will move to github.com/slabvolt.
        </p>
      </div>
    </footer>
  );
}
