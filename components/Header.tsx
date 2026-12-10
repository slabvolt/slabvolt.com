import Image from "next/image";
import { ExternalLink } from "@/components/ExternalLink";
import { REPO_URL, X_URL } from "@/lib/site";

export function Header() {
  return (
    <header className="site-header" id="top">
      <div className="wrap bar">
        <a className="brand" href="#top" aria-label="Slabvolt">
          <Image
            src="/brand/slabvolt-horizontal.svg"
            alt=""
            width={1130}
            height={300}
            unoptimized
            loading="eager"
          />
        </a>
        <nav className="nav" aria-label="Project links">
          <ExternalLink href={REPO_URL}>GitHub</ExternalLink>
          <ExternalLink href={X_URL}>X</ExternalLink>
        </nav>
      </div>
    </header>
  );
}
