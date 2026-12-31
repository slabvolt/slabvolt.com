export type FeatureClip = {
  id: string;
  index: string;
  label: string;
  src: string;
  poster: string;
  duration: string;
  summary: string;
};

export const FEATURE_CLIPS: readonly FeatureClip[] = [
  {
    id: "reel",
    index: "ALL",
    label: "Full feature reel",
    src: "/media/slabvolt-feature-reel.mp4",
    poster: "/media/posters/slabvolt-feature-reel.webp",
    duration: "33.0 s",
    summary:
      "Branded intro, then all four live feature chapters in order, then the end card.",
  },
  {
    id: "live-sim",
    index: "01",
    label: "Live sim + scope",
    src: "/media/01-live-sim-scope.mp4",
    poster: "/media/posters/01-live-sim-scope.webp",
    duration: "8.0 s",
    summary:
      "NE555 astable running live in the MNA solver, with the oscilloscope trace, animated current flow, and the Space / . pause, step and play transport.",
  },
  {
    id: "dc-overlay",
    index: "02",
    label: "DC overlay + inspect",
    src: "/media/02-dc-overlay-inspect.mp4",
    poster: "/media/posters/02-dc-overlay-inspect.webp",
    duration: "8.0 s",
    summary:
      "DC operating-point overlay on the ESP32-C3 LED blink: net voltage, pin current and part power, plus click-to-inspect cards for U1 and D1.",
  },
  {
    id: "palette",
    index: "03",
    label: "Ctrl+K command & part palette",
    src: "/media/03-command-part-palette.mp4",
    poster: "/media/posters/03-command-part-palette.webp",
    duration: "8.0 s",
    summary:
      "The unified Ctrl+K command and part search palette, opening the Parts Palette and schematic editor to search and filter parts by category.",
  },
  {
    id: "stress",
    index: "04",
    label: "Over-voltage stress states",
    src: "/media/04-stress-states.mp4",
    poster: "/media/posters/04-stress-states.webp",
    duration: "8.0 s",
    summary:
      "Bench supply raised to 5.00 V on the ESP32-C3 LED blink: rating warning banner, orange stress badge on U1, and timestamped WARN entries in the log.",
  },
];
