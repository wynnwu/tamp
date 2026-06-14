// PoC: drag video files onto the panel to compress them with the default
// preset. Uses Tauri's native webview drag-drop (gives real file paths).
import { getCurrentWebview } from "@tauri-apps/api/webview";
import { enqueue, type Settings } from "./ipc";
import { showToast } from "./toast";

const VIDEO_EXTS = new Set(["mov", "mp4", "m4v", "webm", "mkv", "avi"]);

function isVideo(path: string): boolean {
  const ext = path.split(".").pop()?.toLowerCase() ?? "";
  return VIDEO_EXTS.has(ext);
}

/** Wires the drop overlay + handler. `getSettings` yields the live settings so
 *  the drop always uses the current default preset. */
export function initDragDrop(getSettings: () => Settings | null): void {
  const overlay = document.createElement("div");
  overlay.className = "drop-overlay";
  overlay.hidden = true;
  overlay.innerHTML =
    `<div class="drop-inner"><div class="drop-arrow">⬇</div>` +
    `<div class="drop-big">Drop videos to compress</div>` +
    `<div class="drop-small">with your default preset</div></div>`;
  document.body.appendChild(overlay);

  void getCurrentWebview().onDragDropEvent((event) => {
    const p = event.payload;
    if (p.type === "enter" || p.type === "over") {
      overlay.hidden = false;
    } else if (p.type === "leave") {
      overlay.hidden = true;
    } else if (p.type === "drop") {
      overlay.hidden = true;
      void handleDrop(p.paths, getSettings());
    }
  });
}

async function handleDrop(
  paths: string[],
  settings: Settings | null,
): Promise<void> {
  const vids = paths.filter(isVideo);
  if (!vids.length) {
    showToast("No video files in that drop");
    return;
  }
  const presetId = settings?.defaultPresetId;
  if (!presetId) {
    showToast("Set a default preset first");
    return;
  }
  let ok = 0;
  for (const path of vids) {
    try {
      await enqueue(path, presetId);
      ok += 1;
    } catch (e) {
      showToast(String(e));
    }
  }
  if (ok) {
    showToast(`Compressing ${ok} file${ok > 1 ? "s" : ""} with the default preset…`);
  }
}
