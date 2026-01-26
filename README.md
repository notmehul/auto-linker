# AutoLink

AutoLink is a macOS-only Obsidian plugin that suggests high-precision links between notes using a fully local embedding model and sqlite-vec vector search.

## Status
- macOS only (arm64/x64).
- Model is embedded in the bundle.
- sqlite-vec loadable extensions ship with the plugin.

## Repository Layout
- `packages/autolink/`: Obsidian plugin package.
- `packages/autolink/models/bge-micro-v2.onnx`: Embedded ONNX model.
- `packages/autolink/native/sqlite-vec/darwin-*/vec0.dylib`: sqlite-vec extensions.

## Release Assets
Release artifacts should include:
- `packages/autolink/main.js`
- `packages/autolink/manifest.json`
- `packages/autolink/styles.css`
- `packages/autolink/native/sqlite-vec/darwin-*/vec0.dylib`

## Installation (Manual)
1. Copy release assets into `.obsidian/plugins/autolink`.
2. Enable AutoLink in Obsidian Community Plugins.

## Development
Prerequisites: Bun.

Install dependencies:
```bash
bun install
```

Build:
```bash
cd packages/autolink
bun run build
```

Watch mode:
```bash
cd packages/autolink
bun run dev
```

## License
MIT License. See `LICENSE`.
