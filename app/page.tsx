"use client";

import Desktop from "./components/Desktop";
import WindowManager from "./components/WindowManager";

export default function Home() {
  return (
    <div className="min-h-screen w-full overflow-hidden">
      <Desktop />
      <WindowManager />
    </div>
  );
}
