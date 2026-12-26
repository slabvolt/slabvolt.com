import { DocPage } from "@/components/DocPage";
import { Panel } from "@/components/Panel";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Compare Slabvolt™ with Wokwi, Falstad, and ngspice",
  description:
    "Factual comparison of Slabvolt with Wokwi, Falstad Circuit Simulator, and ngspice: local Rust execution, unmodified ESP32 firmware, MNA analog solve, and part.toml BOM tracking.",
  path: "/compare",
});

const TOOLS = ["Slabvolt", "Wokwi", "Falstad", "ngspice"] as const;

const ROWS = [
  ["Runs locally", "Desktop app and CLI after a source build", "Browser workflow", "Browser workflow", "Local SPICE engine"],
  ["ESP32 firmware", "Unmodified ESP32-C3 firmware", "Firmware simulation for ESP32 and other boards", "Not an MCU firmware simulator", "Not an MCU firmware simulator"],
  ["Analog solve", "MNA DC, AC, and transient, within 1% of ngspice", "Board and component simulation", "Interactive circuit simulation", "SPICE analog simulation"],
  ["BOM", "part.toml packs with MPN, supplier, and ZAR price", "See Wokwi documentation", "See Falstad documentation", "SPICE netlist"],
  ["Offline use", "Yes, after a source build", "Browser session", "Browser session", "Local install"],
] as const;

export default function ComparePage() {
  return (
    <DocPage
      variant="compare"
      title="Compare"
      lead="Slabvolt™ next to Wokwi, Falstad, and ngspice. This page records what each tool is for. It does not rank them."
    >
      <Panel id="compare-table-title" title="Comparison">
        <table className="compare-table">
          <caption className="sr-only">
            Slabvolt compared with Wokwi, Falstad, and ngspice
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
              Status is pre-alpha 0.0.1. There is no schematic editor yet.
            </dd>
          </div>
          <div>
            <dt>ngspice</dt>
            <dd>
              Use ngspice when you need a standalone analog SPICE solve. Slabvolt checks its
              DC, AC, and transient results against ngspice.
            </dd>
          </div>
          <div>
            <dt>Wokwi</dt>
            <dd>Use Wokwi when you want a browser firmware lab for ESP32 and other boards.</dd>
          </div>
          <div>
            <dt>Falstad</dt>
            <dd>
              Use Falstad Circuit Simulator when you want an interactive browser circuit
              sketch.
            </dd>
          </div>
        </dl>
      </section>
    </DocPage>
  );
}
