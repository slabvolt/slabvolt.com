import { ExternalLink } from "@/components/ExternalLink";
import { Panel } from "@/components/Panel";
import { PARTS_URL, REPO_URL, ROADMAP_URL } from "@/lib/site";

const WORKING = [
  "Analog solver: MNA DC, AC, and transient (R, C, L, sources, diodes/LEDs, BJT, MOSFET, switches), checked within 1% of ngspice.",
  "RISC-V core: RV32IMC + Zicsr + machine-mode traps (75 of 77 riscv-tests pass).",
  "ESP32-C3 SoC: GPIO/IO MUX, UART0, SYSTIMER, timer groups & watchdogs, interrupt matrix, SPI flash + cache MMU, SAR ADC, LEDC PWM, I2C0; boots from ELF, flash image, or real Espressif ROM.",
  "9 bundled demos: blink, polled & interrupt buttons, pot dimmer, LED fade, and NE555 circuits.",
  "Instruments: voltmeter, ammeter, scope, logic analyser with UART decode, UART console, bench supply face.",
  "Parts & BOM: self-contained part.toml packs with MPN, supplier links, and ZAR prices.",
] as const;

const ROADMAP = [
  "Schematic editor",
  "KiCad export & breadboard view",
  "GDB stub & virtual serial port",
  "Classic ESP32/S3 (Xtensa)",
  "WASM web app",
  "Wi-Fi radio & MicroPython",
] as const;

export function StatusPanel() {
  return (
    <Panel id="status-title" title="Status">
      <p className="status-release">
        Release: Pre-alpha 0.0.1 · ESP32-C3 end to end
      </p>
      <ul className="pills">
        <li className="pill pill-yellow">Pre-alpha 0.0.1</li>
        <li className="pill pill-acid">ESP32-C3 end to end</li>
      </ul>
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
