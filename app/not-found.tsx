import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export default function NotFound() {
  return (
    <>
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      <Header />
      <main id="content" className="not-found wrap" tabIndex={-1}>
        <h1 className="status-code">
          <span aria-hidden="true">404</span>
          <span className="sr-only">Page not found</span>
        </h1>
        <p className="pitch">No such page.</p>
        <div className="actions">
          <Link className="btn btn-primary" href="/">
            Back to Slabvolt
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
