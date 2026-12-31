import Image from "next/image";
import { ExternalLink } from "@/components/ExternalLink";
import { REPO_URL, X_URL } from "@/lib/site";

export function Hero() {
  return (
    <div className="hero">
      <Image
        className="hero-mark"
        src="/brand/slabvolt-stacked.svg"
        alt=""
        width={1000}
        height={1000}
        priority
        unoptimized
      />
      <h1>
        Slabvolt™
        <span>Open-source ESP32 circuit simulator</span>
      </h1>
      <p className="formerly">Formerly Ohmforge.</p>
      <p className="pitch">
        Run real ESP32 firmware against a SPICE-grade analog circuit. Open source, written in
        Rust.
      </p>
      <div className="actions">
        <ExternalLink className="btn btn-primary" href={REPO_URL}>
          View on GitHub
        </ExternalLink>
        <ExternalLink className="btn" href={X_URL}>
          Follow on X
        </ExternalLink>
      </div>
    </div>
  );
}
