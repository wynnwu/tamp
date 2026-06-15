# Converted tab — grouping multi-part conversions into a tree

## Problem

A **split** conversion (preset split mode on) writes **one file per part** into a
`(tamped …)` folder — and the journal records **one entry per part**. So in the
Converted tab today, a 3-part conversion shows as **3 separate flat rows** that
look unrelated. They should be **grouped** so a multi-part conversion reads as a
single thing you can drill into.

Parts of one conversion share: the same source `inputPath`, the same
`presetHash`, and a common output folder (the `(tamped …)` dir). That's the
grouping key.

## The five approaches

| # | Approach | Per-part visibility | Vertical cost | Interaction |
|---|----------|--------------------|---------------|-------------|
| 1 | **Expandable tree** | on expand | low (collapsed) | click to expand |
| 2 | **Always-nested group** | always | high | none |
| 3 | **Inline “show parts”** | on toggle | low–med | per-row toggle |
| 4 | **Folder row** | none (open folder) | lowest | click opens folder |
| 5 | **Part pills** | always (compact) | low | click a pill |

### 1 — Expandable tree *(collapsible)*
Parent row + “N parts” badge + chevron; expands into indented child rows with
tree connectors. ![](screenshots/tree-1-expandable.png)

### 2 — Always-nested group
Parts always shown under a folder-style header with connector lines; most
scannable, costs space. ![](screenshots/tree-2-always-nested.png)

### 3 — Inline “show parts”
Normal row with whole-set actions and a “Show N parts ▸” toggle that reveals the
parts inline. ![](screenshots/tree-3-inline-expand.png)

### 4 — Folder row
One row with a folder icon + “N parts” badge representing the output folder; no
child rows, actions copy-all / open-folder. Most compact.
![](screenshots/tree-4-folder-row.png)

### 5 — Part pills
Header above a wrapping row of compact `1 · 24 MB` pills, one per part.
![](screenshots/tree-5-part-pills.png)

## Recommendation

**1 (Expandable tree)** is the most faithful to the “tree” ask and scales: the
list stays one-row-per-conversion by default, and a chevron drills into the
parts when you need them. **4 (Folder row)** is the lightest if per-part detail
is rarely needed (the folder + reveal is usually enough). The two compose well —
a folder-style collapsed parent (4) that expands into the tree (1).

## 6 — Enhanced tree (implementation target)

The chosen design (#1) with the additions discussed: a **thumbnail** per
conversion (timestamp names are otherwise hard to tell apart), a **▶ play**
button that opens the output in the default player (per part and per single
row), and a **hover-time tooltip** on the relative time showing two labelled
rows — **RECORDED** (the source) and **CONVERTED** (the output) — each with a
full date/time.

![](screenshots/tree-6-enhanced.png)
