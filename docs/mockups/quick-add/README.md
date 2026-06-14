# Quick-add: drag & drop + compressing videos outside watched folders

## Problem

tamp today only shows videos from **watched folders** (Desktop, `Videos\Screen
Recordings`, …). To compress a one-off file somewhere else — a download, an
export, something a colleague sent — there's no fast path. This explores ways
to get **any** video into tamp quickly, with **drag & drop** as the headline.

Across all of these, a dropped/added file is a *transient* item: it's compressed
to a chosen preset, the output lands next to the source (same as recordings),
and it doesn't get added to the permanent watched-folder list.

## The five approaches

| # | Approach | Speed | Reach | Effort to build |
|---|----------|-------|-------|-----------------|
| 1 | **Drag-over drop zone** | ★★★ | files anywhere | Low–med |
| 2 | **"Added" staging section** | ★★ | (companion to 1/3/4) | Low |
| 3 | **"Add file…" picker** | ★★ | files anywhere | Low |
| 4 | **Drop onto the tray icon** | ★★★ | files anywhere | High / uncertain |
| 5 | **"Compress with tamp" OS menu** | ★★★ | files anywhere, app closed | High |

### 1 — Drag-over drop zone *(core)*
Drag a video over the panel → the surface becomes a drop target; drop = compress
with ★ default, ⌥/Alt-drop = choose a preset.
![](screenshots/quickadd-1-drop-overlay.png)

### 2 — "Added" staging section
Dropped/added files appear in their own group above the recordings, showing
their real path, and clear once compressed.
![](screenshots/quickadd-2-dropped-staging.png)

### 3 — "Add file…" picker
A `＋ Add file…` button by the filter opens the native multi-select picker — the
non-draggy fallback.
![](screenshots/quickadd-3-add-file-button.png)

### 4 — Drop onto the tray icon
Drag a file onto tamp's tray/menu-bar icon → compress with the default, panel
never opens.
![](screenshots/quickadd-4-tray-drop.png)

### 5 — "Compress with tamp" in the OS menu
Right-click a video in Explorer/Finder → Compress with tamp ▸ preset. Fastest of
all; works with tamp closed.
![](screenshots/quickadd-5-os-context-menu.png)

## Suggested shape

A good v1 is **1 + 2 + 3 together**: the drop zone is the headline, the staging
section is where dropped/picked files live, and the picker is the discoverable
fallback. They share one mechanism (a transient "added files" list) and are all
in-app, so no OS-integration work. #4 and #5 are higher-payoff but need
platform plumbing — good as fast-follows once the in-app flow exists.

## Implementation notes / feasibility

- **Drag & drop (1):** Tauri v2 exposes webview drag-drop (`onDragDropEvent`)
  giving the dropped file paths. We validate extensions against the existing
  `VIDEO_EXTS`, then route into the same `enqueue`/`custom_convert` path. The
  asset-protocol scope must be widened to the dropped file's directory so the
  thumbnail/preview can load.
- **Added list (2) / picker (3):** the picker uses the dialog plugin already in
  the project. Both feed a transient in-memory list the frontend renders above
  the scanned recordings; nothing touches `watched_folders`.
- **Output location for external files:** next to the source (today's
  behavior). Needs write permission there — surface a clear error if the source
  dir is read-only.
- **Tray drop (4):** Tauri's tray doesn't expose file-drop uniformly across
  macOS/Windows/Linux — **confirm feasibility before committing.** May need
  native code per OS or may not be achievable cleanly.
- **OS menu (5):** Windows → a shell context-menu registry entry; macOS → a
  Services / Quick Action (Automator/AppIntents) item. Both invoke tamp with the
  file path as an argument; the single-instance plugin already forwards args to
  the running instance (see `lib.rs`), so wiring the handler is the main work.
