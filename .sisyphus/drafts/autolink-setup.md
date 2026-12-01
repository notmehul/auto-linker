# Draft: AutoLink project setup

## Requirements (confirmed)
- Review `prd.md` to extract project goals, development approach, and architectural intent.
- Structure the repository with the right context/files to support building the application.
- Use a monorepo with a simpler directory structure.
- Only include critical dev-related structuring right now (skip tests, licensing, CI).
- Commit embedding models in-repo for a cohesive package.
- Target macOS only for v1.
- Use Bun as the package manager.
- Keep core logic inside the plugin package.
- Preserve PRD details in the repository.
- Prefer better solutions from the web if they improve user value.
- Build tool: esbuild.
- Vector storage: sqlite-vec for v1.
- PRD should live under `docs/`.
- Scope for web improvements: only change if major win.
- No existing repo constraints.
- Monorepo layout: workspace with `packages/autolink`.
- Scaffolding: minimal skeleton (directories + placeholders only).
- Add minimal architecture notes in `docs/architecture.md`.
- Model packaging: embed ONNX model into `main.js` bundle.
- sqlite-vec delivery: bundle macOS binaries (arm64/x64) in repo/release.
- Obsidian target: latest stable only.
- Distribution channel: support both Community Plugins and manual/BRAT.
- macOS-only enforcement: future-platform-friendly gating.
- DB location: `.obsidian/plugins/autolink/data`.
- `minAppVersion`: placeholder `1.5.0`.
- Bundle size budget: 30MB.

## Technical Decisions
- Monorepo layout with minimal overhead.
- Embedding models are committed to the repository.
- macOS-only support for v1.
- Package manager: Bun.
- Core logic stays inside the plugin package.
- Build tool: esbuild.
- Vector store: sqlite-vec.
- Accept sqlite-vec desktop-only trade-offs for v1.
- PRD location: `docs/`.
- Web improvements: stick to PRD unless major win.
- Monorepo layout: workspace with `packages/autolink`.
- Scaffolding level: minimal skeleton.
- Dev docs: architecture notes only.
- Model packaging: embed ONNX model into bundle.
- sqlite-vec delivery: bundle macOS binaries.
- Obsidian target: latest stable.
- Test strategy: no test infra now; manual verification only for structure tasks.
- Distribution: Community Plugins + manual/BRAT.
- Platform approach: future-proofed, macOS-gated.
- DB location: plugin data folder under `.obsidian/plugins/autolink/data`.
- `minAppVersion`: placeholder `1.5.0`.
- Bundle size budget: 30MB.

## Research Findings
- PRD outlines an Obsidian plugin (TypeScript) with local embeddings, SQLite vector storage, relationship classification, and UI components (inline autocomplete + sidebar).
- Local repo is empty aside from `prd.md` and this draft; no existing tooling or constraints.
- Obsidian release assets are typically limited to `main.js`, `manifest.json`, and optional `styles.css`; extra assets (models/wasm/binaries) must be embedded or managed explicitly.
- Desktop-only plugins must set `isDesktopOnly: true` when using Node/Electron APIs.
- SQLite plugin patterns:
  - sql.js plugins load `.wasm` from plugin folder via `locateFile`.
  - native better-sqlite3 plugins require platform `.node` binaries and custom loaders/installers.
  - some plugins embed wasm in JS via base64 to avoid extra files.
- ONNX usage patterns in Electron/Obsidian:
  - Transformers.js often externalized; models cached/downloaded to app data.
  - Some apps ship `.onnx` and load from packaged paths; others download on first run.
- Bun is commonly used to run `esbuild.config.mjs` in Obsidian plugin repos.
- Oracle guidance: sqlite-vec safest via WASM if possible; native route needs strict capability probes, platform gating, and clear fallback if load fails.

## Open Questions
- None right now.

## Scope Boundaries
- INCLUDE: project goals analysis, recommended development approach, repo structure planning.
- EXCLUDE: implementation until requirements are confirmed; tests/CI/licensing for now.
