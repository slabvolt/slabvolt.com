import { ExternalLink } from "@/components/ExternalLink";
import { Panel } from "@/components/Panel";
import { REPO_URL } from "@/lib/site";

export function StatusPanel() {
  return (
    <Panel id="status-title" title="Status">
      <ul className="pills">
        <li className="pill pill-yellow">Pre-alpha 0.0.1</li>
        <li className="pill pill-acid">ESP32-C3 end to end</li>
      </ul>
      <p className="note">
        This is pre-alpha software. ESP32-C3 works end to end. It is early, and contributions
        and feedback are welcome on <ExternalLink href={REPO_URL}>GitHub</ExternalLink>.
      </p>
    </Panel>
  );
}
