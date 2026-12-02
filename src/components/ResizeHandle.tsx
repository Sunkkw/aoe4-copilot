import type { PointerEvent as ReactPointerEvent } from 'react';
import { ResizeGripIcon } from './ResourceIcons';

interface ResizeHandleProps {
  disabled?: boolean;
  onResizeDelta?: (width: number, height: number, done: boolean) => void;
}

export function ResizeHandle({ disabled, onResizeDelta }: ResizeHandleProps) {
  if (disabled) return null;

  const startDrag = (
    e: ReactPointerEvent<HTMLDivElement>,
    axis: 'both' | 'x' | 'y'
  ) => {
    e.preventDefault();
    e.stopPropagation();

    const handleEl = e.currentTarget;
    const pointerId = e.pointerId;
    try {
      handleEl.setPointerCapture(pointerId);
    } catch {
      // Ignore if pointer capture is unsupported
    }

    const startScreenX = e.screenX;
    const startScreenY = e.screenY;
    const startW = window.aoe4Overlay?.isElectron
      ? window.outerWidth || window.innerWidth
      : (handleEl.closest('[data-resizable-root]')?.getBoundingClientRect().width ?? 368);
    const startH = window.aoe4Overlay?.isElectron
      ? window.outerHeight || window.innerHeight
      : (handleEl.closest('[data-resizable-root]')?.getBoundingClientRect().height ?? 480);

    let rafId: number | null = null;
    let lastW = startW;
    let lastH = startH;

    const applySize = (w: number, h: number, done: boolean) => {
      lastW = Math.round(w);
      lastH = Math.round(h);
      if (window.aoe4Overlay?.isElectron) {
        void window.aoe4Overlay.setWindowSize(lastW, lastH);
      }
      onResizeDelta?.(lastW, lastH, done);
    };

    const onMove = (moveEvent: PointerEvent) => {
      const dx = axis === 'y' ? 0 : moveEvent.screenX - startScreenX;
      const dy = axis === 'x' ? 0 : moveEvent.screenY - startScreenY;
      const nextW = startW + dx;
      const nextH = startH + dy;

      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        applySize(nextW, nextH, false);
      });
    };

    const onUp = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      try {
        if (handleEl.hasPointerCapture(pointerId)) {
          handleEl.releasePointerCapture(pointerId);
        }
      } catch {
        // Ignore release errors
      }
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
      applySize(lastW, lastH, true);
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
  };

  return (
    <>
      {/* Subtle 5px right edge drag bar */}
      <div
        onPointerDown={(e) => startDrag(e, 'x')}
        title="拖拽调整宽度"
        className="no-drag absolute top-8 right-0 bottom-4 w-[5px] cursor-ew-resize z-30"
      />
      {/* Subtle 5px bottom edge drag bar */}
      <div
        onPointerDown={(e) => startDrag(e, 'y')}
        title="拖拽调整高度"
        className="no-drag absolute left-3 right-4 bottom-0 h-[5px] cursor-ns-resize z-30"
      />
      {/* Explicit antique brass bottom-right corner grip */}
      <div
        onPointerDown={(e) => startDrag(e, 'both')}
        title="按住拖拽调整悬浮窗大小"
        className="no-drag absolute right-[4px] bottom-[4px] w-4 h-4 cursor-nwse-resize z-40 flex items-end justify-end opacity-80 hover:opacity-100"
      >
        <ResizeGripIcon size={12} color="#c9a45c" />
      </div>
    </>
  );
}
