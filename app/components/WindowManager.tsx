"use client";

import React, { useCallback, useMemo, useState } from "react";
import Window from "../components/Window";

export type WindowInstance = {
  id: string;
  appId: string;
  title: string;
  x: number;
  y: number;
  z: number;
  content: React.ReactNode;
};

type OpenRequest = {
  appId: string;
  title: string;
  content: React.ReactNode;
};

export default function WindowManager() {
  const [windows, setWindows] = useState<WindowInstance[]>([]);
  const topZ = useMemo(() => windows.reduce((m, w) => Math.max(m, w.z), 10), [windows]);

  const focus = useCallback((id: string) => {
    setWindows(ws => ws.map(w => (w.id === id ? { ...w, z: Math.max(topZ + 1, w.z + 1) } : w)));
  }, [topZ]);

  const close = useCallback((id: string) => {
    setWindows(ws => ws.filter(w => w.id !== id));
  }, []);

  const move = useCallback((id: string, x: number, y: number) => {
    setWindows(ws => ws.map(w => (w.id === id ? { ...w, x, y } : w)));
  }, []);

  const open = useCallback(({ appId, title, content }: OpenRequest) => {
    setWindows(ws => {
      const id = `${appId}-${Date.now()}`;
      const next: WindowInstance = { id, appId, title, x: 80 + ws.length * 24, y: 80 + ws.length * 24, z: topZ + 1, content };
      return [...ws, next];
    });
  }, [topZ]);

  // Expose a simple cross-component event via window for now
  React.useEffect(() => {
    const handler = (e: any) => {
      if (!e?.detail) return;
      open(e.detail as OpenRequest);
    };
    window.addEventListener("open-app", handler as EventListener);
    return () => window.removeEventListener("open-app", handler as EventListener);
  }, [open]);

  return (
    <>
      {windows.map(w => (
        <Window
          key={w.id}
          id={w.id}
          title={w.title}
          initialX={w.x}
          initialY={w.y}
          z={w.z}
          onClose={close}
          onFocus={focus}
          onMove={move}
        >
          {w.content}
        </Window>
      ))}
    </>
  );
}

export function requestOpenApp(req: OpenRequest) {
  const ev = new CustomEvent("open-app", { detail: req });
  window.dispatchEvent(ev);
}


