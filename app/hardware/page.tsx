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
  ["Analog", "DC, AC, and transient MNA with Newton-Raphson, sparse LU, and adaptive timestepping. Devices: R, C, L, sources, diodes and LEDs, BJT, MOSFET, switches. DC, AC, and transient results are within 1% of ngspice on the reference set."],
  ["Clock", "CPU, peripherals, and analog solver share one 1 picosecond clock. A PWM edge reaches the circuit at its exact time."],
  ["RISC-V", "slabvolt-cpu-riscv implements RV32IMC with Zicsr and machine-mode traps; 75 of 77 riscv-tests pass."],
  ["ESP32-C3", "GPIO/IO MUX, UART0 and UART1, SYSTIMER, timer groups and watchdogs, interrupt matrix, SPI flash and cache MMU, SAR ADC, LEDC PWM, I2C0 master and slave, GPSPI2 master and slave (SPI_CLOCK_REG timing), RMT, and minimal GDMA. Boots from ELF, flash image, or real Espressif ROM."],
  ["RMT and GDMA", "RMT has 2 transmit and 2 receive channels, with carrier modulation and a receive glitch filter; tests cover a 24-bit WS2812B waveform. The minimal 3-channel GDMA controller handles memory-to-memory scatter/gather transfers and GPSPI2 transfers."],
  ["Firmware", "Unmodified esp-hal, Arduino-ESP32 3.3.12, and ESP-IDF v5.3.2 MVP demos run on the ESP32-C3: blink, polled and interrupt buttons, potentiometer dimming, and LED fade."],
  ["Classic ESP32", "The 30-pin DOIT ESP32 DevKit V1 and 38-pin Espressif ESP32-DevKitC V4 board packs work in circuit files, the CLI, and the desktop app. Running their firmware requires an external qemu-system-xtensa process."],
  ["Native Xtensa", "The native Rust Xtensa LX6 CPU core MVP runs independently and has yet to be connected to a system-on-chip."],
  ["Z80", "The Z80 breadboard example is a Grant Searle compatible computer with ROM, 32 KB SRAM, an LED latch, and a serial UART."],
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
      lead="Technical reference for the current Slabvolt™ 0.0.1 pre-alpha engine. ESP32-C3 works end to end. Build from source with Rust 1.95 or newer; there are no tagged releases yet."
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
      <Panel id="hw-tools-title" title="Desktop app and tooling">
        <table className="spec-table hardware-table">
          <caption className="sr-only">Slabvolt desktop app, tooling, and plans</caption>
          <thead>
            <tr>
              <th scope="col">Area</th>
              <th scope="col">Details</th>
            </tr>
          </thead>
          <tbody>
            <tr><th scope="row">Desktop app</th><td>The desktop app has nine bundled demos, a schematic editor, a breadboard view and editor, and themes. It displays signal flow, memory contents, and operating envelopes, with an oscilloscope and logic analyser.</td></tr>
            <tr><th scope="row">CLI and exports</th><td>The CLI writes JSON and JUnit output, runs scenario sweeps, and exports waveforms as CSV, VCD, FST, or SPICE raw. It also exports KiCad schematics and netlists, packs and unpacks projects, and includes a part creator.</td></tr>
            <tr><th scope="row">Debugging and control</th><td>A GDB server, the local <code>slabvolt serve</code> control API, a virtual serial port, and firmware hot reload are available.</td></tr>
            <tr><th scope="row">Source build</th><td>The workspace contains 30 crates and builds with Rust 1.95 or newer.</td></tr>
            <tr><th scope="row">Planned</th><td>Still planned: the WASM web app (currently a stub), Wi-Fi/BLE radio, MicroPython, ESP32-S3 and ESP32-C6, VS Code and Arduino IDE plugins, an MCP server, I2S, TWAI/CAN, and a WS2812 part pack.</td></tr>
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
              The library has 66 official CC-BY-SA-4.0 part packs, each a self-contained{' '}
              <code>part.toml</code> file that can carry a manufacturer part number, supplier
              links, and a ZAR price. <kbd>slabvolt bom</kbd> writes CSV, XLSX, or self-contained
              offline HTML, plus an optional build checklist. <kbd>slabvolt fab</kbd> exports
              KiCad schematics and netlists.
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
