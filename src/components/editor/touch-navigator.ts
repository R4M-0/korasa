import type { Point } from "@/lib/editor/geometry";
import { zoomAt } from "@/lib/editor/layout";
import { editor, useEditorStore } from "@/stores/editor-store";

const TAP_SLOP = 8;

/**
 * Finger navigation for stylus users: one finger moves the desk, two fingers
 * move and zoom it. Runs beside the pen's gestures and never touches the scene.
 */
export function createTouchNavigator() {
  const fingers = new Map<number, Point>();
  let listeners: AbortController | null = null;
  /** Top-left corner of the canvas on screen. */
  let origin: Point = { x: 0, y: 0 };
  let travel = 0;
  let multi = false;

  const stop = () => {
    fingers.clear();
    listeners?.abort();
    listeners = null;
  };

  /** Midpoint of (up to) the first two fingers and the distance between them. */
  const frame = () => {
    const [a, b = a] = [...fingers.values()];
    return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, spread: Math.hypot(a.x - b.x, a.y - b.y) };
  };

  const onMove = (e: PointerEvent) => {
    if (!fingers.has(e.pointerId)) return;
    const before = frame();
    fingers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const after = frame();
    const dx = after.x - before.x;
    const dy = after.y - before.y;
    travel += Math.hypot(dx, dy);
    let view = useEditorStore.getState().viewport;
    if (fingers.size > 1 && before.spread > 0 && after.spread > 0) {
      view = zoomAt(view, after.spread / before.spread, before.x - origin.x, before.y - origin.y);
    }
    editor.setViewport({ ...view, panX: view.panX + dx, panY: view.panY + dy });
  };

  const onEnd = (e: PointerEvent) => {
    if (!fingers.delete(e.pointerId) || fingers.size) return;
    // A plain tap outside the text being edited finishes the edit.
    if (e.type === "pointerup" && !multi && travel < TAP_SLOP) editor.stopEditing();
    stop();
  };

  return {
    down(e: { pointerId: number; clientX: number; clientY: number }, canvas: DOMRect) {
      if (!fingers.size) {
        origin = { x: canvas.left, y: canvas.top };
        travel = 0;
        multi = false;
        listeners = new AbortController();
        const { signal } = listeners;
        window.addEventListener("pointermove", onMove, { signal });
        window.addEventListener("pointerup", onEnd, { signal });
        window.addEventListener("pointercancel", onEnd, { signal });
      } else {
        multi = true;
      }
      fingers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    },
    stop,
  };
}
