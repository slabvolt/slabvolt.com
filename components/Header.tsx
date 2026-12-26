import Image from "next/image";
import Link from "next/link";
import { SiteNav } from "@/components/SiteNav";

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
        <SiteNav variant="header" />
      </div>
    </header>
  );
}
