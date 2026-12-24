"use client";

import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { Panel } from "@/components/Panel";
import {
  SCOPE_GRID,
  SCOPE_PRESETS,
  SCOPE_VIEW_BOX,
  channelHex,
} from "@/components/scope-presets";

export function ScopePanel() {
  const presetGroupId = useId();
  const presetButtons = useRef<Record<string, HTMLButtonElement | null>>({});
  const pendingFocus = useRef<string | null>(null);
  const [presetId, setPresetId] = useState(SCOPE_PRESETS[0].id);
  const preset = SCOPE_PRESETS.find((item) => item.id === presetId) ?? SCOPE_PRESETS[0];
  const [enabled, setEnabled] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(SCOPE_PRESETS.flatMap((item) => item.channels.map((channel) => [channel.id + item.id, true]))),
  );

  const visibleChannels = useMemo(
    () => preset.channels.filter((channel) => enabled[preset.id + channel.id] !== false),
    [enabled, preset],
  );

  function toggleChannel(channelId: string) {
    const key = preset.id + channelId;
    setEnabled((current) => ({ ...current, [key]: current[key] === false }));
  }

  function selectPreset(id: string, moveFocus: boolean) {
    if (moveFocus) {
      pendingFocus.current = id;
    }
    setPresetId(id);
  }

  useEffect(() => {
    if (!pendingFocus.current) {
      return;
    }
    presetButtons.current[pendingFocus.current]?.focus();
    pendingFocus.current = null;
  }, [presetId]);

  function onPresetKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const index = SCOPE_PRESETS.findIndex((item) => item.id === preset.id);
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      selectPreset(SCOPE_PRESETS[(index + 1) % SCOPE_PRESETS.length].id, true);
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      selectPreset(SCOPE_PRESETS[(index - 1 + SCOPE_PRESETS.length) % SCOPE_PRESETS.length].id, true);
    } else if (event.key === "Home") {
      event.preventDefault();
      selectPreset(SCOPE_PRESETS[0].id, true);
    } else if (event.key === "End") {
      event.preventDefault();
      selectPreset(SCOPE_PRESETS[SCOPE_PRESETS.length - 1].id, true);
    }
  }

  const ariaLabel = [
    `Oscilloscope. ${preset.label}.`,
    ...visibleChannels.map((channel) => `${channel.tag} ${channel.voltage}, ${channel.frequency}, duty ${channel.duty}.`),
    visibleChannels.length === 0 ? "All channels are off." : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <Panel
      id="scope-title"
      title="Scope"
      led="signal"
      bodyClassName="plot-body"
      extra={<p className="scope-preset-name">{preset.label}</p>}
    >
      <div className="scope-toolbar">
        <div
          className="preset-row"
          role="radiogroup"
          aria-labelledby={presetGroupId}
          onKeyDown={onPresetKeyDown}
        >
          <p className="sr-only" id={presetGroupId}>
            Demo preset
          </p>
          {SCOPE_PRESETS.map((item) => {
            const selected = item.id === preset.id;
            return (
              <button
                key={item.id}
                ref={(node) => {
                  presetButtons.current[item.id] = node;
                }}
                type="button"
                role="radio"
                aria-checked={selected}
                tabIndex={selected ? 0 : -1}
                className={selected ? "scope-btn is-on" : "scope-btn"}
                onClick={() => selectPreset(item.id, false)}
              >
                {item.label}
              </button>
            );
          })}
        </div>
        <div className="channel-row" role="group" aria-label="Channels">
          {preset.channels.map((channel) => {
            const on = enabled[preset.id + channel.id] !== false;
            return (
              <button
                key={channel.id}
                type="button"
                className={`scope-btn ch-toggle ch-${channel.colour}${on ? " is-on" : ""}`}
                aria-pressed={on}
                onClick={() => toggleChannel(channel.id)}
              >
                {channel.tag}
              </button>
            );
          })}
        </div>
      </div>
      <div className="plot">
        <svg viewBox={SCOPE_VIEW_BOX} role="img" aria-label={ariaLabel} focusable="false">
          <path
            d={SCOPE_GRID}
            fill="none"
            stroke="#26262a"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
            shapeRendering="crispEdges"
          />
          {visibleChannels.map((channel) => (
            <path
              key={channel.id}
              d={preset.traces[channel.id]}
              fill="none"
              stroke={channelHex(channel.colour)}
              strokeWidth="2"
              strokeLinejoin="miter"
              strokeLinecap="square"
              vectorEffect="non-scaling-stroke"
              shapeRendering="geometricPrecision"
            />
          ))}
        </svg>
        <div className="scanlines" aria-hidden="true" />
        <div className="sweep" aria-hidden="true" />
      </div>
      <p className="scope-summary">{preset.summary}</p>
      <dl className="scope-readout">
        <div>
          <dt>Timebase</dt>
          <dd>{preset.timebase}</dd>
        </div>
        <div>
          <dt>Scale</dt>
          <dd>{preset.scale}</dd>
        </div>
        {preset.channels.map((channel) => {
          const on = enabled[preset.id + channel.id] !== false;
          return (
            <div key={channel.id} className={on ? undefined : "is-off"}>
              <dt className={`ch-${channel.colour}`}>{channel.tag}</dt>
              <dd>
                {on
                  ? `${channel.voltage} · ${channel.frequency} · duty ${channel.duty}`
                  : "Channel off"}
              </dd>
            </div>
          );
        })}
      </dl>
      <p className="scope-note">Demo traces drawn from the bundled circuit values. Not a live solver run.</p>
    </Panel>
  );
}
