# AutoLink Repository Structure Plan

## Context

### Original Request
Review `prd.md` to define goals and development approach, then structure a monorepo with the right context/files to build the AutoLink Obsidian plugin.

### Interview Summary
**Key Discussions**:
- Monorepo workspace with `packages/autolink`, Bun package manager, esbuild build tool.
- Minimal skeleton only (no tests/CI/licensing now), with `docs/prd.md` and `docs/architecture.md`.
- macOS-only v1, future-platform-friendly gating, `minAppVersion` placeholder `1.5.0`.
- Model committed in repo and embedded into `main.js`; bundle size budget 30MB.
- sqlite-vec retained for v1, bundle macOS arm64/x64 binaries.
- Distribution should support Community Plugins and manual/BRAT installs.

**Research Findings**:
- Obsidian release assets generally include only `main.js`, `manifest.json`, `styles.css`; extra assets need explicit handling.
- Desktop-only plugins must set `isDesktopOnly: true` if using Node/Electron APIs.
- SQLite plugins either ship wasm in-plugin or ship native binaries with custom loaders.
- Bun + esbuild is common for Obsidian plugin builds.

### Metis Review
**Identified Gaps (addressed)**:
- Distribution channel confirmed (Community Plugins + manual/BRAT).
- Model packaging choice confirmed (embed into bundle).
- sqlite-vec delivery confirmed (bundle macOS binaries).
- DB location set (`.obsidian/plugins/autolink/data`).
- Bundle size budget set (30MB).
- `minAppVersion` placeholder set (1.5.0).
- Platform gating required for future platform expansion.

---

## Work Objectives

### Core Objective
Create a minimal monorepo skeleton and critical dev context files to support building AutoLink without implementing features yet.

### Concrete Deliverables
- Root workspace config and minimal tooling for Bun + esbuild.
- `docs/prd.md` and `docs/architecture.md` with key platform/packaging decisions.
- `packages/autolink` plugin skeleton with `manifest.json`, `esbuild` config, `tsconfig`, `src/` layout.
- Model and native-binary directories staged for embedding/bundling workflows.

### Definition of Done
- [ ] Repository has `docs/` and `packages/autolink/` structure laid out as specified.
- [ ] `bun install` succeeds at repo root.
- [ ] `bun run build` in `packages/autolink/` produces a `main.js` bundle (even if empty placeholder).
- [ ] `manifest.json` includes `isDesktopOnly: true` and `minAppVersion: 1.5.0`.

### Must Have
- Minimal skeleton only (no tests/CI/licensing now).
- macOS-only v1 with future-platform-friendly gating documented.
- Models committed in repo and embedded into `main.js`.
- sqlite-vec binaries bundled for macOS arm64/x64.

### Must NOT Have (Guardrails)
- No feature implementation (indexer, embeddings, UI logic) beyond placeholders.
- No test setup, CI, linting, or release automation added now.
- No cross-platform support beyond macOS in v1.

---

## Verification Strategy (Manual)

### Test Decision
- **Infrastructure exists**: NO
- **User wants tests**: NO
- **Framework**: none

### Manual Verification
- Verify directories and files exist as specified in each task.
- Run `bun install` at repo root.
- Run `bun run build` in `packages/autolink/`.

---

## Task Flow

```
Task 1 → Task 2 → Task 3 → Task 4
```

## TODOs

- [ ] 1. Create root workspace scaffold (Bun + monorepo)

  **What to do**:
  - Add root `package.json` with Bun workspaces pointing to `packages/*`.
  - Add root `bunfig.toml` (if needed) and `.gitignore` for node artifacts and model/binary build outputs.

  **Must NOT do**:
  - Do not add CI, linting, or tests.

  **Parallelizable**: NO (base for later tasks)

  **References**:
  - `prd.md` - Overall project scope and tech stack expectations.

  **Acceptance Criteria**:
  - [ ] `package.json` exists at repo root with workspaces configured.
  - [ ] `bun install` runs successfully at repo root.

- [ ] 2. Move PRD and add minimal architecture doc

  **What to do**:
  - Create `docs/` directory.
  - Move `prd.md` to `docs/prd.md`.
  - Add `docs/architecture.md` capturing platform constraints, packaging approach, and asset locations.

  **Must NOT do**:
  - Do not add additional docs beyond architecture notes.

  **Parallelizable**: YES (with Task 3)

  **References**:
  - `docs/prd.md` - Source requirements.
  - Obsidian docs: https://docs.obsidian.md/Reference/Manifest (desktop-only requirement).

  **Acceptance Criteria**:
  - [ ] `docs/prd.md` exists and matches original PRD content.
  - [ ] `docs/architecture.md` documents:
    - macOS-only v1 with future-platform gating
    - model embedded into `main.js`
    - sqlite-vec macOS binaries location
    - DB path `.obsidian/plugins/autolink/data`

- [ ] 3. Create `packages/autolink` plugin skeleton

  **What to do**:
  - Create `packages/autolink/` with:
    - `package.json` (Bun scripts for `dev`/`build`)
    - `tsconfig.json`
    - `esbuild.config.mjs`
    - `manifest.json` (set `isDesktopOnly: true`, `minAppVersion: 1.5.0`)
    - `styles.css` (empty placeholder)
    - `src/` with empty placeholder files: `main.ts`, plus `indexer/`, `storage/`, `classifier/`, `ui/`, `utils/` directories.

  **Must NOT do**:
  - No feature logic, no dependency wiring beyond minimal build config.

  **Parallelizable**: YES (with Task 2)

  **References**:
  - `docs/prd.md` - suggested directory structure and tech stack.
  - Obsidian sample plugin build setup: https://docs.obsidian.md/Plugins/Getting+started/Build+a+plugin

  **Acceptance Criteria**:
  - [ ] `packages/autolink/manifest.json` contains `isDesktopOnly: true` and `minAppVersion: 1.5.0`.
  - [ ] `packages/autolink/src/main.ts` exists (placeholder ok).
  - [ ] `bun run build` from `packages/autolink/` produces a `main.js` bundle.

- [ ] 4. Stage model + sqlite-vec binary locations

  **What to do**:
  - Create `packages/autolink/models/` and add the chosen ONNX model file (committed in repo).
  - Create `packages/autolink/native/sqlite-vec/darwin-arm64/` and `packages/autolink/native/sqlite-vec/darwin-x64/` with placeholder binary naming conventions documented in `docs/architecture.md`.
  - Update `esbuild.config.mjs` to embed the ONNX model into `main.js` (base64/loader) while keeping bundle size under 30MB.

  **Must NOT do**:
  - Do not implement runtime loading logic yet.

  **Parallelizable**: NO (depends on Task 3)

  **References**:
  - `docs/architecture.md` - asset locations and packaging decisions.
  - Obsidian release assets guidance: https://docs.obsidian.md/Plugins/Releasing/Submit%20your%20plugin.md

  **Acceptance Criteria**:
  - [ ] Model file exists under `packages/autolink/models/` and is committed.
  - [ ] macOS arm64/x64 binary directories exist under `packages/autolink/native/sqlite-vec/`.
  - [ ] `main.js` bundle remains under the 30MB budget after embedding.

---

## Success Criteria

### Verification Commands
```bash
bun install
bun run build --cwd packages/autolink
```

### Final Checklist
- [ ] Repo structure matches plan (docs + packages/autolink skeleton).
- [ ] `manifest.json` reflects desktop-only v1 with `minAppVersion: 1.5.0`.
- [ ] Model and sqlite-vec directories are staged for future implementation.
