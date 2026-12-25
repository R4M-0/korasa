"use client";

import { useEffect } from "react";
import { useUiStore } from "@/stores/ui-store";

export function isTypingTarget(target: EventTarget | null) {
  const el = target as HTMLElement | null;
  if (!el) return false;
  const tag = el.tagName;
  return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || el.isContentEditable;
}

/** App-wide shortcuts: Mod+K (palette) and Mod+, (settings) work anywhere, Mod+\ (sidebar) outside text. */
export function useGlobalShortcuts() {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const mod = e.metaKey || e.ctrlKey;
      if (!mod || e.altKey) return;
      const key = e.key.toLowerCase();
      if (key === "k" && !e.shiftKey) {
        e.preventDefault();
        const s = useUiStore.getState();
        s.setCommandOpen(!s.commandOpen);
      } else if (key === "," && !e.shiftKey) {
        e.preventDefault();
        const s = useUiStore.getState();
        if (s.settingsOpen) s.closeSettings();
        else s.openSettings();
      } else if (e.key === "\\" && !isTypingTarget(e.target)) {
        e.preventDefault();
        useUiStore.getState().toggleSidebar();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
}
