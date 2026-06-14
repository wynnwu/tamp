# PoC findings — ways to integrate tamp for fast video compression

Three integration paths were built and tested on a Windows 11 ARM64 machine
(dev build). Goal: compress videos that aren't in a watched folder, fast.

## What was built

| Path | Code | Status |
|------|------|--------|
| **Explorer "Compress with tamp"** (right-click) | `scripts/windows-context-menu.ps1` + arg handling in `lib.rs` | ✅ **Proven on-device** |
| **CLI / arg handling** (`tamp <file>`) | `compress_file_args` in `lib.rs` (single-instance + first launch) | ✅ **Proven on-device** |
| **Drag & drop onto the panel** | `src/lib/dragdrop.ts` (`onDragDropEvent`) + overlay CSS | ✅ Built & wired; backend proven; OS gesture pending a manual drag |

All three funnel into the same backend: enqueue an arbitrary path with the
default preset → tamp compresses it and writes the output next to the source
(and copies it to the clipboard).

## Evidence

**Explorer context menu / CLI (proven).** Running `tamp.exe
"C:\Users\…\Documents\poc-clip.mp4"` (an external, non-watched file) — exactly
what the registered menu entry invokes — produced:

```
job …: done — …\Documents\poc-clip.mp4
        -> …\Documents\poc-clip (tamped Discord 10MB 9ca1).mp4 (8,164,521 bytes, target 10 MB)
copied …\poc-clip (tamped Discord 10MB 9ca1).mp4 to clipboard
```

The single-instance plugin forwards the path to the running app, so a second
launch from the menu never opens a duplicate window. The registry entry was
verified for all six video extensions:
`HKCU\…\SystemFileAssociations\.mp4\shell\tamp.compress\command =
"…\tamp.exe" "%1"`. On Windows 11 the entry appears under **"Show more
options"** (the classic menu); reaching the *main* Win11 menu would need a
packaged `IExplorerCommand` handler (follow-up).

**Drag & drop (built, backend proven, gesture pending).** The frontend wires
Tauri's native `onDragDropEvent` (which delivers real file paths) to a drop
overlay and the same `enqueue(path, defaultPreset)` call the proven path above
uses. It compiles and is registered. The literal Explorer→panel drag **gesture**
couldn't be reproduced via synthetic mouse input (Explorer's OLE drag-source
ignores injected input — a well-known automation limitation), so it needs a
2-second manual drag to confirm visually. The two known risks for the *shipped*
build are independent of the gesture: (1) on Windows the panel auto-hides on
blur, so dragging a file in needs a "pin"/smart-hide (see
`docs/mockups/quick-add`), and (2) the asset-protocol scope must allow the
dropped file's folder for its thumbnail/preview.

## Recommended integration to ship

1. **Explorer "Compress with tamp ▸ <preset>"** — highest payoff, proven here.
   v1 = single "Compress with tamp" (default preset); add a per-preset submenu
   next (registry `SubCommands`). Register it from the NSIS installer
   (per-user, no admin).
2. **Drag & drop onto the panel** — pair it with a **pin** or **smart-hide**
   (don't hide while the mouse button is held) so the panel survives the trip
   to Explorer and back, plus an **"Add file…"** picker as the no-drag
   fallback.

macOS equivalents (not tested here — needs a Mac): a **Services / Quick Action**
for the right-click path; drag & drop and the picker are identical via the same
Tauri APIs.
