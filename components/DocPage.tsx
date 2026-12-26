import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

type DocPageProps = {
  title: string;
  lead: string;
  variant: "compare" | "hardware" | "about" | "contact";
  children: ReactNode;
};

export function DocPage({ title, lead, variant, children }: DocPageProps) {
  return (
    <>
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      <Header />
      <main id="content" tabIndex={-1}>
        <div className={`wrap doc-page doc-${variant}`}>
          <header className="doc-intro">
            <h1>{title}</h1>
            <p className="pitch">{lead}</p>
          </header>
          {children}
        </div>
      </main>
      <Footer />
    </>
  );
}
