"use client";

import { create } from "zustand";
import { desktopBridge } from "@/lib/desktop";

/** Opened in the system browser by the desktop shell. */
export const DOWNLOAD_PAGE = "https://korasa.vercel.app/#download";
export const releaseNotes = (version: string) => `https://github.com/R4M-0/korasa/releases/tag/v${version}`;

export type UpdatePhase = "idle" | "checking" | "current" | "unreachable" | "available" | "downloading" | "ready" | "failed";

interface UpdateState {
  phase: UpdatePhase;
  /** The installed version. */
  current?: string;
  /** The newer version, once one is known. */
  latest?: string;
  /** Whether this install can update itself, or is sent to the download page. */
  canInstall: boolean;
  /** 0–100 while downloading. */
  progress: number;
  /** "Later" was chosen for this version; the notice stays away until the next launch. */
  dismissed?: string;
  /** Read the installed version; stays on this machine. */
  loadInfo: () => Promise<void>;
  check: () => Promise<void>;
  /** Download the update, or open the download page where that isn't possible. */
  update: () => Promise<void>;
  /** Save, close, install and reopen. */
  restart: () => Promise<void>;
  dismiss: () => void;
}

export const useUpdateStore = create<UpdateState>()((set, get) => ({
  phase: "idle",
  canInstall: false,
  progress: 0,

  loadInfo: async () => {
    const info = await desktopBridge()?.updates.info();
    if (info && info.error === undefined) set({ current: info.current, canInstall: info.canInstall });
  },

  check: async () => {
    const updates = desktopBridge()?.updates;
    // Never step on a download that is running or waiting to be installed.
    if (!updates || ["checking", "downloading", "ready"].includes(get().phase)) return;
    set({ phase: "checking" });
    const [result] = await Promise.all([updates.check(), get().loadInfo()]);
    if (result.error !== undefined) set({ phase: "unreachable" });
    else set({ phase: result.available ? "available" : "current", latest: result.available ? result.latest : undefined });
  },

  update: async () => {
    const updates = desktopBridge()?.updates;
    if (!updates || get().phase === "downloading") return;
    if (!get().canInstall) {
      window.open(DOWNLOAD_PAGE, "_blank");
      get().dismiss();
      return;
    }
    // Asking for the update takes back an earlier "Later".
    set({ phase: "downloading", progress: 0, dismissed: undefined });
    const stop = updates.onProgress((progress) => set({ progress }));
    const result = await updates.download();
    stop();
    if (result.error !== undefined) set({ phase: "failed" });
    else set({ phase: "ready", latest: result.ready });
  },

  restart: async () => {
    const result = await desktopBridge()?.updates.install();
    if (result?.error) set({ phase: "failed" });
  },

  dismiss: () => set((s) => ({ dismissed: s.latest })),
}));
