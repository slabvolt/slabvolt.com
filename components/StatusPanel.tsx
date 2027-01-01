import { ExternalLink } from "@/components/ExternalLink";
import { Panel } from "@/components/Panel";
import { PARTS_URL, REPO_URL, ROADMAP_URL } from "@/lib/site";

const WORKING = [
  "Analog solver: MNA DC, AC, and transient (R, C, L, sources, diodes/LEDs, BJT, MOSFET, switches). Results are within 1% of ngspice on the reference set.",
  "RISC-V core: RV32IMC + Zicsr + machine-mode traps (75 of 77 riscv-tests pass).",
  "ESP32-C3 SoC: GPIO/IO MUX, UART0 and UART1, SYSTIMER, timer groups and watchdogs, interrupt matrix, SPI flash and cache MMU, SAR ADC, LEDC PWM, I2C0 master and slave, GPSPI2 master and slave (SPI_CLOCK_REG timing), RMT, and minimal GDMA. Boots from ELF, flash image, or real Espressif ROM.",
  "Firmware: unmodified esp-hal, Arduino-ESP32 3.3.12, and ESP-IDF v5.3.2 MVP demos for the ESP32-C3, covering blink, polled and interrupt buttons, potentiometer dimming, and LED fade.",
  "Classic ESP32: the 30-pin DOIT ESP32 DevKit V1 and 38-pin Espressif ESP32-DevKitC V4 board packs work in circuit files, the CLI, and the desktop app. Running their firmware requires an external qemu-system-xtensa process. The native Rust Xtensa LX6 CPU core MVP runs independently and has yet to be connected to a system-on-chip.",
  "Desktop app: nine bundled demos, schematic editor, breadboard view and editor, themes, signal-flow and memory views, operating-envelope view, scope, and logic analyser.",
  "Examples: a Grant Searle compatible computer with ROM, 32 KB SRAM, an LED latch, and a serial UART.",
  "Instruments: voltmeter, ammeter, scope, logic analyser with UART decode, UART console, bench supply face.",
  "Parts and BOM: the library has 64 official CC-BY-SA-4.0 part packs, each a self-contained part.toml file that can carry a manufacturer part number, supplier links, and a ZAR price. slabvolt bom writes CSV, XLSX, or self-contained offline HTML, plus an optional build checklist. slabvolt fab exports KiCad schematics and netlists.",
  "Tooling: the CLI writes JSON and JUnit output, runs scenario sweeps, and exports waveforms as CSV, VCD, FST, or SPICE raw. It also exports KiCad schematics and netlists, packs and unpacks projects, and includes a part creator. A GDB server, the local slabvolt serve control API, a virtual serial port, and firmware hot reload are available.",
] as const;

const ROADMAP = [
  "WASM web app (currently a stub)",
  "Wi-Fi/BLE radio",
  "MicroPython",
  "ESP32-S3 and ESP32-C6",
  "VS Code and Arduino IDE plugins",
  "MCP server",
  "I2S and TWAI/CAN",
  "WS2812 part pack",
] as const;

export function StatusPanel() {
  return (
    <Panel id="status-title" title="Status">
      <p className="status-release">
        Release: Pre-alpha 0.0.1 · ESP32-C3 end to end · Build from source with Rust 1.95 or newer
      </p>
      <div className="status-grid">
        <section aria-labelledby="working-title">
          <h3 id="working-title">Working today</h3>
          <ul className="status-list">
            {WORKING.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="roadmap-title">
          <h3 id="roadmap-title">On the roadmap</h3>
          <ul className="status-list">
            {ROADMAP.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="note">
            Full checklist: <ExternalLink href={ROADMAP_URL}>roadmap</ExternalLink>. Parts
            library: <ExternalLink href={PARTS_URL}>parts</ExternalLink>.
          </p>
        </section>
      </div>
      <p className="note">
        This is pre-alpha software. ESP32-C3 works end to end. Contributions and feedback are
        welcome on <ExternalLink href={REPO_URL}>GitHub</ExternalLink>.
      </p>
    </Panel>
  );
}
