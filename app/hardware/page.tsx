import { ExternalLink } from "@/components/ExternalLink";
import { DocPage } from "@/components/DocPage";
import { Panel } from "@/components/Panel";
import { pageMetadata } from "@/lib/metadata";
import { PARTS_URL, REPO_URL, ROADMAP_URL, WIKI_URL } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Slabvolt™ hardware and engine reference",
  description:
    "Verified 0.0.1 pre-alpha reference for the Slabvolt engine: MNA analog solver, 1 ps clock, RV32IMC core, ESP32-C3 SoC, bundled demos, instruments, and part.toml BOM.",
  path: "/hardware",
});

export default function HardwarePage() {
  return (
    <DocPage
      title="Hardware"
      lead="Technical reference for the current Slabvolt™ 0.0.1 pre-alpha engine. ESP32-C3 works end to end. There are no released binaries yet; you build from source."
    >
      <Panel id="hw-analog-title" title="Analog solver" led="signal">
        <p className="doc-copy">
          <code>slabvolt-analog</code> is a modified-nodal-analysis solver with Newton-Raphson,
          sparse LU, and adaptive timestepping. It runs DC operating point and sweeps, AC, and
          transient analyses. Device coverage today is R, C, L, sources, diodes and LEDs, BJT,
          MOSFET, and switches. DC, AC, and transient results are checked against ngspice,
          within 1% on the reference set.
        </p>
      </Panel>
      <Panel id="hw-clock-title" title="Clock">
        <p className="doc-copy">
          The CPU, the peripherals, and the analog solver advance under a single deterministic
          1 picosecond clock. A PWM edge reaches the circuit at its exact time.
        </p>
      </Panel>
      <Panel id="hw-riscv-title" title="RISC-V core">
        <p className="doc-copy">
          <code>slabvolt-cpu-riscv</code> implements RV32IMC with Zicsr and machine-mode traps.
          75 of 77 riscv-tests pass.
        </p>
      </Panel>
      <Panel id="hw-c3-title" title="ESP32-C3 SoC">
        <p className="doc-copy">
          <code>slabvolt-soc-esp32c3</code> covers GPIO and IO MUX, UART0, SYSTIMER, timer
          groups and watchdogs, interrupt matrix, SPI flash with cache MMU, SAR ADC, LEDC PWM,
          and the I2C0 controller. Firmware boots from an ELF, a flash image, or the real
          Espressif ROM.
        </p>
      </Panel>
      <Panel id="hw-demos-title" title="Bundled demos">
        <p className="doc-copy">Nine desktop demos ship with the app:</p>
        <ul className="status-list">
          <li>blink</li>
          <li>button, polled</li>
          <li>button-irq, interrupt</li>
          <li>pot dimmer</li>
          <li>LED fade</li>
          <li>NE555 astable</li>
          <li>NE555 monostable</li>
          <li>NE555 PWM dimmer</li>
          <li>ESP32-C3 555 clock</li>
        </ul>
      </Panel>
      <Panel id="hw-inst-title" title="Instruments">
        <p className="doc-copy">
          Voltmeter, ammeter, scope, logic analyser with UART decode, UART console, and bench
          supply face. Meters and scopes show what the solver computed.
        </p>
      </Panel>
      <Panel id="hw-bom-title" title="Parts and BOM">
        <p className="doc-copy">
          Parts are data in self-contained <code>part.toml</code> packs. A pack can carry a
          manufacturer part number, supplier links, and a ZAR price. The <code>slabvolt bom</code>{" "}
          command writes a CSV and an optional build checklist.
        </p>
        <p className="note">
          Source: <ExternalLink href={REPO_URL}>repository</ExternalLink>
          {" · "}
          <ExternalLink href={ROADMAP_URL}>roadmap</ExternalLink>
          {" · "}
          <ExternalLink href={PARTS_URL}>parts</ExternalLink>
          {" · "}
          <ExternalLink href={WIKI_URL}>wiki</ExternalLink>
        </p>
      </Panel>
    </DocPage>
  );
}
