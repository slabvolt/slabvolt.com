import { Panel } from "@/components/Panel";

const SPECS = [
  ["Firmware", "real, unmodified"],
  ["Solver", "SPICE-grade, within 1% of ngspice"],
  ["Clock", "1 ps, deterministic runs"],
  ["BOM", "part numbers, supplier links, ZAR prices"],
] as const;

export function SpecPanel() {
  return (
    <Panel id="spec-title" title="Spec" led="signal">
      <table className="spec-table">
        <caption className="sr-only">Slabvolt specifications</caption>
        <thead className="sr-only">
          <tr>
            <th scope="col">Item</th>
            <th scope="col">Value</th>
          </tr>
        </thead>
        <tbody>
          {SPECS.map(([label, value]) => (
            <tr key={label}>
              <th scope="row">{label}</th>
              <td>
                <data value={value}>{value}</data>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Panel>
  );
}
