const SPECS = [
  ["Firmware", "real, unmodified"],
  ["Solver", "SPICE-grade, within 1% of ngspice"],
  ["Clock", "1 ps, deterministic runs"],
  ["BOM", "part numbers, supplier links, ZAR prices"],
] as const;

export function SpecPanel() {
  return (
    <section aria-labelledby="spec-title">
      <h2 id="spec-title" className="sr-only">
        Spec
      </h2>
      <dl className="spec-strip">
        {SPECS.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>
              <data value={value}>{value}</data>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
