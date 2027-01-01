import {
  AUTHOR_GITHUB,
  AUTHOR_NAME,
  DESCRIPTION,
  DISCUSSIONS_URL,
  INTEROP_LICENSE_NAME,
  ISSUES_URL,
  LICENSE_NAME,
  PARTS_URL,
  REPO_URL,
  ROADMAP_URL,
  SITE_URL,
  WIKI_URL,
  X_URL,
} from "@/lib/site";

export const MARKDOWN_CONTENT_TYPE = "text/markdown; charset=utf-8";

const PAGE_MARKDOWN: Record<string, string> = {
  "/": `# Slabvolt™: Open-source ESP32 circuit simulator

> ${DESCRIPTION}

Formerly Ohmforge. Pre-alpha 0.0.1. ESP32-C3 works end to end.

Slabvolt runs real, unmodified ESP32 firmware against an analog circuit solved the way SPICE solves it. DC, AC, and transient results are checked against ngspice to within 1%. The clock is a deterministic 1 picosecond. A bill of materials (part numbers, supplier links, ZAR prices) stays with the circuit as you build.

## Spec

- Firmware: real, unmodified
- Solver: SPICE-grade, within 1% of ngspice
- Clock: 1 ps, deterministic runs
- BOM: part numbers, supplier links, ZAR prices

## Working today

Build from source with Rust 1.95 or newer; there are no tagged releases yet.

- Analog solver: MNA DC, AC, and transient (R, C, L, sources, diodes/LEDs, BJT, MOSFET, switches). Results are within 1% of ngspice on the reference set.
- RISC-V core: RV32IMC + Zicsr + machine-mode traps (75 of 77 riscv-tests pass).
- ESP32-C3 SoC: GPIO/IO MUX, UART0 and UART1, SYSTIMER, timer groups and watchdogs, interrupt matrix, SPI flash and cache MMU, SAR ADC, LEDC PWM, I2C0 master and slave, GPSPI2 master and slave (SPI_CLOCK_REG timing), RMT, and minimal GDMA. Boots from ELF, flash image, or real Espressif ROM.
- Firmware: unmodified esp-hal, Arduino-ESP32 3.3.12, and ESP-IDF v5.3.2 MVP demos for the ESP32-C3, covering blink, polled and interrupt buttons, potentiometer dimming, and LED fade.
- Classic ESP32: the 30-pin DOIT ESP32 DevKit V1 and 38-pin Espressif ESP32-DevKitC V4 board packs work in circuit files, the CLI, and the desktop app. Running their firmware requires an external qemu-system-xtensa process. The native Rust Xtensa LX6 CPU core MVP runs independently and has yet to be connected to a system-on-chip.
- Desktop app: nine bundled demos, schematic editor, breadboard view and editor, themes, signal-flow and memory views, operating-envelope view, scope, and logic analyser.
- Examples: a Grant Searle compatible computer with ROM, 32 KB SRAM, an LED latch, and a serial UART.
- Instruments: voltmeter, ammeter, scope, logic analyser with UART decode, UART console, bench supply face.
- Parts and BOM: the library has 66 official CC-BY-SA-4.0 part packs, each a self-contained part.toml file that can carry a manufacturer part number, supplier links, and a ZAR price. slabvolt bom writes CSV, XLSX, or self-contained offline HTML, plus an optional build checklist. slabvolt fab exports KiCad schematics and netlists.
- Tooling: the CLI writes JSON and JUnit output, runs scenario sweeps, and exports waveforms as CSV, VCD, FST, or SPICE raw. It also exports KiCad schematics and netlists, packs and unpacks projects, and includes a part creator. A GDB server, the local slabvolt serve control API, a virtual serial port, and firmware hot reload are available.

## On the roadmap

- WASM web app (currently a stub)
- Wi-Fi/BLE radio
- MicroPython
- ESP32-S3 and ESP32-C6
- VS Code and Arduino IDE plugins
- MCP server
- I2S and TWAI/CAN
- WS2812 part pack

## Pages

- [Home](${SITE_URL}/)
- [Compare](${SITE_URL}/compare)
- [Hardware](${SITE_URL}/hardware)
- [About](${SITE_URL}/about)
- [Contact](${SITE_URL}/contact)
- [llms.txt](${SITE_URL}/llms.txt)
- [llms-full.txt](${SITE_URL}/llms-full.txt)

## Source

- [GitHub repository](${REPO_URL})
- [Wiki](${WIKI_URL})
- [Roadmap](${ROADMAP_URL})
- [X / @j4mj4r](${X_URL})
`,
  "/compare": `# Compare Slabvolt™ with other types of circuit simulators

## Slabvolt

Slabvolt™ is an open-source ESP32 circuit simulator written in Rust. It runs locally. It executes unmodified ESP32-C3 firmware against an analog circuit solved with modified nodal analysis (MNA). Analog DC, AC, and transient results are within 1% of ngspice on the reference set. Parts live in \`part.toml\` packs with manufacturer part numbers, supplier links, and ZAR prices. The desktop app and CLI run offline after you build from source.

Current status: pre-alpha 0.0.1. ESP32-C3 works end to end with unmodified esp-hal, Arduino-ESP32 3.3.12, and ESP-IDF v5.3.2 MVP demos. The desktop app has schematic and breadboard editors. The 30-pin DOIT ESP32 DevKit V1 and 38-pin Espressif ESP32-DevKitC V4 board packs work in circuit files, the CLI, and the desktop app. Running their firmware requires an external qemu-system-xtensa process. The native Rust Xtensa LX6 CPU core MVP runs independently and has yet to be connected to a system-on-chip. Still planned: the WASM web app (currently a stub), Wi-Fi/BLE radio, MicroPython, ESP32-S3 and ESP32-C6, VS Code and Arduino IDE plugins, an MCP server, I2S, TWAI/CAN, and a WS2812 part pack.

## Browser-based MCU sandboxes

These browser simulators run firmware for ESP32 and other microcontroller boards with virtual components.

## Interactive browser circuit sketches

These browser circuit simulators let you draw and watch analog and digital circuits interactively.

## Standalone desktop SPICE tools

These tools simulate analog circuits from SPICE netlists. Slabvolt uses ngspice as the reference for its analog DC, AC, and transient checks.

## Where Slabvolt fits

Use Slabvolt when you need unmodified ESP32-C3 firmware, a SPICE-grade analog solve, and a BOM from the same circuit, running locally in Rust.

## Pages

- [Hardware reference](${SITE_URL}/hardware)
- [About](${SITE_URL}/about)
- [llms.txt](${SITE_URL}/llms.txt)
`,
  "/hardware": `# Slabvolt™ hardware and engine reference

Pre-alpha 0.0.1. ESP32-C3 works end to end. Build from source with Rust 1.95 or newer; there are no tagged releases yet. The workspace contains 30 crates.

## Analog solver

\`slabvolt-analog\` is a modified-nodal-analysis solver with Newton-Raphson, sparse LU, and adaptive timestepping. It runs DC operating point and sweeps, AC, and transient analyses. Device coverage today: R, C, L, sources, diodes and LEDs, BJT, MOSFET, and switches. DC, AC, and transient results are checked against ngspice, within 1% on the reference set.

## Clock

The CPU, peripherals, and analog solver advance under one deterministic 1 picosecond clock. A PWM edge reaches the circuit at its exact time.

## RISC-V core

\`slabvolt-cpu-riscv\` implements RV32IMC with Zicsr and machine-mode traps. 75 of 77 riscv-tests pass.

## ESP32-C3 SoC

\`slabvolt-soc-esp32c3\` covers GPIO/IO MUX, UART0 and UART1, SYSTIMER, timer groups and watchdogs, interrupt matrix, SPI flash and cache MMU, SAR ADC, LEDC PWM, I2C0 master and slave, GPSPI2 master and slave (\`SPI_CLOCK_REG\` timing), RMT, and minimal GDMA. Boots from ELF, flash image, or real Espressif ROM.

RMT has 2 transmit and 2 receive channels, with carrier modulation and a receive glitch filter; tests cover a 24-bit WS2812B waveform. The minimal 3-channel GDMA controller handles memory-to-memory scatter/gather transfers and GPSPI2 transfers.

## Firmware

Unmodified esp-hal, Arduino-ESP32 3.3.12, and ESP-IDF v5.3.2 MVP demos run on the ESP32-C3: blink, polled and interrupt buttons, potentiometer dimming, and LED fade.

## Classic ESP32 and Xtensa

The 30-pin DOIT ESP32 DevKit V1 and 38-pin Espressif ESP32-DevKitC V4 board packs work in circuit files, the CLI, and the desktop app. Running their firmware requires an external qemu-system-xtensa process. The native Rust Xtensa LX6 CPU core MVP runs independently and has yet to be connected to a system-on-chip.

## Z80

The Z80 breadboard example is a Grant Searle compatible computer with ROM, 32 KB SRAM, an LED latch, and a serial UART.

## Bundled demos

Nine desktop demos: blink, button (polled), button-irq (interrupt), pot dimmer, LED fade, NE555 astable, NE555 monostable, NE555 PWM dimmer, and ESP32-C3 555 clock.

## Desktop app and tooling

The desktop app has nine bundled demos, a schematic editor, a breadboard view and editor, and themes. It displays signal flow, memory contents, and operating envelopes, with an oscilloscope and logic analyser.

The CLI writes JSON and JUnit output, runs scenario sweeps, and exports waveforms as CSV, VCD, FST, or SPICE raw. It also exports KiCad schematics and netlists, packs and unpacks projects, and includes a part creator. A GDB server, the local slabvolt serve control API, a virtual serial port, and firmware hot reload are available.

## Instruments

Voltmeter, ammeter, scope, logic analyser with UART decode, UART console, and bench supply face.

## Parts and BOM

The library has 66 official CC-BY-SA-4.0 part packs, each a self-contained part.toml file that can carry a manufacturer part number, supplier links, and a ZAR price. slabvolt bom writes CSV, XLSX, or self-contained offline HTML, plus an optional build checklist. slabvolt fab exports KiCad schematics and netlists.

## On the roadmap

- WASM web app (currently a stub)
- Wi-Fi/BLE radio
- MicroPython
- ESP32-S3 and ESP32-C6
- VS Code and Arduino IDE plugins
- MCP server
- I2S and TWAI/CAN
- WS2812 part pack

## Links

- [Repository](${REPO_URL})
- [Roadmap](${ROADMAP_URL})
- [Parts library](${PARTS_URL})
- [Wiki](${WIKI_URL})
`,
  "/about": `# About Slabvolt™

Slabvolt™ (formerly Ohmforge) is an open-source circuit simulator for the ESP32, written in Rust. It runs the firmware you would flash to a real board, unmodified, against an analog circuit solved the way SPICE solves it, and it keeps a bill of materials for the circuit as you build it.

## Why Slabvolt exists

Real firmware meets a real circuit. Pins read voltages from the analog circuit and drive currents into it, so pull-ups, thresholds, and loading behave as they do on a bench. One picosecond clock keeps the CPU, peripherals, and analog solver in step. Analog results are checked against ngspice. Every placed part can be an orderable part, with MPN, supplier, and ZAR price in \`part.toml\`. Meters and scopes show what the solver computed.

## Status

Pre-alpha 0.0.1. Build from source with Rust 1.95 or newer; there are no tagged releases yet. The workspace contains 30 crates.

The ESP32-C3 runs unmodified esp-hal, Arduino-ESP32 3.3.12, and ESP-IDF v5.3.2 MVP demos. The 30-pin DOIT ESP32 DevKit V1 and 38-pin Espressif ESP32-DevKitC V4 board packs work in circuit files, the CLI, and the desktop app. Running their firmware requires an external qemu-system-xtensa process. The native Rust Xtensa LX6 CPU core MVP runs independently and has yet to be connected to a system-on-chip. The Z80 breadboard example is a Grant Searle compatible computer with ROM, 32 KB SRAM, an LED latch, and a serial UART.

The desktop app includes schematic and breadboard editors, and the CLI exports KiCad schematics and netlists. Still planned: the WASM web app (currently a stub), Wi-Fi/BLE radio, MicroPython, ESP32-S3 and ESP32-C6, VS Code and Arduino IDE plugins, an MCP server, I2S, TWAI/CAN, and a WS2812 part pack. See the [roadmap](${ROADMAP_URL}).

## Licence

The application, analog solver, ESP32 emulation, instruments, and UI are ${LICENSE_NAME}. Interop crates (\`slabvolt-netlist\`, \`slabvolt-parts\`, \`slabvolt-bom\`, \`slabvolt-kicad\`, and \`slabvolt-circuit-format\`) are ${INTEROP_LICENSE_NAME}. A commercial licence is available separately. Parts data, circuit files, artwork, and docs are CC-BY-SA-4.0.

Slabvolt™ and the logo are trademarks of Stefan Norval and Slabvolt contributors. They are not registered trademarks. The code licences do not grant trademark rights.

## Author

${AUTHOR_NAME} created and maintains Slabvolt from South Africa.

- [GitHub: sjnorval](${AUTHOR_GITHUB})
- [X: @j4mj4r](${X_URL})
- [Project repository](${REPO_URL})
- [Wiki](${WIKI_URL})
`,
  "/contact": `# Contact Slabvolt™

Slabvolt is pre-alpha and maintained in spare time. Help is given on a best-effort basis.

## Commercial licensing

A commercial licence is available separately from the AGPL-3.0-or-later source licence. Send commercial licensing enquiries to ${AUTHOR_NAME} on [X (@j4mj4r)](${X_URL}) or through [GitHub Discussions](${DISCUSSIONS_URL}).

## Bugs and features

Open an issue on GitHub with one of the forms: [new issue](${ISSUES_URL}). Use the bug report form for crashes, wrong behaviour, or results that differ from ngspice, a datasheet, or hardware. Use the feature request form for concrete improvements.

Repository: [${REPO_URL}](${REPO_URL})

## Questions and ideas

Use [GitHub Discussions](${DISCUSSIONS_URL}) for how-to questions and design ideas that are not yet issues.

## X

Follow or message [@j4mj4r](${X_URL}).

## Security

Do not report vulnerabilities in public issues. Follow [SECURITY.md](${REPO_URL}/blob/main/SECURITY.md).
`,
};

export function normalizePath(pathname: string): string {
  if (!pathname || pathname === "") {
    return "/";
  }
  if (pathname.length > 1 && pathname.endsWith("/")) {
    return pathname.slice(0, -1);
  }
  return pathname;
}

export function markdownForPath(pathname: string): string | undefined {
  return PAGE_MARKDOWN[normalizePath(pathname)];
}

export function notFoundMarkdown(pathname: string): string {
  const path = normalizePath(pathname);
  return `# Page not found

No page exists at \`${path}\`.

Return to the site, or use the machine-readable index:

- [Home](${SITE_URL}/)
- [llms.txt](${SITE_URL}/llms.txt)
- [Sitemap](${SITE_URL}/sitemap.xml)
- [Compare](${SITE_URL}/compare)
- [Hardware](${SITE_URL}/hardware)
- [About](${SITE_URL}/about)
- [Contact](${SITE_URL}/contact)
`;
}
