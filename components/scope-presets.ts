export const SCOPE_VIEW_BOX = "0 0 800 320";

const PLOT_LEFT = 20;
const PLOT_RIGHT = 780;
const PLOT_TOP = 20;
const PLOT_BOTTOM = 300;
const PLOT_WIDTH = PLOT_RIGHT - PLOT_LEFT;
const PLOT_HEIGHT = PLOT_BOTTOM - PLOT_TOP;
const H_DIVS = 10;
const V_DIVS = 8;

export type ChannelColour = "cyan" | "magenta" | "acid" | "yellow";

export type ScopeChannel = {
  id: string;
  tag: string;
  colour: ChannelColour;
  voltage: string;
  frequency: string;
  duty: string;
};

export type ScopePreset = {
  id: string;
  label: string;
  timebase: string;
  scale: string;
  summary: string;
  channels: ScopeChannel[];
  traces: Record<string, string>;
};

const COLOUR_HEX: Record<ChannelColour, string> = {
  cyan: "#19f0ff",
  magenta: "#ff2bd6",
  acid: "#b4ff1e",
  yellow: "#ffe61e",
};

export function channelHex(colour: ChannelColour): string {
  return COLOUR_HEX[colour];
}

function xAt(t: number, duration: number): number {
  return PLOT_LEFT + (t / duration) * PLOT_WIDTH;
}

function yAt(volts: number, vMin: number, vMax: number): number {
  const span = vMax - vMin;
  const clamped = Math.min(vMax, Math.max(vMin, volts));
  return PLOT_BOTTOM - ((clamped - vMin) / span) * PLOT_HEIGHT;
}

function pathFrom(points: Array<[number, number]>): string {
  return points
    .map(([x, y], index) => `${index === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`)
    .join("");
}

function sample(
  duration: number,
  steps: number,
  vMin: number,
  vMax: number,
  voltsAt: (t: number) => number,
): string {
  const points: Array<[number, number]> = [];
  for (let i = 0; i <= steps; i += 1) {
    const t = (i / steps) * duration;
    points.push([xAt(t, duration), yAt(voltsAt(t), vMin, vMax)]);
  }
  return pathFrom(points);
}

function squareWave(
  duration: number,
  period: number,
  high: number,
  low: number,
  duty: number,
  vMin: number,
  vMax: number,
): string {
  const points: Array<[number, number]> = [];
  const highTime = period * duty;
  let t = 0;
  let highNow = true;
  points.push([xAt(0, duration), yAt(high, vMin, vMax)]);
  while (t < duration - 1e-12) {
    const slice = highNow ? highTime : period - highTime;
    const next = Math.min(duration, t + slice);
    const level = highNow ? high : low;
    points.push([xAt(next, duration), yAt(level, vMin, vMax)]);
    if (next >= duration) {
      break;
    }
    highNow = !highNow;
    points.push([xAt(next, duration), yAt(highNow ? high : low, vMin, vMax)]);
    t = next;
  }
  return pathFrom(points);
}

function pwmFade(duration: number, period: number, high: number, vMin: number, vMax: number): string {
  const points: Array<[number, number]> = [];
  let t = 0;
  points.push([xAt(0, duration), yAt(0, vMin, vMax)]);
  while (t < duration - 1e-12) {
    const duty = 0.08 + 0.84 * (t / duration);
    const highTime = period * duty;
    const riseEnd = Math.min(duration, t + highTime);
    points.push([xAt(t, duration), yAt(high, vMin, vMax)]);
    points.push([xAt(riseEnd, duration), yAt(high, vMin, vMax)]);
    if (riseEnd >= duration) {
      break;
    }
    points.push([xAt(riseEnd, duration), yAt(0, vMin, vMax)]);
    const fallEnd = Math.min(duration, t + period);
    points.push([xAt(fallEnd, duration), yAt(0, vMin, vMax)]);
    t = fallEnd;
  }
  return pathFrom(points);
}

function ne555Capacitor(duration: number): string {
  const vMin = 0;
  const vMax = 5.5;
  const vLow = 5 / 3;
  const vHigh = 10 / 3;
  const tHigh = 0.693 * (1000 + 10000) * 10e-6;
  const tLow = 0.693 * 10000 * 10e-6;
  const tauCharge = (1000 + 10000) * 10e-6;
  const tauDischarge = 10000 * 10e-6;
  return sample(duration, 480, vMin, vMax, (t) => {
    const period = tHigh + tLow;
    const phase = t % period;
    if (phase < tHigh) {
      const start = vLow;
      const target = 5;
      return target + (start - target) * Math.exp(-phase / tauCharge);
    }
    const start = vHigh;
    return start * Math.exp(-(phase - tHigh) / tauDischarge);
  });
}

function ne555Output(duration: number): string {
  const tHigh = 0.693 * (1000 + 10000) * 10e-6;
  const tLow = 0.693 * 10000 * 10e-6;
  const duty = tHigh / (tHigh + tLow);
  return squareWave(duration, tHigh + tLow, 5, 0, duty, 0, 5.5);
}

export const SCOPE_GRID = (() => {
  const parts: string[] = [];
  for (let i = 0; i <= H_DIVS; i += 1) {
    const x = PLOT_LEFT + (i / H_DIVS) * PLOT_WIDTH;
    parts.push(`M${x} ${PLOT_TOP}V${PLOT_BOTTOM}`);
  }
  for (let i = 0; i <= V_DIVS; i += 1) {
    const y = PLOT_TOP + (i / V_DIVS) * PLOT_HEIGHT;
    parts.push(`M${PLOT_LEFT} ${y}H${PLOT_RIGHT}`);
  }
  return parts.join("");
})();

const BLINK_DURATION = 2;
const FADE_DURATION = 0.002;
const NE555_DURATION = 0.5;
const DIMMER_DURATION = 0.005;

export const SCOPE_PRESETS: ScopePreset[] = [
  {
    id: "blink",
    label: "ESP32-C3 BLINK",
    timebase: "200 ms/div",
    scale: "1 V/div",
    summary: "GPIO8 toggles every 500 ms. 1 Hz, 50% duty, 3.3 V rail.",
    channels: [
      {
        id: "gpio8",
        tag: "CH1 GPIO8",
        colour: "cyan",
        voltage: "0 to 3.3 V",
        frequency: "1 Hz",
        duty: "50%",
      },
    ],
    traces: {
      gpio8: squareWave(BLINK_DURATION, 1, 3.3, 0, 0.5, 0, 8),
    },
  },
  {
    id: "fade",
    label: "LEDC PWM FADE",
    timebase: "200 µs/div",
    scale: "1 V/div",
    summary: "GPIO8 LEDC fade at 5 kHz, 8-bit. Duty ramps from 0% to 100% and back.",
    channels: [
      {
        id: "gpio8",
        tag: "CH1 GPIO8",
        colour: "cyan",
        voltage: "0 to 3.3 V",
        frequency: "5 kHz",
        duty: "0 to 100%",
      },
    ],
    traces: {
      gpio8: pwmFade(FADE_DURATION, 1 / 5000, 3.3, 0, 8),
    },
  },
  {
    id: "ne555",
    label: "NE555 ASTABLE",
    timebase: "50 ms/div",
    scale: "1 V/div",
    summary: "NE555 astable at about 6.7 Hz. Timing capacitor swings between VCC/3 and 2VCC/3 on a 5 V supply.",
    channels: [
      {
        id: "cap",
        tag: "CH1 V(C1)",
        colour: "cyan",
        voltage: "1.67 to 3.33 V",
        frequency: "about 6.7 Hz",
        duty: "n/a",
      },
      {
        id: "out",
        tag: "CH2 V(OUT)",
        colour: "magenta",
        voltage: "high / low",
        frequency: "about 6.7 Hz",
        duty: "about 52%",
      },
    ],
    traces: {
      cap: ne555Capacitor(NE555_DURATION),
      out: ne555Output(NE555_DURATION),
    },
  },
  {
    id: "dimmer",
    label: "POT DIMMER / ADC",
    timebase: "500 µs/div",
    scale: "1 V/div",
    summary: "Pot at mid travel on GPIO2. Firmware maps 0 to 2500 mV to 0 to 100% LEDC duty at 1 kHz on GPIO8.",
    channels: [
      {
        id: "gpio2",
        tag: "CH1 GPIO2",
        colour: "cyan",
        voltage: "1.65 V DC",
        frequency: "DC",
        duty: "n/a",
      },
      {
        id: "gpio8",
        tag: "CH2 GPIO8",
        colour: "magenta",
        voltage: "0 to 3.3 V",
        frequency: "1 kHz",
        duty: "66%",
      },
    ],
    traces: {
      gpio2: sample(DIMMER_DURATION, 80, 0, 8, () => 1.65),
      gpio8: squareWave(DIMMER_DURATION, 0.001, 3.3, 0, 0.66, 0, 8),
    },
  },
];
