# AutoLink Architecture

## Platform
- v1 targets macOS only (arm64/x64).
- Future platforms must be gated via runtime checks before enabling native components.

## Packaging
- The ONNX model (quantized) is committed in-repo and embedded into `main.js`.
- Model file: `packages/autolink/models/bge-micro-v2.onnx`.
- sqlite-vec loadable extensions are stored under:
  - `packages/autolink/native/sqlite-vec/darwin-arm64/vec0.dylib`
  - `packages/autolink/native/sqlite-vec/darwin-x64/vec0.dylib`

## Storage
- Data lives at `.obsidian/plugins/autolink/data`.

## Distribution
- Support Obsidian Community Plugins and manual/BRAT installs.

## Bundle Budget
- Target bundle size under 30MB (including embedded model and native binaries).
