import { DocPage } from "@/components/DocPage";
import { Panel } from "@/components/Panel";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Compare Slabvolt™ with Wokwi, Falstad, and ngspice",
  description:
    "Factual comparison of Slabvolt with Wokwi, Falstad Circuit Simulator, and ngspice: local Rust execution, unmodified ESP32 firmware, MNA analog solve, and part.toml BOM tracking.",
  path: "/compare",
});

const ROWS = [
  ["Runs locally", "Yes, desktop app and CLI after a source build", "Browser workflow", "Browser workflow", "Local SPICE engine"],
  ["ESP32 firmware", "Unmodified ESP32-C3 firmware", "Firmware simulation for ESP32 and other boards", "Not an MCU firmware simulator", "Not an MCU firmware simulator"],
  ["Analog solve", "MNA DC, AC, and transient, within 1% of ngspice", "Board and component simulation", "Interactive circuit simulation", "SPICE analog simulation"],
  ["BOM", "part.toml packs with MPN, supplier, and ZAR price", "See Wokwi documentation", "See Falstad documentation", "SPICE netlist"],
  ["Offline use", "Yes, after you build from source", "Browser session", "Browser session", "Local install"],
] as const;

export default function ComparePage() {
  return (
    <DocPage
      title="Compare"
      lead="Slabvolt™ next to Wokwi, Falstad, and ngspice. This page records what each tool is for. It does not rank them."
    >
      <Panel id="compare-table-title" title="At a glance">
        <div className="table-scroll">
          <table className="compare-table">
            <caption className="sr-only">
              Slabvolt compared with Wokwi, Falstad, and ngspice
            </caption>
            <thead>
              <tr>
                <th scope="col">Topic</th>
                <th scope="col">Slabvolt</th>
                <th scope="col">Wokwi</th>
                <th scope="col">Falstad</th>
                <th scope="col">ngspice</th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map(([topic, slabvolt, wokwi, falstad, ngspice]) => (
                <tr key={topic}>
                  <th scope="row">{topic}</th>
                  <td>{slabvolt}</td>
                  <td>{wokwi}</td>
                  <td>{falstad}</td>
                  <td>{ngspice}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
      <Panel id="compare-fit-title" title="Where Slabvolt fits">
        <p className="doc-copy">
          Use Slabvolt when you need unmodified ESP32-C3 firmware, a SPICE-grade analog solve,
          and a bill of materials from the same circuit, running locally in Rust. Current
          status is pre-alpha 0.0.1. ESP32-C3 works end to end. There is no schematic editor
          yet.
        </p>
        <p className="doc-copy">
          Use ngspice when you need a standalone analog SPICE solve. Slabvolt checks its own
          DC, AC, and transient results against ngspice. Use Wokwi when you want a browser
          firmware lab. Use Falstad Circuit Simulator when you want an interactive browser
          circuit sketch.
        </p>
      </Panel>
    </DocPage>
  );
}
