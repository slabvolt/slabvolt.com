export const SCOPE_H_DIVS = 10;
export const SCOPE_V_DIVS = 8;

export type ChannelColour = "cyan" | "magenta" | "acid" | "yellow";

export type ScopeChannel = {
  id: string;
  tag: string;
  colour: ChannelColour;
  voltage: string;
  frequency: string;
  duty: string;
  vpp: string;
  voltsAt: (t: number) => number;
};

export type ScopePreset = {
  id: string;
  label: string;
  timebase: string;
  scale: string;
  trigger: string;
  duration: number;
  vMin: number;
  vMax: number;
  summary: string;
  channels: ScopeChannel[];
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

function squareVolts(period: number, high: number, low: number, duty: number) {
  const highTime = period * duty;
  return (t: number) => {
    const phase = ((t % period) + period) % period;
    return phase < highTime ? high : low;
  };
}

function pwmFadeVolts(duration: number, period: number, high: number) {
  return (t: number) => {
    const wrapped = ((t % duration) + duration) % duration;
    const duty = 0.08 + 0.84 * (wrapped / duration);
    const phase = ((wrapped % period) + period) % period;
    return phase < period * duty ? high : 0;
  };
}

function ne555CapVolts(): (t: number) => number {
  const vLow = 5 / 3;
  const vHigh = 10 / 3;
  const tHigh = 0.693 * (1000 + 10000) * 10e-6;
  const tLow = 0.693 * 10000 * 10e-6;
  const tauCharge = (1000 + 10000) * 10e-6;
  const tauDischarge = 10000 * 10e-6;
  const period = tHigh + tLow;
  return (t: number) => {
    const phase = ((t % period) + period) % period;
    if (phase < tHigh) {
      return 5 + (vLow - 5) * Math.exp(-phase / tauCharge);
    }
    return vHigh * Math.exp(-(phase - tHigh) / tauDischarge);
  };
}

function ne555OutVolts(): (t: number) => number {
  const tHigh = 0.693 * (1000 + 10000) * 10e-6;
  const tLow = 0.693 * 10000 * 10e-6;
  return squareVolts(tHigh + tLow, 5, 0, tHigh / (tHigh + tLow));
}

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
    trigger: "CH1 rise",
    duration: BLINK_DURATION,
    vMin: 0,
    vMax: 8,
    summary: "GPIO8 toggles every 500 ms. 1 Hz, 50% duty, 3.3 V rail.",
    channels: [
      {
        id: "gpio8",
        tag: "CH1 GPIO8",
        colour: "cyan",
        voltage: "0 to 3.3 V",
        frequency: "1 Hz",
        duty: "50%",
        vpp: "3.3 V",
        voltsAt: squareVolts(1, 3.3, 0, 0.5),
      },
    ],
  },
  {
    id: "fade",
    label: "LEDC PWM FADE",
    timebase: "200 µs/div",
    scale: "1 V/div",
    trigger: "CH1 rise",
    duration: FADE_DURATION,
    vMin: 0,
    vMax: 8,
    summary: "GPIO8 LEDC fade at 5 kHz, 8-bit. Duty ramps from 0% to 100% and back.",
    channels: [
      {
        id: "gpio8",
        tag: "CH1 GPIO8",
        colour: "cyan",
        voltage: "0 to 3.3 V",
        frequency: "5 kHz",
        duty: "0 to 100%",
        vpp: "3.3 V",
        voltsAt: pwmFadeVolts(FADE_DURATION, 1 / 5000, 3.3),
      },
    ],
  },
  {
    id: "ne555",
    label: "NE555 ASTABLE",
    timebase: "50 ms/div",
    scale: "1 V/div",
    trigger: "CH2 rise",
    duration: NE555_DURATION,
    vMin: 0,
    vMax: 8,
    summary: "NE555 astable at about 6.7 Hz. Timing capacitor swings between VCC/3 and 2VCC/3 on a 5 V supply.",
    channels: [
      {
        id: "cap",
        tag: "CH1 V(C1)",
        colour: "cyan",
        voltage: "1.67 to 3.33 V",
        frequency: "about 6.7 Hz",
        duty: "n/a",
        vpp: "1.67 V",
        voltsAt: ne555CapVolts(),
      },
      {
        id: "out",
        tag: "CH2 V(OUT)",
        colour: "magenta",
        voltage: "high / low",
        frequency: "about 6.7 Hz",
        duty: "about 52%",
        vpp: "5.0 V",
        voltsAt: ne555OutVolts(),
      },
    ],
  },
  {
    id: "dimmer",
    label: "POT DIMMER / ADC",
    timebase: "500 µs/div",
    scale: "1 V/div",
    trigger: "CH2 rise",
    duration: DIMMER_DURATION,
    vMin: 0,
    vMax: 8,
    summary: "Pot at mid travel on GPIO2. Firmware maps 0 to 2500 mV to 0 to 100% LEDC duty at 1 kHz on GPIO8.",
    channels: [
      {
        id: "gpio2",
        tag: "CH1 GPIO2",
        colour: "cyan",
        voltage: "1.65 V DC",
        frequency: "DC",
        duty: "n/a",
        vpp: "0 V",
        voltsAt: () => 1.65,
      },
      {
        id: "gpio8",
        tag: "CH2 GPIO8",
        colour: "magenta",
        voltage: "0 to 3.3 V",
        frequency: "1 kHz",
        duty: "66%",
        vpp: "3.3 V",
        voltsAt: squareVolts(0.001, 3.3, 0, 0.66),
      },
    ],
  },
];
