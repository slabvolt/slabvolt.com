"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { Panel } from "@/components/Panel";
import { FEATURE_CLIPS } from "@/components/feature-clips";

function formatTime(seconds: number) {
  const safe = Number.isFinite(seconds) && seconds > 0 ? seconds : 0;
  const whole = Math.floor(safe);
  const m = Math.floor(whole / 60);
  const s = whole % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function FeatureWalkthrough() {
  const groupId = useId();
  const videoRef = useRef<HTMLVideoElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const buttons = useRef<Record<string, HTMLButtonElement | null>>({});
  const pendingFocus = useRef<string | null>(null);

  const [clipId, setClipId] = useState(FEATURE_CLIPS[0].id);
  const [reduceMotion, setReduceMotion] = useState(false);
  // null = follow the default (autoplay unless reduced motion); otherwise the user's choice.
  const [userWantsPlay, setUserWantsPlay] = useState<boolean | null>(null);
  const [playing, setPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [failed, setFailed] = useState(false);

  const clip = FEATURE_CLIPS.find((item) => item.id === clipId) ?? FEATURE_CLIPS[0];
  const wantsPlay = userWantsPlay ?? !reduceMotion;

  const wantsPlayRef = useRef(wantsPlay);
  const inViewRef = useRef(false);
  const reduceRef = useRef(false);

  function sync() {
    const video = videoRef.current;
    if (!video) {
      return;
    }
    const shouldPlay =
      wantsPlayRef.current && inViewRef.current && document.visibilityState === "visible";
    if (shouldPlay) {
      if (video.paused) {
        video.play().catch(() => {
          // Autoplay can be refused by the browser; the Play control stays available.
        });
      }
    } else if (!video.paused) {
      video.pause();
    }
  }

  useEffect(() => {
    wantsPlayRef.current = wantsPlay;
    sync();
  }, [wantsPlay, clipId]);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      reduceRef.current = media.matches;
      setReduceMotion(media.matches);
    };
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) {
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        inViewRef.current = Boolean(entry?.isIntersecting);
        sync();
      },
      { threshold: 0.2 },
    );
    observer.observe(frame);
    const onVisibility = () => sync();
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  useEffect(() => {
    if (!pendingFocus.current) {
      return;
    }
    buttons.current[pendingFocus.current]?.focus();
    pendingFocus.current = null;
  }, [clipId]);

  function selectClip(id: string, moveFocus: boolean) {
    if (id === clipId) {
      return;
    }
    if (moveFocus) {
      pendingFocus.current = id;
    }
    setElapsed(0);
    setFailed(false);
    setClipId(id);
  }

  function onGroupKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const index = FEATURE_CLIPS.findIndex((item) => item.id === clip.id);
    const count = FEATURE_CLIPS.length;
    let next: number | null = null;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      next = (index + 1) % count;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      next = (index - 1 + count) % count;
    } else if (event.key === "Home") {
      next = 0;
    } else if (event.key === "End") {
      next = count - 1;
    }
    if (next !== null) {
      event.preventDefault();
      selectClip(FEATURE_CLIPS[next].id, true);
    }
  }

  const playLabel = playing ? "Pause" : "Play";

  return (
    <Panel
      id="walkthrough-title"
      title="App walkthrough"
      led="signal"
      bodyClassName="walk-body"
      extra={
        <p className="scope-preset-name">
          Real app capture
          <span className="scope-run-state">{failed ? "ERROR" : playing ? "PLAY" : "HOLD"}</span>
        </p>
      }
    >
      <div className="walk-grid">
        <div className="walk-stage">
          <div className="walk-frame" ref={frameRef}>
            <video
              key={clip.id}
              ref={videoRef}
              className="walk-video"
              src={clip.src}
              poster={clip.poster}
              width={1280}
              height={720}
              muted
              loop
              playsInline
              preload="metadata"
              aria-label={`${clip.label}. ${clip.summary}`}
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              onTimeUpdate={(event) => setElapsed(event.currentTarget.currentTime)}
              onError={() => setFailed(true)}
              onLoadedMetadata={() => sync()}
            />
          </div>
          <div className="walk-controls">
            <button
              type="button"
              className={playing ? "scope-btn is-on" : "scope-btn"}
              aria-pressed={playing}
              onClick={() => setUserWantsPlay(!playing)}
            >
              {playLabel}
            </button>
            <dl className="scope-meta walk-meta">
              <div>
                <dt>Clip</dt>
                <dd>{clip.index === "ALL" ? "Reel" : clip.index}</dd>
              </div>
              <div>
                <dt>Time</dt>
                <dd>
                  {formatTime(elapsed)} / {clip.duration}
                </dd>
              </div>
              <div>
                <dt>Format</dt>
                <dd>1280×720 · 30 fps</dd>
              </div>
            </dl>
          </div>
          <p className="walk-summary">{clip.summary}</p>
          {failed ? (
            <p className="walk-error" role="alert">
              This clip could not load. Pick another clip, or reload the page.
            </p>
          ) : null}
          {reduceMotion ? (
            <p className="walk-note">Reduced motion is on, so clips stay on their poster frame until you press Play.</p>
          ) : null}
        </div>
        <div
          className="walk-list"
          role="radiogroup"
          aria-labelledby={groupId}
          onKeyDown={onGroupKeyDown}
        >
          <p className="walk-list-head" id={groupId}>
            Chapters
          </p>
          {FEATURE_CLIPS.map((item) => {
            const selected = item.id === clip.id;
            return (
              <button
                key={item.id}
                ref={(node) => {
                  buttons.current[item.id] = node;
                }}
                type="button"
                role="radio"
                aria-checked={selected}
                tabIndex={selected ? 0 : -1}
                className={selected ? "walk-item is-on" : "walk-item"}
                onClick={() => selectClip(item.id, false)}
              >
                <span className="walk-item-index">{item.index}</span>
                <span className="walk-item-label">{item.label}</span>
                <span className="walk-item-time">{item.duration}</span>
              </button>
            );
          })}
          <p className="walk-note walk-list-note">
            Recorded from the Slabvolt desktop app. Silent, looping captures.
          </p>
        </div>
      </div>
    </Panel>
  );
}
