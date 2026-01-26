# AutoLink Architecture

AutoLink is designed to provide high-precision semantic linking while maintaining absolute data privacy and a minimal system footprint.

## 🏗 Core Philosophy

1.  **Privacy First**: No data ever leaves the user's machine. All processing is local.
2.  **Native Performance**: Leveraging native macOS components for heavy lifting (vector search).
3.  **Precision over Recall**: We prioritize the quality of a single link over the quantity of many weak ones.

## 🛠 Technology Choices

### 1. ONNX Runtime (Web)
We use **ONNX** to run our embedding models. 
- **Why**: It allows us to run highly optimized, quantized machine learning models directly within the Obsidian (Electron) environment without needing a heavy Python backend.
- **Model**: `bge-micro-v2.onnx` (quantized to ~17MB). It provides the best balance between semantic understanding and file size.

### 2. sqlite-vec
For vector similarity search, we use **sqlite-vec**.
- **Why**: Standard SQLite is great for metadata, but slow for comparing thousands of high-dimensional vectors. `sqlite-vec` is a native C extension that provides extremely fast "nearest neighbor" search.
- **Platform Lock**: This is why AutoLink is currently **macOS-only**. We ship pre-compiled binaries (`vec0.dylib`) for both Apple Silicon (arm64) and Intel (x64).

## 🔒 Data Safety & Privacy

- **Local Storage**: All embeddings and note metadata are stored in a local SQLite database at `.obsidian/plugins/autolink/data/autolink.db`.
- **No Telemetry**: We do not track usage, note content, or performance metrics.
- **Data Integrity**: We use SQLite's robust transaction system to ensure your vault metadata is never corrupted.

## 📂 File Structure Mapping

```text
autolink/
├── src/
│   ├── main.ts          # Entry point & Obsidian event hooks
│   ├── indexer/         # Text extraction & ONNX embedding logic
│   ├── storage/         # SQLite & sqlite-vec interaction
│   ├── ui/              # React-based sidebar and autocomplete
│   └── classifier/      # Heuristic relationship logic (Supports/Contradicts)
├── models/
│   └── bge-micro-v2.onnx # The "brain" - quantized ML model (~17MB)
└── native/
    └── sqlite-vec/      # Pre-compiled native binaries (.dylib)
        ├── darwin-arm64/
        └── darwin-x64/
```

## ⚡️ Performance Targets

- **Indexing**: < 1 second per 10 notes on modern hardware.
- **Query Latency**: < 100ms for a vault of 2,000 notes.
- **Bundle Size**: < 30MB total (including model and native binaries).

---
Copyright © 2026 **Five Labs**.
