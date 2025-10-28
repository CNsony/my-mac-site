import React from "react";
import SimpleNotes from "../components/SimpleNotes";
import Photos from "../components/Photos";

export type AppMeta = {
  id: string;
  name: string;
  type: "app" | "folder";
  iconSrc: string;
  launch: () => React.ReactNode;
};

export const apps: AppMeta[] = [
  {
    id: "notes",
    name: "备忘录",
    type: "app",
    iconSrc: "/file.svg",
    launch: () => <SimpleNotes />,
  },
  {
    id: "photos",
    name: "相册",
    type: "app",
    iconSrc: "/globe.svg",
    launch: () => <Photos />,
  },
  {
    id: "folder-tools",
    name: "工具",
    type: "folder",
    iconSrc: "/window.svg",
    launch: () => (
      <div className="space-y-3">
        <div className="text-sm">这里可以放子应用或说明内容。</div>
      </div>
    ),
  },
];


