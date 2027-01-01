import { DocPage } from "@/components/DocPage";
import { Panel } from "@/components/Panel";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Compare Slabvolt™ with other types of circuit simulators",
  description:
    "Slabvolt runs ESP32 firmware and an MNA analog solver locally in Rust, with part.toml BOM tracking. Compare it with browser-based MCU sandboxes, interactive browser circuit sketches, and standalone desktop SPICE tools.",
  path: "/compare",
});

const TOOLS = ["Slabvolt", "Browser-based MCU sandboxes", "Interactive browser circuit sketches", "Standalone desktop SPICE tools"] as const;

const ROWS = [
  ["Runs locally", "Desktop app and CLI after a source build", "Browser workflow", "Browser workflow", "Local SPICE engine"],
  ["ESP32 firmware", "Unmodified ESP32-C3 firmware; classic ESP32 through QEMU", "Firmware simulation for ESP32 and other boards", "Not an MCU firmware simulator", "Not an MCU firmware simulator"],
  ["Analog solve", "MNA DC, AC, and transient, within 1% of ngspice on the reference set", "Board and component simulation", "Interactive circuit simulation", "SPICE analog simulation"],
  ["BOM", "part.toml packs with MPN, supplier, and ZAR price; CSV, XLSX, and offline HTML export", "Varies by tool", "Varies by tool", "SPICE netlist"],
  ["Offline use", "Yes, after a source build", "Browser session", "Browser session", "Local install"],
] as const;

export default function ComparePage() {
  return (
    <DocPage
      variant="compare"
      title="Compare"
      lead="Slabvolt™ next to browser-based MCU sandboxes, interactive browser circuit sketches, and standalone desktop SPICE tools."
    >
      <Panel id="compare-table-title" title="Comparison">
        <table className="compare-table">
          <caption className="sr-only">
            Slabvolt compared with other types of circuit simulators
          </caption>
          <thead>
            <tr>
              <th scope="col">Topic</th>
              {TOOLS.map((tool) => (
                <th key={tool} scope="col">
                  {tool}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ROWS.map(([topic, ...values]) => (
              <tr key={topic}>
                <th scope="row">{topic}</th>
                {values.map((value, index) => (
                  <td key={TOOLS[index]} data-tool={TOOLS[index]}>
                    {value}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </Panel>
      <section className="compare-fit" aria-labelledby="compare-fit-title">
        <h2 id="compare-fit-title">Where each tool fits</h2>
        <dl className="fit-grid">
          <div>
            <dt>Slabvolt</dt>
            <dd>
              Use Slabvolt when you need unmodified ESP32-C3 firmware, a SPICE-grade analog
              solve, and a bill of materials from the same circuit, running locally in Rust.
              The desktop app has schematic and breadboard editors. Status is pre-alpha 0.0.1.
            </dd>
          </div>
          <div>
            <dt>Standalone desktop SPICE tools</dt>
            <dd>
              Standalone desktop SPICE tools run analog circuit simulations from a netlist.
              Slabvolt checks its DC, AC, and transient results against ngspice, within 1% on
              the reference set.
            </dd>
          </div>
          <div>
            <dt>Browser-based MCU sandboxes</dt>
            <dd>These tools run firmware for ESP32 and other microcontroller boards in a browser.</dd>
          </div>
          <div>
            <dt>Interactive browser circuit sketches</dt>
            <dd>
              These tools let you draw analog and digital circuits in a browser and watch them
              interactively.
            </dd>
          </div>
        </dl>
      </section>
    </DocPage>
  );
}
