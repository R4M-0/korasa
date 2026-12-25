"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export type SettingsTab = "appearance" | "input" | "editor" | "updates";

/** Per-device UI preferences (persisted to localStorage). */
interface UiState {
  sidebarCollapsed: boolean;
  /** Ids of expanded collections/projects in the sidebar tree. */
  expanded: Record<string, boolean>;
  commandOpen: boolean;
  settingsOpen: boolean;
  settingsTab: SettingsTab;
  /** Intro tours the user has finished or skipped. */
  toursSeen: Record<string, boolean>;
  toggleSidebar: () => void;
  setSidebarCollapsed: (v: boolean) => void;
  setExpanded: (id: string, v: boolean) => void;
  setCommandOpen: (v: boolean) => void;
  /** Open Settings, on a given tab or wherever it was last left. */
  openSettings: (tab?: SettingsTab) => void;
  closeSettings: () => void;
  setTourSeen: (id: string, seen: boolean) => void;
}

export const useUiStore = create<UiState>()(
  persist(
    (set) => ({
      sidebarCollapsed: false,
      expanded: {},
      commandOpen: false,
      settingsOpen: false,
      settingsTab: "appearance",
      toursSeen: {},
      toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
      setSidebarCollapsed: (v) => set({ sidebarCollapsed: v }),
      setExpanded: (id, v) => set((s) => ({ expanded: { ...s.expanded, [id]: v } })),
      setCommandOpen: (v) => set({ commandOpen: v }),
      openSettings: (tab) => set((s) => ({ settingsOpen: true, settingsTab: tab ?? s.settingsTab })),
      closeSettings: () => set({ settingsOpen: false }),
      setTourSeen: (id, seen) => set((s) => ({ toursSeen: { ...s.toursSeen, [id]: seen } })),
    }),
    {
      name: "korasa.ui",
      partialize: (s) => ({ sidebarCollapsed: s.sidebarCollapsed, expanded: s.expanded, toursSeen: s.toursSeen }),
    },
  ),
);
