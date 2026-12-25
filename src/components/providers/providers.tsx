"use client";

import { useLayoutEffect } from "react";
import { ThemeProvider } from "next-themes";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { applySettings, SETTINGS_KEY } from "@/lib/settings";
import { useSettingsStore } from "@/stores/settings-store";

/** Keeps <html> in step with the settings, including changes made in other tabs. */
function SettingsSync() {
  useLayoutEffect(() => {
    const apply = () => applySettings(document.documentElement, useSettingsStore.getState());
    apply();
    const unsubscribe = useSettingsStore.subscribe(apply);
    const onStorage = (e: StorageEvent) => {
      if (e.key === SETTINGS_KEY) void useSettingsStore.persist.rehydrate();
    };
    window.addEventListener("storage", onStorage);
    return () => {
      unsubscribe();
      window.removeEventListener("storage", onStorage);
    };
  }, []);
  return null;
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      <SettingsSync />
      <TooltipProvider delay={400}>
        {children}
        <Toaster position="bottom-right" />
      </TooltipProvider>
    </ThemeProvider>
  );
}
