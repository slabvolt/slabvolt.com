import { Panel } from "@/components/Panel";
import { SCOPE_CURVE, SCOPE_GRID, SCOPE_SQUARE, SCOPE_VIEW_BOX } from "@/components/scope-trace";

export function ScopePanel() {
  return (
    <Panel
      id="scope-title"
      title="Scope"
      led="cyan"
      bodyClassName="plot-body"
      extra={
        <div className="channels">
          <span className="ch-cyan">CH1 GPIO4</span>
          <span className="ch-magenta">CH2 V(C1)</span>
        </div>
      }
    >
      <div className="plot">
        <svg viewBox={SCOPE_VIEW_BOX} role="img" aria-label="Oscilloscope. Channel 1 GPIO4 is a cyan square wave. Channel 2 V(C1) is a magenta curve that charges and discharges with that wave." focusable="false">
          <path
            d={SCOPE_GRID}
            fill="none"
            stroke="#26262a"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
            shapeRendering="crispEdges"
          />
          <path
            d={SCOPE_SQUARE}
            fill="none"
            stroke="#19f0ff"
            strokeWidth="2"
            strokeLinejoin="miter"
            strokeLinecap="square"
            vectorEffect="non-scaling-stroke"
            shapeRendering="crispEdges"
          />
          <path
            d={SCOPE_CURVE}
            fill="none"
            stroke="#ff2bd6"
            strokeWidth="2"
            strokeLinejoin="round"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            shapeRendering="geometricPrecision"
          />
        </svg>
        <div className="scanlines" aria-hidden="true" />
        <div className="sweep" aria-hidden="true" />
      </div>
    </Panel>
  );
}
