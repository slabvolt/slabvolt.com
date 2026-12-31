import { FeatureWalkthrough } from "@/components/FeatureWalkthrough";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { ScopePanel } from "@/components/ScopePanel";
import { SpecPanel } from "@/components/SpecPanel";
import { StatusPanel } from "@/components/StatusPanel";

export default function HomePage() {
  return (
    <>
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      <Header />
      <main id="content" tabIndex={-1}>
        <div className="wrap deck-page">
          <div className="stage">
            <Hero />
            <ScopePanel />
          </div>
          <SpecPanel />
          <FeatureWalkthrough />
          <StatusPanel />
        </div>
      </main>
      <Footer />
    </>
  );
}
