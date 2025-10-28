"use client";

import React from "react";
import AppIcon from "../components/AppIcon";
import { apps } from "../lib/apps";
import { requestOpenApp } from "../components/WindowManager";
import FlipClock from "./FlipClock";

export default function Desktop() {
  return (
    <div className="relative min-h-screen w-full">
      <div className="absolute inset-0 grid place-items-center pointer-events-none select-none">
        <FlipClock />
      </div>
      <div className="relative p-6 grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-4 max-w-[1200px]">
        {apps.map(app => (
          <AppIcon
            key={app.id}
            id={app.id}
            name={app.name}
            iconSrc={app.iconSrc}
            onOpen={(id) => {
              const meta = apps.find(a => a.id === id)!;
              requestOpenApp({ appId: meta.id, title: meta.name, content: meta.launch() });
            }}
          />
        ))}
      </div>
    </div>
  );
}


