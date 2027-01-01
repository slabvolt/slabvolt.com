import { ExternalLink } from "@/components/ExternalLink";
import { DocPage } from "@/components/DocPage";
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
      variant="about"
      title="About"
      lead="Slabvolt™ is an open-source ESP32 circuit simulator written in Rust. The project was formerly named Ohmforge."
    >
      <div className="about-split">
        <section className="about-block" aria-labelledby="about-why-title">
          <h2 id="about-why-title">Why Slabvolt exists</h2>
          <p className="doc-copy">
            Real firmware meets a real circuit. An esp-hal blinky can boot through
            Espressif&apos;s own boot ROM and the ESP-IDF second-stage bootloader, then drive a
            simulated LED through a simulated resistor. Pins read voltages from the analog
            circuit and drive currents into it, so pull-ups, thresholds, and loading behave as
            they do on a bench.
          </p>
          <p className="doc-copy">
            One clock keeps the work in step: the CPU, the peripherals, and the analog solver
            all advance under a single picosecond clock, so a run is deterministic. Analog DC,
            AC, and transient results are checked against ngspice. Parts stay orderable through
            <code> part.toml</code> data with a manufacturer part number, supplier links, and a
            ZAR price. Meters and scopes show what the solver computed.
          </p>
        </section>
        <section className="about-block" aria-labelledby="about-status-title">
          <h2 id="about-status-title">Status</h2>
          <p className="doc-copy">
            Slabvolt is pre-alpha, version 0.0.1. Build from source with Rust 1.95 or newer;
            there are no tagged releases yet. The workspace contains 30 crates.
          </p>
          <p className="doc-copy">
            The ESP32-C3 runs unmodified esp-hal, Arduino-ESP32 3.3.12, and ESP-IDF v5.3.2 MVP
            demos. Classic ESP32 board packs for the 30-pin DevKit V1 and 38-pin DevKitC V4 run
            firmware through an external QEMU process. A native Rust Xtensa LX6 CPU core MVP
            exists, but it is not connected to a system-on-chip yet. There is also a Z80
            breadboard computer example.
          </p>
          <p className="doc-copy">
            The desktop app includes schematic and breadboard editors, and the CLI exports KiCad
            schematics and netlists. Still planned: the WASM web app (currently a stub), Wi-Fi/BLE radio, MicroPython, ESP32-S3 and ESP32-C6, VS Code and Arduino IDE plugins, an MCP server, I2S, TWAI/CAN, and a WS2812 part pack. The full checklist is
            on the <ExternalLink href={ROADMAP_URL}>roadmap</ExternalLink>.
          </p>
        </section>
      </div>
      <section className="about-block" aria-labelledby="about-licence-title">
        <h2 id="about-licence-title">Licence</h2>
        <dl className="licence-list">
          <div>
            <dt>Application</dt>
            <dd>
              Analog solver, ESP32 emulation, instruments, and UI:{" "}
              <ExternalLink href={LICENSE_URL}>{LICENSE_NAME}</ExternalLink>. Distribution, a
              modified version, or network use requires sharing the full source under the same
              licence.
            </dd>
          </div>
          <div>
            <dt>Interop crates</dt>
            <dd>
              <ExternalLink href={INTEROP_LICENSE_URL}>{INTEROP_LICENSE_NAME}</ExternalLink>:
              <code> slabvolt-netlist</code>, <code>slabvolt-parts</code>,{" "}
              <code>slabvolt-bom</code>, <code>slabvolt-kicad</code>, and{" "}
              <code>slabvolt-circuit-format</code>.
            </dd>
          </div>
          <div>
            <dt>Commercial</dt>
            <dd>A commercial licence is available separately.</dd>
          </div>
          <div>
            <dt>Data and docs</dt>
            <dd>Parts data, circuit files, artwork, and docs are CC-BY-SA-4.0.</dd>
          </div>
          <div>
            <dt>Trademark</dt>
            <dd>
              Slabvolt™ and the Slabvolt logo are trademarks of Stefan Norval and Slabvolt
              contributors. They are not registered trademarks. The code licences do not grant
              trademark rights.
            </dd>
          </div>
        </dl>
      </section>
      <section className="about-author" aria-labelledby="about-author-title">
        <h2 id="about-author-title">Author</h2>
        <p className="doc-copy">
          {AUTHOR_NAME} created Slabvolt and maintains the project from South Africa.
        </p>
        <p className="note">
          <ExternalLink href={AUTHOR_GITHUB}>GitHub: sjnorval</ExternalLink>
          {" · "}
          <ExternalLink href={X_URL}>X: @j4mj4r</ExternalLink>
          {" · "}
          <ExternalLink href={REPO_URL}>slabvolt/slabvolt</ExternalLink>
        </p>
      </section>
    </DocPage>
  );
}
