# JSON Schema Form Studio

An interactive **TypeScript + React 18 + Tailwind CSS** web application that parses JSON Schema definitions in real time, generates typed form controls, validates constraints (`required`, `minimum`, `maximum`, `enum`), and outputs live JSON payloads.

## Screenshot & UI Walkthrough

![JSON Schema Form Studio Screenshot](./docs/screenshot.png)

- **Validation Status Badge (Top Right)**: Shows `Payload Valid` in green when all rules pass, or displays live schema/validation error counts.
- **JSON Schema Editor (Left Panel)**: Edit any JSON Schema (`string`, `number`, `boolean`, `enum`, `required`, `minimum`, `maximum`)—pre-loaded with an **ESP32 Node Configuration** schema.
- **Generated Form & Live Output JSON (Right Panels)**: Automatically renders matching text, numeric, dropdown, and checkbox inputs and streams the validated JSON payload in real time.

## Tech Stack

| Layer | Technology |
| --- | --- |
| Language | TypeScript 5 (strict) |
| UI Framework | React 18 |
| Styling | Tailwind CSS 3 + PostCSS |
| Build Tool | Vite 6 |

## Getting Started

```bash
npm install
npm run dev
```

Type-check and build:

```bash
npm run build
```

## Documentation

See [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) for schema parsing and validation design.
