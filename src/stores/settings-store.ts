"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { DEFAULT_SETTINGS, parseSettings, SETTINGS_KEY, type InputDevice, type Settings } from "@/lib/settings";

type Section = "mouse" | "stylus" | "appearance" | "editor" | "updates";

interface SettingsState extends Settings {
  /** Choose between mouse and stylus; each keeps its own options. */
  setDevice: (device: InputDevice) => void;
  /** Stop offering the choice without making it. */
  dismissDeviceHint: () => void;
  update: <K extends Section>(section: K, patch: Partial<Settings[K]>) => void;
  replace: (settings: Settings) => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist<SettingsState, [], [], Settings>(
    (set) => ({
      ...DEFAULT_SETTINGS,
      setDevice: (device) => set({ device, deviceChosen: true }),
      dismissDeviceHint: () => set({ deviceChosen: true }),
      update: (section, patch) => set((s) => ({ [section]: { ...s[section], ...patch } }) as Partial<SettingsState>),
      replace: (settings) => set(settings),
    }),
    {
      name: SETTINGS_KEY,
      partialize: settingsOf,
      merge: (persisted, current) => ({ ...current, ...parseSettings(persisted) }),
    },
  ),
);

/** The plain settings, without the store's actions. */
export function settingsOf(s: Settings): Settings {
  const { device, deviceChosen, mouse, stylus, appearance, editor, updates } = s;
  return { device, deviceChosen, mouse, stylus, appearance, editor, updates };
}
