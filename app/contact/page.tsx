import { ExternalLink } from "@/components/ExternalLink";
import { DocPage } from "@/components/DocPage";
import { pageMetadata } from "@/lib/metadata";
import {
  AUTHOR_NAME,
  DISCUSSIONS_URL,
  ISSUES_URL,
  REPO_URL,
  X_URL,
} from "@/lib/site";

export const metadata = pageMetadata({
  title: "Contact Slabvolt™",
  description:
    "Contact paths for Slabvolt: commercial licensing enquiries, GitHub bug reports and feature discussions, and X @j4mj4r.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <DocPage
      variant="contact"
      title="Contact"
      lead="Slabvolt™ is pre-alpha and maintained in spare time. Help is given on a best-effort basis."
    >
      <div className="contact-grid">
        <section aria-labelledby="contact-licence-title">
          <h2 id="contact-licence-title">Commercial licensing</h2>
          <p className="doc-copy">
            A commercial licence is available separately from the AGPL-3.0-or-later source
            licence. Send commercial licensing enquiries to {AUTHOR_NAME} on{" "}
            <ExternalLink href={X_URL}>X (@j4mj4r)</ExternalLink> or through{" "}
            <ExternalLink href={DISCUSSIONS_URL}>GitHub Discussions</ExternalLink>.
          </p>
        </section>
        <section aria-labelledby="contact-bugs-title">
          <h2 id="contact-bugs-title">Bugs and features</h2>
          <p className="doc-copy">
            Open an issue on GitHub with one of the forms:{" "}
            <ExternalLink href={ISSUES_URL}>new issue</ExternalLink>. Use the bug report form
            for crashes, wrong behaviour, or simulation results that differ from ngspice, a
            datasheet, or hardware. Use the feature request form for concrete improvements.
          </p>
          <p className="doc-copy">
            Repository:{" "}
            <ExternalLink href={REPO_URL}>github.com/slabvolt/slabvolt</ExternalLink>
          </p>
        </section>
        <section aria-labelledby="contact-talk-title">
          <h2 id="contact-talk-title">Questions</h2>
          <p className="doc-copy">
            Use <ExternalLink href={DISCUSSIONS_URL}>GitHub Discussions</ExternalLink> for
            how-to questions and for ideas that are not yet concrete enough for an issue.
            Follow or message <ExternalLink href={X_URL}>@j4mj4r on X</ExternalLink>.
          </p>
        </section>
        <section aria-labelledby="contact-security-title">
          <h2 id="contact-security-title">Security</h2>
          <p className="doc-copy">
            Do not report vulnerabilities in public issues. Follow the security policy in the
            repository:{" "}
            <ExternalLink href={`${REPO_URL}/blob/main/SECURITY.md`}>SECURITY.md</ExternalLink>.
          </p>
        </section>
      </div>
    </DocPage>
  );
}
