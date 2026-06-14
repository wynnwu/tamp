# External videos & conversion history — mockups

## Problem

When you drag in (or right-click) a video **outside your watched folders**, tamp
should show it so you know the conversion ran and succeeded — but it must **not**
appear in the **Videos** tab as a normal recording, or you'd think that file
lives in your watched folders. So we need to separate **videos-to-convert** and
**converted videos** from the watched-folder recordings — probably with some
notion of history.

Five ways to do it, below. All keep the **Videos / Recordings** list as
*watched-folder sources only*.

| # | Approach | Separation | History | Footprint |
|---|----------|-----------|---------|-----------|
| 1 | **Separate "Converted" tab** | Strong (own tab) | Durable (last 50) | A 3rd tab |
| 2 | **"Added" section, auto-clears** | Clear (labelled group) | Transient | Inline, tiny |
| 3 | **Bottom activity drawer** | Total (off-list) | Ephemeral | Overlay |
| 4 | **"Recently compressed" pinned section** | Clear (distinct group) | Short (24h) | Always-ish visible |
| 5 | **Segmented filter (Recordings/Added/Converted)** | Strong (separate view) | Durable | Compact, modal |

### 1 — Separate "Converted" tab (history)
A third tab. Videos stays pure recordings; every conversion (watched + external)
lands in Converted as a durable history with source→output, sizes, copy/reveal.
![](screenshots/ext-1-converted-tab.png)

### 2 — "Added" section that auto-clears
One Videos tab; dropped externals sit in an "Added · outside your folders" group
(accent border, real path), show a ✓ compressed state for ~a minute, then clear.
![](screenshots/ext-2-added-section.png)

### 3 — Bottom activity drawer
The list stays pure recordings; a "Conversions" drawer slides up showing running
+ just-finished items from any source, then auto-dismisses.
![](screenshots/ext-3-activity-drawer.png)

### 4 — "Recently compressed" pinned section
A collapsible, output-styled group pinned atop the Videos tab (before→after,
copy/reveal), a short rolling history; Recordings below.
![](screenshots/ext-4-recently-compressed.png)

### 5 — Segmented filter inside Videos
One tab, three views — Recordings (default) / Added / Converted — via a
segmented switch; externals and outputs never clutter the default view.
![](screenshots/ext-5-segmented-filter.png)

## A note on the underlying model

tamp already keeps a **conversion journal** (`src-tauri/src/journal.rs`) recording
each output's provenance — so a "Converted/history" view (1, 4, 5) has a real data
source already; it would just need surfacing. The transient options (2, 3) can be
driven purely from live job state without persistence.

## Trade-off summary

- **Want a durable record** ("what did I compress, where's the output?") → **1**,
  **4**, or **5**.
- **Want the lightest touch**, just enough to confirm success → **2** or **3**.
- **Strongest "this isn't a recording" signal** → **1** or **3** (fully off the
  recordings list).
