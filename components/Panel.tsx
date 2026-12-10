import type { ReactNode } from "react";

const CORNERS = ["tl", "tr", "bl", "br"] as const;

type PanelProps = {
  id: string;
  title: string;
  led?: "cyan" | "signal";
  extra?: ReactNode;
  bodyClassName?: string;
  children: ReactNode;
};

export function Panel({ id, title, led, extra, bodyClassName, children }: PanelProps) {
  return (
    <section className="panel" aria-labelledby={id}>
      {CORNERS.map((corner) => (
        <span key={corner} className={`bracket bracket-${corner}`} aria-hidden="true" />
      ))}
      <div className="panel-head">
        <h2 id={id}>
          {led ? <span className={`led led-${led}`} aria-hidden="true" /> : null}
          {title}
        </h2>
        {extra}
      </div>
      <div className={bodyClassName ? `panel-body ${bodyClassName}` : "panel-body"}>{children}</div>
    </section>
  );
}
