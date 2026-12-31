"use client";

import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { Panel } from "@/components/Panel";
import {
  SCOPE_H_DIVS,
  SCOPE_PRESETS,
  SCOPE_V_DIVS,
  channelHex,
  type ScopeChannel,
  type ScopePreset,
} from "@/components/scope-presets";

const SWEEP_SECONDS = 4.8;
const PLOT_PAD = 10;

function channelKey(presetId: string, channelId: string) {
  return `${presetId}:${channelId}`;
}

function drawScope(
  canvas: HTMLCanvasElement,
  preset: ScopePreset,
  channels: ScopeChannel[],
  timeOffset: number,
  sweepX: number | null,
) {
  const cssWidth = canvas.clientWidth;
  const cssHeight = canvas.clientHeight;
  if (cssWidth < 2 || cssHeight < 2) {
    return;
  }

  const dpr = Math.min(window.devicePixelRatio || 1, 3);
  const pixelWidth = Math.round(cssWidth * dpr);
  const pixelHeight = Math.round(cssHeight * dpr);
  if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
    canvas.width = pixelWidth;
    canvas.height = pixelHeight;
  }

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    return;
  }

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, cssWidth, cssHeight);
  ctx.fillStyle = "#060608";
  ctx.fillRect(0, 0, cssWidth, cssHeight);

  const left = PLOT_PAD;
  const top = PLOT_PAD;
  const width = cssWidth - PLOT_PAD * 2;
  const height = cssHeight - PLOT_PAD * 2;
  const right = left + width;
  const bottom = top + height;

  ctx.lineWidth = 1;
  ctx.strokeStyle = "#4e4e54";
  ctx.strokeRect(left + 0.5, top + 0.5, width - 1, height - 1);

  ctx.beginPath();
  ctx.strokeStyle = "#26262a";
  for (let i = 1; i < SCOPE_H_DIVS; i += 1) {
    const x = Math.round(left + (i / SCOPE_H_DIVS) * width) + 0.5;
    ctx.moveTo(x, top);
    ctx.lineTo(x, bottom);
  }
  for (let i = 1; i < SCOPE_V_DIVS; i += 1) {
    const y = Math.round(top + (i / SCOPE_V_DIVS) * height) + 0.5;
    ctx.moveTo(left, y);
    ctx.lineTo(right, y);
  }
  ctx.stroke();

  ctx.beginPath();
  ctx.strokeStyle = "#4e4e54";
  const midX = Math.round(left + width / 2) + 0.5;
  const midY = Math.round(top + height / 2) + 0.5;
  ctx.moveTo(midX, top);
  ctx.lineTo(midX, bottom);
  ctx.moveTo(left, midY);
  ctx.lineTo(right, midY);
  ctx.stroke();

  const span = preset.vMax - preset.vMin;
  const steps = Math.max(Math.round(width), 240);

  for (const channel of channels) {
    ctx.beginPath();
    ctx.strokeStyle = channelHex(channel.colour);
    ctx.lineWidth = 2;
    ctx.lineJoin = "miter";
    ctx.lineCap = "butt";
    for (let i = 0; i <= steps; i += 1) {
      const t = timeOffset + (i / steps) * preset.duration;
      const volts = Math.min(preset.vMax, Math.max(preset.vMin, channel.voltsAt(t)));
      const x = left + (i / steps) * width;
      const y = bottom - ((volts - preset.vMin) / span) * height;
      if (i === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    }
    ctx.stroke();
  }

  if (sweepX !== null) {
    const x = left + sweepX * width;
    ctx.fillStyle = "rgba(244, 244, 246, 0.72)";
    ctx.fillRect(x, top, 1, height);
  }
}

export function ScopePanel() {
  const presetGroupId = useId();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const plotRef = useRef<HTMLDivElement | null>(null);
  const presetButtons = useRef<Record<string, HTMLButtonElement | null>>({});
  const pendingFocus = useRef<string | null>(null);
  const timeOffset = useRef(0);
  const lastFrame = useRef<number | null>(null);
  const frameId = useRef<number | null>(null);
  const runningRef = useRef(true);
  const visibleRef = useRef(true);
  const reduceMotionRef = useRef(false);
  const presetRef = useRef(SCOPE_PRESETS[0]);
  const channelsRef = useRef<ScopeChannel[]>(SCOPE_PRESETS[0].channels);

  const [presetId, setPresetId] = useState(SCOPE_PRESETS[0].id);
  const preset = SCOPE_PRESETS.find((item) => item.id === presetId) ?? SCOPE_PRESETS[0];
  const [enabled, setEnabled] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(
      SCOPE_PRESETS.flatMap((item) =>
        item.channels.map((channel) => [channelKey(item.id, channel.id), true]),
      ),
    ),
  );
  const [running, setRunning] = useState(true);
  const [reduceMotion, setReduceMotion] = useState(false);

  const visibleChannels = useMemo(
    () => preset.channels.filter((channel) => enabled[channelKey(preset.id, channel.id)] !== false),
    [enabled, preset],
  );

  function paint(now: number | null) {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }
    const live = runningRef.current && visibleRef.current && !reduceMotionRef.current;
    if (live && now !== null) {
      if (lastFrame.current !== null) {
        const delta = Math.min((now - lastFrame.current) / 1000, 0.05);
        timeOffset.current += (presetRef.current.duration / SWEEP_SECONDS) * delta;
      }
      lastFrame.current = now;
    } else {
      lastFrame.current = null;
    }
    const sweep =
      live && now !== null ? ((now / 1000) % SWEEP_SECONDS) / SWEEP_SECONDS : null;
    drawScope(canvas, presetRef.current, channelsRef.current, timeOffset.current, sweep);
  }

  function stopLoop() {
    if (frameId.current !== null) {
      cancelAnimationFrame(frameId.current);
      frameId.current = null;
    }
    lastFrame.current = null;
  }

  function startLoop() {
    if (frameId.current !== null) {
      return;
    }
    const tick = (now: number) => {
      frameId.current = null;
      paint(now);
      if (runningRef.current && visibleRef.current && !reduceMotionRef.current) {
        frameId.current = requestAnimationFrame(tick);
      }
    };
    frameId.current = requestAnimationFrame(tick);
  }

  function syncLoop() {
    if (runningRef.current && visibleRef.current && !reduceMotionRef.current) {
      startLoop();
    } else {
      stopLoop();
      paint(null);
    }
  }

  function toggleChannel(channelId: string) {
    const key = channelKey(preset.id, channelId);
    setEnabled((current) => ({ ...current, [key]: current[key] === false }));
  }

  function selectPreset(id: string, moveFocus: boolean) {
    if (moveFocus) {
      pendingFocus.current = id;
    }
    timeOffset.current = 0;
    setPresetId(id);
  }

  useEffect(() => {
    if (!pendingFocus.current) {
      return;
    }
    presetButtons.current[pendingFocus.current]?.focus();
    pendingFocus.current = null;
  }, [presetId]);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      reduceMotionRef.current = media.matches;
      setReduceMotion(media.matches);
      if (media.matches) {
        setRunning(false);
      }
    };
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    const plot = plotRef.current;
    if (!plot) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        visibleRef.current = Boolean(entry?.isIntersecting) && document.visibilityState === "visible";
        syncLoop();
      },
      { threshold: 0.05 },
    );
    observer.observe(plot);

    const onVisibility = () => {
      visibleRef.current =
        document.visibilityState === "visible" &&
        Boolean(plot.getBoundingClientRect().height) &&
        plot.getBoundingClientRect().bottom > 0 &&
        plot.getBoundingClientRect().top < window.innerHeight;
      syncLoop();
    };
    document.addEventListener("visibilitychange", onVisibility);

    const resize = new ResizeObserver(() => paint(null));
    resize.observe(plot);

    syncLoop();

    return () => {
      observer.disconnect();
      resize.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      stopLoop();
    };
    // Loop helpers close over refs; mount/unmount is the intended lifetime.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    presetRef.current = preset;
    channelsRef.current = visibleChannels;
    runningRef.current = running && !reduceMotion;
    syncLoop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [preset, visibleChannels, running, reduceMotion]);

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

  const runLabel = reduceMotion ? "Static" : running ? "Pause" : "Run";
  const ariaLabel = [
    `Oscilloscope. ${preset.label}.`,
    ...visibleChannels.map(
      (channel) =>
        `${channel.tag} ${channel.voltage}, ${channel.frequency}, duty ${channel.duty}, ${channel.vpp} peak to peak.`,
    ),
    visibleChannels.length === 0 ? "All channels are off." : "",
    reduceMotion ? "Motion is reduced; the trace is a static frame." : running ? "Sweep running." : "Sweep paused.",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <Panel
      id="scope-title"
      title="Scope"
      led="signal"
      bodyClassName="plot-body"
      extra={
        <p className="scope-preset-name">
          {preset.label}
          <span className="scope-run-state">{reduceMotion ? "HOLD" : running ? "RUN" : "STOP"}</span>
        </p>
      }
    >
      <div className="scope-toolbar">
        <div className="scope-transport">
          <button
            type="button"
            className={running && !reduceMotion ? "scope-btn is-on" : "scope-btn"}
            aria-pressed={running && !reduceMotion}
            disabled={reduceMotion}
            onClick={() => setRunning((value) => !value)}
          >
            {runLabel}
          </button>
          <dl className="scope-meta">
            <div>
              <dt>Timebase</dt>
              <dd>{preset.timebase}</dd>
            </div>
            <div>
              <dt>Scale</dt>
              <dd>{preset.scale}</dd>
            </div>
            <div>
              <dt>Trigger</dt>
              <dd>{preset.trigger}</dd>
            </div>
          </dl>
        </div>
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
            const on = enabled[channelKey(preset.id, channel.id)] !== false;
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
      <div className="plot" ref={plotRef}>
        <canvas ref={canvasRef} role="img" aria-label={ariaLabel} />
        <div className="scanlines" aria-hidden="true" />
      </div>
      <p className="scope-summary">{preset.summary}</p>
      <dl className="scope-readout">
        {preset.channels.map((channel) => {
          const on = enabled[channelKey(preset.id, channel.id)] !== false;
          return (
            <div key={channel.id} className={on ? undefined : "is-off"}>
              <dt className={`ch-${channel.colour}`}>{channel.tag}</dt>
              <dd>
                {on
                  ? `${channel.vpp} Vpp · ${channel.frequency} · duty ${channel.duty}`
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
