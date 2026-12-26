"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ExternalLink } from "@/components/ExternalLink";
import { NAV_PAGES, REPO_URL, X_URL } from "@/lib/site";

type SiteNavProps = {
  variant: "header" | "footer";
};

export function SiteNav({ variant }: SiteNavProps) {
  const pathname = usePathname();

  return (
    <nav className={variant === "header" ? "nav" : "footer-links"} aria-label="Site">
      {NAV_PAGES.map((page) => {
        const current = pathname === page.href;
        return (
          <Link
            key={page.href}
            href={page.href}
            aria-current={current ? "page" : undefined}
            className={current ? "is-current" : undefined}
          >
            {page.label}
          </Link>
        );
      })}
      <ExternalLink href={REPO_URL}>GitHub</ExternalLink>
      <ExternalLink href={X_URL}>X</ExternalLink>
    </nav>
  );
}
