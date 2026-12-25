"use client";

import {
  ArrowUpRight,
  Circle,
  Diamond,
  Eraser,
  Hand,
  Highlighter,
  ImagePlus,
  Lock,
  LockOpen,
  Minus,
  MousePointer2,
  PenLine,
  Square,
  Type,
} from "lucide-react";
import { IconButton, ToolbarDivider, ToolbarSurface } from "@/components/editor/toolbar/primitives";
import { insertImages, pickImages } from "@/lib/editor/images";
import type { Tool } from "@/lib/editor/objects";
import type { DockPosition } from "@/lib/settings";
import { cn } from "@/lib/utils";
import { editor, useEditorStore } from "@/stores/editor-store";

const GROUPS: { tool: Tool; label: string; key: string; icon: React.ReactNode }[][] = [
  [
    { tool: "select", label: "Select", key: "V", icon: <MousePointer2 /> },
    { tool: "hand", label: "Pan", key: "H / Space", icon: <Hand /> },
  ],
  [{ tool: "text", label: "Text", key: "T", icon: <Type /> }],
  [
    { tool: "pen", label: "Pen", key: "P", icon: <PenLine /> },
    { tool: "highlighter", label: "Highlighter", key: "M", icon: <Highlighter /> },
    { tool: "eraser", label: "Eraser", key: "E", icon: <Eraser /> },
  ],
  [
    { tool: "rect", label: "Rectangle", key: "R", icon: <Square /> },
    { tool: "ellipse", label: "Ellipse", key: "O", icon: <Circle /> },
    { tool: "diamond", label: "Diamond", key: "D", icon: <Diamond /> },
    { tool: "arrow", label: "Arrow / connector", key: "A", icon: <ArrowUpRight /> },
    { tool: "line", label: "Line", key: "L", icon: <Minus className="-rotate-45" /> },
  ],
];

/** Tooltips open away from the edge the dock sits on. */
const TOOLTIP_SIDE = { bottom: "top", left: "right", right: "left" } as const;

export function ToolDock({ position = "bottom" }: { position?: DockPosition }) {
  const vertical = position !== "bottom";
  const side = TOOLTIP_SIDE[position];
  const tool = useEditorStore((s) => s.tool);
  const locked = useEditorStore((s) => s.toolLocked);
  return (
    <ToolbarSurface
      role="toolbar"
      aria-label="Tools"
      aria-orientation={vertical ? "vertical" : "horizontal"}
      data-tour="tools"
      className={cn(
        "pointer-events-auto",
        vertical ? "max-h-full flex-col overflow-y-auto [scrollbar-width:none]" : "roomy:max-w-full roomy:flex-wrap roomy:justify-center",
      )}
    >
      {GROUPS.map((group, i) => (
        <div key={i} className={cn("flex items-center gap-0.5", vertical && "flex-col")}>
          {i > 0 && <ToolbarDivider vertical={vertical} />}
          {group.map((t) => (
            <IconButton key={t.tool} label={t.label} shortcut={t.key} active={tool === t.tool} side={side} onClick={() => editor.setTool(t.tool)}>
              {t.icon}
            </IconButton>
          ))}
        </div>
      ))}
      <ToolbarDivider vertical={vertical} />
      <IconButton
        label="Insert image"
        shortcut="I"
        side={side}
        onClick={() => {
          const pageId = useEditorStore.getState().activePageId;
          if (pageId) pickImages((files) => void insertImages(files, pageId));
        }}
      >
        <ImagePlus />
      </IconButton>
      <IconButton
        label={locked ? "Keep tool active: on" : "Keep tool active after drawing"}
        side={side}
        active={locked}
        onClick={() => editor.toggleToolLock()}
      >
        {locked ? <Lock /> : <LockOpen />}
      </IconButton>
    </ToolbarSurface>
  );
}
