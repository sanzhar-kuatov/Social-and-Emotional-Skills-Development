import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Pointer-based drag & drop that works the same with mouse, touch, pen and interactive whiteboards.
 * - Drag a piece and release it over an element with data-drop-id.
 * - Or tap a piece to select it, then tap a target (click-to-place).
 */
export interface DragState {
  pieceId: string;
  x: number;
  y: number;
  /** size of the original card in screen pixels, so the ghost matches */
  w: number;
  h: number;
}

const DRAG_THRESHOLD = 8;

export function useDragDrop(onDrop: (pieceId: string, targetId: string | null) => void) {
  const [drag, setDrag] = useState<DragState | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [hoverTarget, setHoverTarget] = useState<string | null>(null);
  const start = useRef<{ id: string; x: number; y: number; w: number; h: number; dragging: boolean; pointerId: number } | null>(null);
  const onDropRef = useRef(onDrop);
  onDropRef.current = onDrop;

  const targetAt = (x: number, y: number): string | null => {
    for (const el of document.elementsFromPoint(x, y)) {
      const id = (el as HTMLElement).dataset?.dropId;
      if (id) return id;
    }
    return null;
  };

  const onPointerDown = useCallback((pieceId: string, e: React.PointerEvent) => {
    if (start.current) return; // ignore a second finger
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
    start.current = { id: pieceId, x: e.clientX, y: e.clientY, w: r.width, h: r.height, dragging: false, pointerId: e.pointerId };
  }, []);

  useEffect(() => {
    const move = (e: PointerEvent) => {
      const s = start.current;
      if (!s || e.pointerId !== s.pointerId) return;
      if (!s.dragging && Math.hypot(e.clientX - s.x, e.clientY - s.y) > DRAG_THRESHOLD) {
        s.dragging = true;
        setSelected(null);
      }
      if (s.dragging) {
        e.preventDefault();
        setDrag({ pieceId: s.id, x: e.clientX, y: e.clientY, w: s.w, h: s.h });
        setHoverTarget(targetAt(e.clientX, e.clientY));
      }
    };
    const up = (e: PointerEvent) => {
      const s = start.current;
      if (!s || e.pointerId !== s.pointerId) return;
      start.current = null;
      if (s.dragging) {
        const t = targetAt(e.clientX, e.clientY);
        setDrag(null);
        setHoverTarget(null);
        onDropRef.current(s.id, t);
      } else {
        // a tap: toggle selection
        setSelected((cur) => (cur === s.id ? null : s.id));
      }
    };
    const cancel = (e: PointerEvent) => {
      if (start.current && e.pointerId === start.current.pointerId) {
        start.current = null;
        setDrag(null);
        setHoverTarget(null);
      }
    };
    window.addEventListener('pointermove', move, { passive: false });
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', cancel);
    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', cancel);
    };
  }, []);

  /** Click-to-place: call when a target is tapped. */
  const placeSelected = useCallback(
    (targetId: string) => {
      if (!selected) return false;
      const id = selected;
      setSelected(null);
      onDropRef.current(id, targetId);
      return true;
    },
    [selected],
  );

  return { drag, selected, setSelected, hoverTarget, onPointerDown, placeSelected };
}
