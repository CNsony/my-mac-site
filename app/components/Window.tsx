"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";

export type WindowProps = {
  id: string;
  title: string;
  initialX?: number;
  initialY?: number;
  z: number;
  onClose: (id: string) => void;
  onFocus: (id: string) => void;
  onMove?: (id: string, x: number, y: number) => void;
  children: React.ReactNode;
};

export default function Window({
  id,
  title,
  initialX = 80,
  initialY = 80,
  z,
  onClose,
  onFocus,
  onMove,
  children,
}: WindowProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [position, setPosition] = useState({ x: initialX, y: initialY });
  const draggingRef = useRef<{ startX: number; startY: number; origX: number; origY: number } | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const onPointerDown = (e: PointerEvent) => {
      if (!(e.target instanceof Element)) return;
      const isOnTitlebar = (e.target as Element).closest("[data-titlebar]");
      if (!isOnTitlebar) return;
      (e.target as Element).setPointerCapture?.(e.pointerId);
      draggingRef.current = { startX: e.clientX, startY: e.clientY, origX: position.x, origY: position.y };
      onFocus(id);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!draggingRef.current) return;
      const dx = e.clientX - draggingRef.current.startX;
      const dy = e.clientY - draggingRef.current.startY;
      const nextX = draggingRef.current.origX + dx;
      const nextY = draggingRef.current.origY + dy;
      setPosition({ x: nextX, y: nextY });
      onMove?.(id, nextX, nextY);
    };

    const onPointerUp = (_e: PointerEvent) => {
      draggingRef.current = null;
    };

    el.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    return () => {
      el.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
    };
  }, [id, onFocus, onMove, position.x, position.y]);

  const style = useMemo<React.CSSProperties>(() => ({
    transform: `translate(${position.x}px, ${position.y}px)`,
    zIndex: z,
  }), [position.x, position.y, z]);

  const handleFocus = useCallback(() => onFocus(id), [id, onFocus]);

  return (
    <div ref={ref} style={style} className="fixed top-0 left-0 select-none">
      <div className="w-[640px] max-w-[90vw] rounded-xl border border-black/10 dark:border-white/10 bg-white/90 dark:bg-black/60 backdrop-blur shadow-2xl">
        <div data-titlebar onMouseDown={handleFocus} className="h-10 flex items-center justify-between px-3 rounded-t-xl bg-linear-to-b from-white/70 to-white/40 dark:from-white/10 dark:to-white/5">
          <div className="flex items-center gap-2">
            <button aria-label="Close" onClick={() => onClose(id)} className="size-3 rounded-full bg-red-500/80 hover:bg-red-500" />
            <div className="size-3 rounded-full bg-yellow-500/70" />
            <div className="size-3 rounded-full bg-green-500/70" />
          </div>
          <div className="text-sm font-medium text-black/80 dark:text-white/80">{title}</div>
          <div className="w-16" />
        </div>
        <div className="p-4 text-sm text-black/80 dark:text-white/80">
          {children}
        </div>
      </div>
    </div>
  );
}


