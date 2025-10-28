"use client";

import Image from "next/image";
import React from "react";

export type AppIconProps = {
  id: string;
  name: string;
  iconSrc: string;
  onOpen: (id: string) => void;
};

export default function AppIcon({ id, name, iconSrc, onOpen }: AppIconProps) {
  return (
    <button
      type="button"
      onClick={() => onOpen(id)}
      className="group flex flex-col items-center gap-2 rounded-2xl p-2 hover:bg-black/5 dark:hover:bg-white/10"
    >
      <div className="size-16 rounded-2xl bg-white/70 dark:bg-white/10 shadow-sm grid place-items-center ring-1 ring-black/5 dark:ring-white/10">
        <Image src={iconSrc} alt={name} width={40} height={40} className="drop-shadow" />
      </div>
      <span className="text-xs text-black/80 dark:text-white/80 group-hover:underline">
        {name}
      </span>
    </button>
  );
}


