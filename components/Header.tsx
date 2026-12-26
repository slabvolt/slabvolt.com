import Image from "next/image";
import Link from "next/link";
import { ExternalLink } from "@/components/ExternalLink";
import { NAV_PAGES, REPO_URL, X_URL } from "@/lib/site";

export function Header() {
  return (
    <header className="site-header" id="top">
      <div className="wrap bar">
        <Link className="brand" href="/" aria-label="Slabvolt">
          <Image
            src="/brand/slabvolt-horizontal.svg"
            alt=""
            width={1130}
            height={300}
            unoptimized
            loading="eager"
          />
        </Link>
        <nav className="nav" aria-label="Site">
          {NAV_PAGES.map((page) => (
            <Link key={page.href} href={page.href}>
              {page.label}
            </Link>
          ))}
          <ExternalLink href={REPO_URL}>GitHub</ExternalLink>
          <ExternalLink href={X_URL}>X</ExternalLink>
        </nav>
      </div>
    </header>
  );
}
