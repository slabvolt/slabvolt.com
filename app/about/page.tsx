import { ExternalLink } from "@/components/ExternalLink";
import { DocPage } from "@/components/DocPage";
import { Panel } from "@/components/Panel";
import { pageMetadata } from "@/lib/metadata";
import {
  AUTHOR_GITHUB,
  AUTHOR_NAME,
  INTEROP_LICENSE_NAME,
  INTEROP_LICENSE_URL,
  LICENSE_NAME,
  LICENSE_URL,
  REPO_URL,
  ROADMAP_URL,
  WIKI_URL,
  X_URL,
} from "@/lib/site";

export const metadata = pageMetadata({
  title: "About Slabvolt™",
  description:
    "Slabvolt, formerly Ohmforge, is an open-source ESP32 circuit simulator by Stefan Norval. Licence: AGPL-3.0-or-later, with MIT OR Apache-2.0 interop crates.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <DocPage
      title="About"
      lead="Slabvolt™ is an open-source ESP32 circuit simulator written in Rust. The project was formerly named Ohmforge."
    >
      <Panel id="about-why-title" title="Why Slabvolt exists" led="signal">
        <p className="doc-copy">
          Real firmware meets a real circuit. An esp-hal blinky can boot through Espressif&apos;s
          own boot ROM and the ESP-IDF second-stage bootloader, then drive a simulated LED
          through a simulated resistor. Pins read voltages from the analog circuit and drive
          currents into it, so pull-ups, thresholds, and loading behave as they do on a bench.
        </p>
        <p className="doc-copy">
          One clock keeps the work in step: the CPU, the peripherals, and the analog solver
          all advance under a single picosecond clock, so a run is deterministic. Analog DC,
          AC, and transient results are checked against ngspice. Parts stay orderable through
          <code> part.toml</code> data with a manufacturer part number, supplier links, and a
          ZAR price. Meters and scopes show what the solver computed.
        </p>
      </Panel>
      <Panel id="about-status-title" title="Status">
        <p className="doc-copy">
          Slabvolt is pre-alpha, version 0.0.1. The ESP32-C3 path works end to end today. The
          rest of the ESP32 family, the web app, and most of the editing tools are still
          ahead. The full checklist is on the{" "}
          <ExternalLink href={ROADMAP_URL}>roadmap</ExternalLink>.
        </p>
      </Panel>
      <Panel id="about-licence-title" title="Licence">
        <p className="doc-copy">
          The application, analog solver, ESP32 emulation, instruments, and UI are{" "}
          <ExternalLink href={LICENSE_URL}>{LICENSE_NAME}</ExternalLink>. If you distribute
          Slabvolt or a modified version, or offer it to users over a network, you must share
          the full source under the same licence.
        </p>
        <p className="doc-copy">
          Five interop and file-format crates are{" "}
          <ExternalLink href={INTEROP_LICENSE_URL}>{INTEROP_LICENSE_NAME}</ExternalLink>:
          <code> slabvolt-netlist</code>, <code>slabvolt-parts</code>, <code>slabvolt-bom</code>,
          <code> slabvolt-kicad</code>, and <code>slabvolt-circuit-format</code>. A commercial
          licence is available separately. Parts data, circuit files, artwork, and docs are
          CC-BY-SA-4.0.
        </p>
        <p className="doc-copy">
          Slabvolt™ and the Slabvolt logo are trademarks of Stefan Norval and Slabvolt
          contributors. They are not registered trademarks. The code licences do not grant
          trademark rights.
        </p>
      </Panel>
      <Panel id="about-author-title" title="Author">
        <p className="doc-copy">
          {AUTHOR_NAME} created Slabvolt and maintains the project from South Africa.
        </p>
        <p className="note">
          <ExternalLink href={AUTHOR_GITHUB}>GitHub: sjnorval</ExternalLink>
          {" · "}
          <ExternalLink href={X_URL}>X: @j4mj4r</ExternalLink>
          {" · "}
          <ExternalLink href={REPO_URL}>slabvolt/slabvolt</ExternalLink>
          {" · "}
          <ExternalLink href={WIKI_URL}>wiki</ExternalLink>
        </p>
      </Panel>
    </DocPage>
  );
}
