"use client";

import { Tabs } from "@base-ui/react/tabs";
import { Download, NotebookPen, Palette, PenLine, RotateCcw } from "lucide-react";
import { useTheme } from "next-themes";
import { toast } from "sonner";
import { AppearanceSettings } from "@/components/settings/appearance-settings";
import { EditorSettings } from "@/components/settings/editor-settings";
import { InputSettings } from "@/components/settings/input-settings";
import { UpdateSettings } from "@/components/settings/update-settings";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { isDesktop } from "@/lib/desktop";
import { DEFAULT_SETTINGS } from "@/lib/settings";
import { settingsOf, useSettingsStore } from "@/stores/settings-store";
import { useUiStore, type SettingsTab } from "@/stores/ui-store";

const TABS: { id: SettingsTab; label: string; icon: typeof Palette; panel: () => React.ReactNode }[] = [
  { id: "appearance", label: "Appearance", icon: Palette, panel: () => <AppearanceSettings /> },
  { id: "input", label: "Mouse & stylus", icon: PenLine, panel: () => <InputSettings /> },
  { id: "editor", label: "Editor", icon: NotebookPen, panel: () => <EditorSettings /> },
];
/** Only the desktop app is installed, so only it has updates. */
const DESKTOP_TABS: typeof TABS = [...TABS, { id: "updates", label: "Updates", icon: Download, panel: () => <UpdateSettings /> }];

/** Mounted once in the shell. Changes apply immediately; there is nothing to save. */
export function SettingsDialog() {
  const open = useUiStore((s) => s.settingsOpen);
  const tab = useUiStore((s) => s.settingsTab);
  const setTab = useUiStore((s) => s.openSettings);
  const close = useUiStore((s) => s.closeSettings);
  const { theme, setTheme } = useTheme();
  // The dialog never renders on the server, so this can't cause a mismatch.
  const tabs = isDesktop() ? DESKTOP_TABS : TABS;

  const reset = () => {
    const before = settingsOf(useSettingsStore.getState());
    const modeBefore = theme ?? "system";
    // The device is a fact about the user's desk, not a preference to undo.
    useSettingsStore.getState().replace({ ...DEFAULT_SETTINGS, device: before.device, deviceChosen: before.deviceChosen });
    setTheme("system");
    toast("Settings reset", {
      action: {
        label: "Undo",
        onClick: () => {
          useSettingsStore.getState().replace(before);
          setTheme(modeBefore);
        },
      },
    });
  };

  return (
    <Dialog open={open} onOpenChange={(next) => !next && close()}>
      <DialogContent className="h-[min(680px,calc(100dvh-2rem))] gap-0 overflow-hidden p-0 sm:max-w-[860px]">
        <Tabs.Root
          value={tab}
          onValueChange={(v) => setTab(v as SettingsTab)}
          orientation="vertical"
          className="flex min-h-0 flex-col sm:flex-row"
        >
          <div className="flex shrink-0 flex-col border-b bg-sidebar p-3 text-sidebar-foreground sm:w-52 sm:border-r sm:border-b-0">
            <DialogTitle className="px-2 pt-1 pb-3 font-display text-2xl">Settings</DialogTitle>
            <DialogDescription className="sr-only">Changes apply immediately and are kept on this device.</DialogDescription>
            <Tabs.List className="flex gap-1 overflow-x-auto sm:flex-col sm:overflow-visible">
              {tabs.map(({ id, label, icon: Icon }) => (
                <Tabs.Tab
                  key={id}
                  value={id}
                  className="flex h-8 shrink-0 items-center gap-2.5 rounded-md px-2 text-left text-[13px] text-sidebar-foreground/85 transition-colors outline-none hover:bg-sidebar-accent/70 focus-visible:ring-2 focus-visible:ring-ring/50 data-active:bg-sidebar-accent data-active:font-medium data-active:text-sidebar-accent-foreground roomy:h-10"
                >
                  <Icon className="size-4 text-muted-foreground" /> {label}
                </Tabs.Tab>
              ))}
            </Tabs.List>
            <Button variant="ghost" size="sm" onClick={reset} className="mt-2 justify-start text-muted-foreground sm:mt-auto">
              <RotateCcw /> Reset to defaults
            </Button>
          </div>
          {tabs.map(({ id, label, panel }) => (
            <Tabs.Panel key={id} value={id} className="min-h-0 min-w-0 flex-1 overflow-y-auto px-6 pt-5 pb-8 outline-none [scrollbar-width:thin]">
              <h2 className="mb-5 pr-8 text-lg font-semibold">{label}</h2>
              {panel()}
            </Tabs.Panel>
          ))}
        </Tabs.Root>
      </DialogContent>
    </Dialog>
  );
}
