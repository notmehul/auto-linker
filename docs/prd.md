# AutoLink for Obsidian — Product Requirements Document

**Version 1.1 | January 27, 2026 | Five Labs**

---

## 1. Executive Summary

AutoLink is a privacy-first, fully local Obsidian plugin that automatically suggests meaningful connections between notes in a user's vault. Unlike existing solutions that surface many weak connections, AutoLink focuses on **high-precision linking** (>90% confidence threshold) with **relationship type classification** (supports, contradicts, extends). The system runs entirely on-device with no cloud dependencies.

---

## 2. Product Vision

> *"Make every note a first-class citizen in a living knowledge graph, where connections are discovered, not remembered."*

### 2.1 Design Principles
1. **Privacy is non-negotiable.** Everything runs locally.
2. **Precision over recall.** One excellent suggestion is worth more than ten mediocre ones.
3. **Context is king.** Understand the nature of the relationship.
4. **Stay out of the way.** Non-intrusive UI.
5. **Small footprint.** Optimized models and native code.

---

## 3. Feature Status

### 🟢 Live Features (v1.0)
- **Local Semantic Search**: Powered by `bge-micro-v2` ONNX model.
- **macOS Native Support**: High-performance vector search via `sqlite-vec`.
- **Inline Autocomplete**: Semantic suggestions triggered by `[[`.
- **Background Indexing**: Incremental vault processing with progress tracking.
- **Privacy Engine**: 100% local execution; no cloud dependencies.

### 🟡 Planned Features (v1.2+)
- **Relationship Classification**: Heuristic-based detection of "Supports", "Contradicts", and "Extends".
- **Sidebar Review Panel**: A dedicated view to browse and accept suggested connections for the current note.
- **Custom Thresholds**: User-adjustable confidence slider (default 90%).
- **Folder Exclusions**: Ability to ignore specific paths (e.g., Templates, Archive).

---

## 4. Technical Specifications

### 4.1 Component Stack
| Layer | Technology | Purpose |
|-------|------------|---------|
| Runtime | Bun | Fast development and build toolchain |
| ML Engine | ONNX Runtime (Web) | Local model inference in Electron |
| Model | bge-micro-v2 (INT8) | ~17MB quantized embedding model |
| Database | SQLite + sqlite-vec | Local storage and fast vector search |

### 4.2 Setup & Development
```bash
# Install dependencies
bun install

# Start development server
bun run dev

# Production build
bun run build
```

---

## 5. Success Metrics
- **Precision**: >90% of suggested links should be relevant to the user.
- **Performance**: Initial indexing of 500 notes in under 2 minutes.
- **Stability**: Zero crashes related to native binary loading on supported macOS versions.
- **Privacy**: 0 bytes of note data sent to external servers.

---
Copyright © 2026 **Five Labs**.
