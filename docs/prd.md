# AutoLink for Obsidian — Product Requirements Document

**Version 1.0 | January 26, 2026 | Five Labs**

---

## 1. Executive Summary

AutoLink is a privacy-first, fully local Obsidian plugin that automatically suggests meaningful connections between notes in a user's vault. Unlike existing solutions that surface many weak connections, AutoLink focuses on **high-precision linking** (>90% confidence threshold) with **relationship type classification** (supports, contradicts, extends). The system runs entirely on-device with no cloud dependencies, using optimized local embedding models to maintain a minimal footprint.

### Key Differentiators

| Attribute | AutoLink Approach |
|-----------|-------------------|
| Privacy | 100% local processing. No data ever leaves the machine. |
| Precision | Only surfaces links with >90% confidence. Quality over quantity. |
| Intelligence | Classifies relationship types: supports, contradicts, extends. |
| Footprint | Smallest possible package using quantized micro-models. |
| UX | Inline autocomplete + sidebar review panel. Non-intrusive. |

---

## 2. Problem Statement

### 2.1 The Knowledge Fragmentation Problem

Knowledge workers accumulate notes over time, but the connections between ideas remain locked in their heads. Manual linking is tedious and inconsistent. As vaults grow, users face diminishing returns: the more notes they have, the harder it becomes to find and connect relevant information.

### 2.2 Current Solutions Fall Short

- **Smart Connections**: Good semantic search, but surfaces too many weak connections. Users face analysis paralysis.
- **Virtual Linker**: Only matches exact note titles/aliases. Misses semantic relationships entirely.
- **AI Tagger Universe**: Focuses on tags, not connections. Requires cloud API.
- **All existing tools**: Treat all connections as equivalent. A note that contradicts another and one that supports it appear the same.

### 2.3 The Opportunity

Build an auto-linking system that thinks like a researcher: highly selective, relationship-aware, and completely private. The goal is not to find every possible connection, but to surface the *right* connections at the *right* time.

---

## 3. Product Vision

> *"Make every note a first-class citizen in a living knowledge graph, where connections are discovered, not remembered."*

### 3.1 Design Principles

1. **Privacy is non-negotiable.** Everything runs locally. No telemetry, no cloud APIs, no data collection.
2. **Precision over recall.** One excellent suggestion is worth more than ten mediocre ones.
3. **Context is king.** Understand not just similarity, but the nature of the relationship.
4. **Stay out of the way.** Suggestions should feel like serendipity, not interruption.
5. **Small footprint.** Respect the user's system resources. Run light, run fast.

---

## 4. Target Users

### 4.1 Primary Persona: The Knowledge Builder

- **Profile**: Researcher, writer, student, or professional maintaining a personal knowledge base
- **Vault Size**: 200-2000 notes (small to medium)
- **Behavior**: Takes atomic notes, values Zettelkasten principles, wants connections to emerge organically
- **Pain Point**: Spends 20-30 minutes per note finding and creating links manually
- **Privacy Stance**: Will not use any tool that sends notes to the cloud

### 4.2 Anti-Personas (Not Building For)

- Users with 10,000+ notes requiring enterprise-grade indexing
- Users who want AI to write their notes for them
- Users who prefer folder-based organization over linking

---

## 5. Core Features

### 5.1 Semantic Link Suggestions

The core engine that identifies semantically related notes based on meaning, not keywords.

| Aspect | Specification |
|--------|---------------|
| Trigger | User opens a note OR types `[[` |
| Input | Current note content (full text or selected paragraph) |
| Output | Ranked list of related notes with confidence scores |
| Threshold | Only show suggestions with >90% confidence |
| Embedding Model | bge-micro-v2 (quantized, ~20MB) or all-MiniLM-L6-v2 |

### 5.2 Relationship Type Classification

Goes beyond similarity to classify the nature of connections.

| Relationship | Definition | Visual Indicator |
|--------------|------------|------------------|
| Supports | Note B provides evidence or elaboration for Note A | Green link indicator |
| Contradicts | Note B presents opposing or conflicting information | Red link indicator |
| Extends | Note B builds upon or continues the ideas in Note A | Blue link indicator |
| Related | Notes share topic/theme but relationship unclear | Gray link indicator |

*Implementation note: Phase 1 uses heuristic classification based on linguistic markers (e.g., "however", "therefore", "building on"). Phase 2 may introduce a small classifier model.*

### 5.3 Inline Autocomplete

Contextual suggestions that appear as the user types.

- **Trigger**: User types `[[` to begin a link
- **Behavior**: Show dropdown with semantically relevant notes (not just title matches)
- **Context-awareness**: Suggestions weighted by surrounding paragraph content
- **Keyboard navigation**: Arrow keys to select, Tab/Enter to insert
- **Graceful fallback**: If no semantic matches >90%, fall back to title search

### 5.4 Sidebar Review Panel

A dedicated view for reviewing and acting on missed connections.

- **Trigger**: User clicks AutoLink icon in ribbon OR uses command palette
- **Content**: List of suggested connections for current note, grouped by relationship type
- **Actions per suggestion**: Accept (inserts link), Dismiss (hides forever), Snooze (hide for session)
- **Preview**: Hover to see relevant excerpt from target note
- **Statistics**: Show confidence score and relationship type for each suggestion

### 5.5 Background Indexing

Efficient vault-wide embedding generation and maintenance.

- **Initial index**: On first run, process all notes (progress indicator shown)
- **Incremental updates**: Only re-embed modified notes
- **Storage**: SQLite database with vector extension (sqlite-vec or similar)
- **Resource management**: Indexing runs in background worker, throttled to avoid UI lag
- **Exclusions**: User can configure folders/files to exclude from indexing

---

## 6. Technical Architecture

### 6.1 System Overview

AutoLink is built as a native Obsidian plugin using TypeScript, with a local embedding engine and SQLite storage.

#### Component Stack

| Layer | Technology | Purpose |
|-------|------------|---------|
| Plugin Framework | Obsidian Plugin API + TypeScript | UI integration, event hooks |
| Embedding Engine | ONNX Runtime (Web) | Run quantized models in browser/Electron |
| Embedding Model | bge-micro-v2 (INT8 quantized) | ~20MB, 384-dim embeddings |
| Vector Storage | SQLite + sqlite-vec | Local vector similarity search |
| Classification | Rule-based (Phase 1) | Relationship type detection |

### 6.2 Data Flow

1. **Note Created/Modified**: File watcher detects change
2. **Text Extraction**: Parse markdown, extract plain text (strip frontmatter, code blocks optional)
3. **Chunking**: Split into paragraphs/sections (preserve heading context)
4. **Embedding**: Generate vector for each chunk via ONNX model
5. **Storage**: Upsert embeddings into SQLite with note metadata
6. **Query**: On user action, find k-nearest neighbors with cosine similarity
7. **Classification**: Analyze text pairs to determine relationship type
8. **Presentation**: Surface results above threshold in UI

### 6.3 Embedding Strategy

To optimize for quality while maintaining small footprint:

- **Model choice**: bge-micro-v2 provides best size/quality tradeoff for English text (~20MB quantized)
- **Chunking strategy**: Paragraph-level with heading prefixes (e.g., "Research Methods: The study used...")
- **Document embedding**: Mean pooling of chunk embeddings, weighted by chunk length
- **Similarity metric**: Cosine similarity with 0.90 threshold for suggestions

### 6.4 Relationship Classification (Phase 1: Heuristics)

Initial approach uses linguistic markers to classify relationships:

| Type | Markers (examples) |
|------|-------------------|
| Supports | "confirms", "validates", "evidence for", "as shown in", "consistent with" |
| Contradicts | "however", "contrary to", "disputes", "challenges", "in contrast" |
| Extends | "building on", "furthermore", "expanding upon", "taking this further" |

**Algorithm**: For note pair (A, B), scan B's text for markers. If found near a reference to concepts in A, classify accordingly. Default to "Related" if no markers detected.

### 6.5 Storage Schema

SQLite database (`autolink.db`) stored in `.obsidian/plugins/autolink/`:

```sql
-- Notes table
CREATE TABLE notes (
  id INTEGER PRIMARY KEY,
  path TEXT UNIQUE NOT NULL,
  hash TEXT NOT NULL,
  updated_at INTEGER NOT NULL,
  embedding BLOB
);

-- Chunks table (for paragraph-level matching)
CREATE TABLE chunks (
  id INTEGER PRIMARY KEY,
  note_id INTEGER NOT NULL,
  text TEXT NOT NULL,
  heading TEXT,
  embedding BLOB,
  FOREIGN KEY (note_id) REFERENCES notes(id) ON DELETE CASCADE
);

-- Dismissed suggestions (user feedback)
CREATE TABLE dismissed (
  source_id INTEGER NOT NULL,
  target_id INTEGER NOT NULL,
  dismissed_at INTEGER NOT NULL,
  PRIMARY KEY (source_id, target_id)
);

-- Index for fast vector queries (sqlite-vec handles this)
```

### 6.6 Directory Structure

```
autolink/
├── src/
│   ├── main.ts                 # Plugin entry point
│   ├── settings.ts             # Settings tab
│   ├── indexer/
│   │   ├── IndexManager.ts     # Orchestrates indexing
│   │   ├── TextExtractor.ts    # Markdown → plain text
│   │   ├── Chunker.ts          # Split into paragraphs
│   │   └── EmbeddingEngine.ts  # ONNX model wrapper
│   ├── storage/
│   │   ├── Database.ts         # SQLite wrapper
│   │   └── VectorStore.ts      # Vector similarity queries
│   ├── classifier/
│   │   └── RelationshipClassifier.ts  # Heuristic classification
│   ├── ui/
│   │   ├── AutocompleteProvider.ts    # Inline suggestions
│   │   ├── SidebarView.ts             # Review panel
│   │   └── components/
│   │       ├── SuggestionItem.tsx
│   │       └── PreviewPopover.tsx
│   └── utils/
│       ├── similarity.ts       # Cosine similarity
│       └── debounce.ts
├── models/
│   └── bge-micro-v2.onnx       # Quantized embedding model
├── manifest.json
├── package.json
└── tsconfig.json
```

---

## 7. User Experience Flows

### 7.1 First-Time Setup

1. User installs plugin from Community Plugins
2. Welcome modal explains what AutoLink does and privacy guarantees
3. Background indexing begins with progress indicator in status bar
4. Indexing completes (typically 1-3 minutes for 500 notes)
5. Success notification: "AutoLink is ready. Open any note to see suggestions."

### 7.2 Inline Autocomplete Flow

1. User is writing in a note about "neural network optimization"
2. User types `[[` to create a link
3. AutoLink analyzes surrounding context (current paragraph)
4. Dropdown appears with suggestions ranked by relevance:
   - "Gradient Descent Methods" (98% - Extends)
   - "Backpropagation Fundamentals" (94% - Supports)
   - "Adam vs SGD Comparison" (91% - Related)
5. User presses Down Arrow to select, Enter to insert
6. Link inserted: `[[Gradient Descent Methods]]`

### 7.3 Sidebar Review Flow

1. User opens the AutoLink sidebar (ribbon icon or command palette)
2. Sidebar shows "Suggested Connections for: [Current Note Title]"
3. Suggestions grouped by relationship type with colored indicators
4. User hovers over a suggestion to see preview excerpt
5. User clicks "Accept" — link is inserted at cursor or end of note
6. User clicks "Dismiss" on irrelevant suggestion — it won't appear again
7. Sidebar updates to show remaining suggestions

---

## 8. Implementation Phases

### Phase 1: Foundation (Weeks 1-2)

**Goal**: Minimal viable auto-linking with inline autocomplete

- [ ] Set up Obsidian plugin scaffold with TypeScript
- [ ] Integrate ONNX Runtime Web for local inference
- [ ] Implement SQLite storage with vector similarity (sqlite-vec or sql.js with custom similarity)
- [ ] Build background indexer with progress reporting
- [ ] Create basic inline autocomplete UI (hook into Obsidian's EditorSuggest)
- [ ] Implement file watcher for incremental updates

**Deliverable**: Working plugin that suggests semantically similar notes on `[[` trigger

### Phase 2: Intelligence (Weeks 3-4)

**Goal**: Add relationship classification and sidebar panel

- [ ] Implement heuristic relationship classifier
- [ ] Add visual indicators for relationship types (colored dots/icons)
- [ ] Build sidebar review panel with Accept/Dismiss/Snooze actions
- [ ] Implement dismissed suggestions persistence
- [ ] Add hover preview for suggestions (Obsidian's HoverPopover)
- [ ] Settings: configurable threshold, excluded folders

**Deliverable**: Full feature set with relationship-aware suggestions

### Phase 3: Polish (Week 5)

**Goal**: Production readiness

- [ ] Performance optimization (lazy loading, debouncing, worker threads)
- [ ] Settings panel UI (threshold slider, exclusions list, UI preferences)
- [ ] Error handling and edge cases (empty notes, very long notes, special characters)
- [ ] Documentation and README
- [ ] GitHub repository setup with MIT license
- [ ] Test on macOS (primary target)

**Deliverable**: Publicly released v1.0 on GitHub

---

## 9. Success Metrics

### 9.1 Quality Metrics

| Metric | Target | Measurement |
|--------|--------|-------------|
| Suggestion acceptance rate | >60% | Accepts / (Accepts + Dismisses) |
| Relationship classification accuracy | >75% | Manual review sample |
| False positive rate | <10% | Dismisses / Total shown |

### 9.2 Performance Metrics

| Metric | Target | Condition |
|--------|--------|-----------|
| Initial indexing time | <3 minutes | 500 notes |
| Suggestion latency | <200ms | After `[[` trigger |
| Memory footprint | <100MB | During active use |
| Database size | <50MB | 500 notes indexed |

### 9.3 Adoption Metrics (Post-Launch)

- GitHub stars: 100 in first month
- Active installations: 500 in first 3 months
- Community feedback: Net positive sentiment on Reddit/Discord

---

## 10. Risks and Mitigations

| Risk | Impact | Mitigation |
|------|--------|------------|
| ONNX model too slow on older hardware | High | Offer "lite" mode with simpler TF-IDF fallback |
| 90% threshold too strict, few suggestions | Medium | User-configurable threshold in settings |
| Relationship classification inaccurate | Medium | Phase 1 heuristics, upgrade to ML in v2 |
| Large vaults exceed performance targets | Medium | Clear scope to <2000 notes, document limits |
| Obsidian API changes break plugin | Low | Follow Obsidian plugin best practices, test on beta |

---

## 11. Open Questions

1. **Chunk granularity**: Should we embed at paragraph, heading-section, or document level? Needs experimentation.
2. **Link insertion location**: When user accepts from sidebar, where exactly should link be inserted?
3. **Bi-directional suggestions**: If A→B is suggested, should we also suggest B→A?
4. **Mobile support**: ONNX Runtime Web works on mobile Obsidian — worth supporting in v1?
5. **Batch review mode**: Should there be a vault-wide "review all missed connections" feature?

---

## 12. Appendix

### 12.1 Competitive Landscape

| Feature | AutoLink | Smart Connections | Virtual Linker | AI Tagger |
|---------|----------|-------------------|----------------|-----------|
| Fully local | ✓ | ✓ (default) | ✓ | ✗ |
| Semantic matching | ✓ | ✓ | ✗ | ✓ |
| Relationship types | ✓ | ✗ | ✗ | ✗ |
| High precision mode | ✓ | ✗ | N/A | ✗ |
| Inline autocomplete | ✓ | ✗ | ✓ | ✗ |
| Small footprint | ✓ (~25MB) | ~50MB | ✓ | N/A (API) |

### 12.2 Technology References

- **ONNX Runtime Web**: https://onnxruntime.ai/docs/get-started/with-javascript.html
- **bge-micro-v2 model**: https://huggingface.co/TaylorAI/bge-micro-v2
- **sqlite-vec**: https://github.com/asg017/sqlite-vec
- **sql.js (fallback)**: https://github.com/sql-js/sql.js
- **Obsidian Plugin API**: https://docs.obsidian.md/Plugins/Getting+started
- **Zettelkasten Method**: https://zettelkasten.de/overview/

### 12.3 Model Options (Evaluated)

| Model | Size (Quantized) | Dimensions | Quality | Notes |
|-------|------------------|------------|---------|-------|
| bge-micro-v2 | ~20MB | 384 | Good | **Recommended** — best size/quality |
| all-MiniLM-L6-v2 | ~25MB | 384 | Good | Alternative, slightly larger |
| bge-small-en-v1.5 | ~50MB | 384 | Better | If user has resources |
| nomic-embed-text-v1 | ~130MB | 768 | Best | Too large for our goals |

---

## 13. Getting Started (For Development)

```bash
# Clone and setup
git clone https://github.com/fivelabs/autolink.git
cd autolink
npm install

# Development
npm run dev

# Build for production
npm run build

# Copy to Obsidian vault for testing
cp -r dist/* /path/to/vault/.obsidian/plugins/autolink/
```

### Key Dependencies

```json
{
  "dependencies": {
    "onnxruntime-web": "^1.17.0",
    "sql.js": "^1.10.0"
  },
  "devDependencies": {
    "@types/node": "^20.0.0",
    "typescript": "^5.0.0",
    "obsidian": "^1.5.0",
    "esbuild": "^0.20.0"
  }
}
```

---

*End of Document*
