# JSON Schema Form Studio

An interactive **TypeScript + React 18 + Tailwind CSS** web application that parses JSON Schema definitions in real time, generates typed form controls, validates constraints (`required`, `minimum`, `maximum`, `enum`), and outputs live JSON payloads.


## Screenshot

![JSON Schema Form Studio Screenshot](./docs/screenshot.png)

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
