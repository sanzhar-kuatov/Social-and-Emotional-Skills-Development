type FsDoc = Document & { webkitFullscreenElement?: Element; webkitExitFullscreen?: () => void };
type FsEl = HTMLElement & { webkitRequestFullscreen?: () => void };

export function toggleFullscreen() {
  const d = document as FsDoc;
  const el = document.documentElement as FsEl;
  if (document.fullscreenElement || d.webkitFullscreenElement) {
    if (document.exitFullscreen) document.exitFullscreen().catch(() => undefined);
    else d.webkitExitFullscreen?.();
  } else if (el.requestFullscreen) {
    el.requestFullscreen().catch(() => undefined);
  } else {
    el.webkitRequestFullscreen?.();
  }
}
