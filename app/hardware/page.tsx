import { ExternalLink } from "@/components/ExternalLink";
import { DocPage } from "@/components/DocPage";
import { Panel } from "@/components/Panel";
import { pageMetadata } from "@/lib/metadata";
import { PARTS_URL, REPO_URL, ROADMAP_URL } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Slabvolt™ hardware and engine reference",
  description:
    "Verified 0.0.1 pre-alpha reference for the Slabvolt engine: MNA analog solver, 1 ps clock, RV32IMC core, ESP32-C3 SoC, bundled demos, instruments, and part.toml BOM.",
  path: "/hardware",
});

const TELEMETRY = [
  ["Solver", "MNA, within 1% of ngspice"],
  ["Clock", "1 ps, deterministic"],
  ["Core", "RV32IMC, 75/77 riscv-tests"],
  ["SoC", "ESP32-C3, real ROM boot"],
] as const;

const ENGINE = [
  ["Analog", "DC, AC, and transient MNA with Newton-Raphson, sparse LU, and adaptive timestepping. Devices: R, C, L, sources, diodes and LEDs, BJT, MOSFET, switches."],
  ["Clock", "CPU, peripherals, and analog solver share one 1 picosecond clock. A PWM edge reaches the circuit at its exact time."],
  ["RISC-V", "slabvolt-cpu-riscv implements RV32IMC with Zicsr and machine-mode traps."],
  ["ESP32-C3", "GPIO/IO MUX, UART0, SYSTIMER, timer groups and watchdogs, interrupt matrix, SPI flash with cache MMU, SAR ADC, LEDC PWM, I2C0. Boots from ELF, flash image, or real Espressif ROM."],
] as const;

const DEMOS = [
  ["blink", "ESP32-C3 GPIO blink"],
  ["button", "Polled push button"],
  ["button-irq", "Interrupt push button"],
  ["dimmer", "Potentiometer LED dimmer"],
  ["fade", "LEDC PWM LED fade"],
  ["ne555-astable", "NE555 LED flasher"],
  ["ne555-monostable", "NE555 button one-shot"],
  ["ne555-pwm-dimmer", "NE555 PWM dimmer"],
  ["esp32c3-555-clock", "ESP32-C3 counts a 555 clock"],
] as const;

export default function HardwarePage() {
  return (
    <DocPage
      variant="hardware"
      title="Hardware"
      lead="Technical reference for the current Slabvolt™ 0.0.1 pre-alpha engine. ESP32-C3 works end to end. There are no released binaries yet; you build from source."
    >
      <dl className="telemetry-grid">
        {TELEMETRY.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>
              <data value={value}>{value}</data>
            </dd>
          </div>
        ))}
      </dl>
      <Panel id="hw-engine-title" title="Engine" led="signal">
        <table className="spec-table hardware-table">
          <caption className="sr-only">Slabvolt engine reference</caption>
          <thead>
            <tr>
              <th scope="col">Block</th>
              <th scope="col">What works in 0.0.1</th>
            </tr>
          </thead>
          <tbody>
            {ENGINE.map(([block, detail]) => (
              <tr key={block}>
                <th scope="row">{block}</th>
                <td>{detail}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Panel>
      <div className="hardware-split">
        <Panel id="hw-demos-title" title="Bundled demos">
          <table className="spec-table hardware-table">
            <caption className="sr-only">Nine bundled desktop demos</caption>
            <thead>
              <tr>
                <th scope="col">Demo</th>
                <th scope="col">Circuit</th>
              </tr>
            </thead>
            <tbody>
              {DEMOS.map(([name, detail]) => (
                <tr key={name}>
                  <th scope="row">
                    <samp>{name}</samp>
                  </th>
                  <td>{detail}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Panel>
        <div className="hardware-side">
          <Panel id="hw-inst-title" title="Instruments">
            <p className="doc-copy">
              Voltmeter, ammeter, scope, logic analyser with UART decode, UART console, and
              bench supply face. Meters and scopes show what the solver computed.
            </p>
          </Panel>
          <Panel id="hw-bom-title" title="Parts and BOM">
            <p className="doc-copy">
              Parts are data in self-contained <code>part.toml</code> packs. A pack can carry
              a manufacturer part number, supplier links, and a ZAR price.{" "}
              <kbd>slabvolt bom</kbd> writes a CSV and an optional build checklist.
            </p>
            <p className="note">
              <ExternalLink href={REPO_URL}>Repository</ExternalLink>
              {" · "}
              <ExternalLink href={ROADMAP_URL}>Roadmap</ExternalLink>
              {" · "}
              <ExternalLink href={PARTS_URL}>Parts</ExternalLink>
            </p>
          </Panel>
        </div>
      </div>
    </DocPage>
  );
}
