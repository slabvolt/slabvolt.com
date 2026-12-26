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
  "/": `# Slabvolt™ — Open-source ESP32 circuit simulator

> ${DESCRIPTION}

Formerly Ohmforge. Pre-alpha 0.0.1. ESP32-C3 works end to end.

Slabvolt runs real, unmodified ESP32 firmware against an analog circuit solved the way SPICE solves it. DC, AC, and transient results are checked against ngspice to within 1%. The clock is a deterministic 1 picosecond. A bill of materials (part numbers, supplier links, ZAR prices) stays with the circuit as you build.

## Spec

- Firmware: real, unmodified
- Solver: SPICE-grade, within 1% of ngspice
- Clock: 1 ps, deterministic runs
- BOM: part numbers, supplier links, ZAR prices

## Working today

- Analog solver: MNA DC, AC, and transient (R, C, L, sources, diodes/LEDs, BJT, MOSFET, switches), checked within 1% of ngspice.
- RISC-V core: RV32IMC + Zicsr + machine-mode traps (75 of 77 riscv-tests pass).
- ESP32-C3 SoC: GPIO/IO MUX, UART0, SYSTIMER, timer groups and watchdogs, interrupt matrix, SPI flash + cache MMU, SAR ADC, LEDC PWM, I2C0; boots from ELF, flash image, or real Espressif ROM.
- 9 bundled demos: blink, polled and interrupt buttons, pot dimmer, LED fade, and NE555 circuits.
- Instruments: voltmeter, ammeter, scope, logic analyser with UART decode, UART console, bench supply face.
- Parts and BOM: self-contained part.toml packs with MPN, supplier links, and ZAR prices.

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
  "/compare": `# Compare Slabvolt™ with Wokwi, Falstad, and ngspice

This page records what each tool is for. It does not rank them.

## Slabvolt

Slabvolt™ is an open-source ESP32 circuit simulator written in Rust. It runs locally. It executes unmodified ESP32-C3 firmware against an analog circuit solved with modified nodal analysis (MNA). Analog results are checked against ngspice to within 1%. Parts live in \`part.toml\` packs with manufacturer part numbers, supplier links, and ZAR prices. The desktop app and CLI run offline after you build from source.

Current status: pre-alpha 0.0.1. ESP32-C3 works end to end. There is no schematic editor yet. Classic ESP32/S3, a WASM web app, Wi-Fi, and MicroPython are on the roadmap.

## Wokwi

Wokwi is a browser simulator used to run firmware for ESP32 and other microcontroller boards, with virtual components and a web workflow.

## Falstad

Falstad Circuit Simulator (CircuitJS) is a browser circuit simulator used to draw and watch analog and digital circuits interactively.

## ngspice

ngspice is an open-source SPICE analog circuit simulator. Slabvolt uses ngspice as the reference for analog DC, AC, and transient checks.

## Where Slabvolt fits

Use Slabvolt when you need unmodified ESP32-C3 firmware, a SPICE-grade analog solve, and a BOM from the same circuit, running locally in Rust. Use ngspice when you need a standalone analog SPICE solve. Use Wokwi when you want a browser firmware lab. Use Falstad when you want an interactive browser circuit sketch.

## Pages

- [Hardware reference](${SITE_URL}/hardware)
- [About](${SITE_URL}/about)
- [llms.txt](${SITE_URL}/llms.txt)
`,
  "/hardware": `# Slabvolt™ hardware and engine reference

Pre-alpha 0.0.1. ESP32-C3 works end to end. There are no released binaries yet; you build from source.

## Analog solver

\`slabvolt-analog\` is a modified-nodal-analysis solver with Newton-Raphson, sparse LU, and adaptive timestepping. It runs DC operating point and sweeps, AC, and transient analyses. Device coverage today: R, C, L, sources, diodes and LEDs, BJT, MOSFET, and switches. DC, AC, and transient results are checked against ngspice, within 1% on the reference set.

## Clock

The CPU, peripherals, and analog solver advance under one deterministic 1 picosecond clock. A PWM edge reaches the circuit at its exact time.

## RISC-V core

\`slabvolt-cpu-riscv\` implements RV32IMC with Zicsr and machine-mode traps. 75 of 77 riscv-tests pass.

## ESP32-C3 SoC

\`slabvolt-soc-esp32c3\` covers GPIO and IO MUX, UART0, SYSTIMER, timer groups and watchdogs, interrupt matrix, SPI flash with cache MMU, SAR ADC, LEDC PWM, and the I2C0 controller. Firmware boots from an ELF, a flash image, or the real Espressif ROM.

## Bundled demos

Nine desktop demos: blink, button (polled), button-irq (interrupt), pot dimmer, LED fade, NE555 astable, NE555 monostable, NE555 PWM dimmer, and ESP32-C3 555 clock.

## Instruments

Voltmeter, ammeter, scope, logic analyser with UART decode, UART console, and bench supply face.

## Parts and BOM

Parts are data in self-contained \`part.toml\` packs. Each pack can carry a manufacturer part number, supplier links, and a ZAR price. \`slabvolt bom\` writes a CSV and an optional build checklist.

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

Pre-alpha 0.0.1. ESP32-C3 works end to end. The rest of the ESP32 family, the web app, and most editing tools are still ahead. See the [roadmap](${ROADMAP_URL}).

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
