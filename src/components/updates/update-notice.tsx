"use client";

import { useEffect } from "react";
import { toast } from "sonner";
import { isDesktop } from "@/lib/desktop";
import { useSettingsStore } from "@/stores/settings-store";
import { DOWNLOAD_PAGE, useUpdateStore } from "@/stores/update-store";

const TOAST_ID = "korasa-update";
/** Let the app settle first; it may also stay open for days. */
const FIRST_CHECK_MS = 4_000;
const RECHECK_MS = 12 * 60 * 60 * 1000;

/** Looks for a new version (if allowed in Settings) and offers it without interrupting. */
export function UpdateNotice() {
  const enabled = useSettingsStore((s) => s.updates.check);
  useEffect(() => {
    if (!enabled || !isDesktop()) return;
    const check = () => void useUpdateStore.getState().check();
    const first = setTimeout(check, FIRST_CHECK_MS);
    const again = setInterval(check, RECHECK_MS);
    return () => {
      clearTimeout(first);
      clearInterval(again);
    };
  }, [enabled]);

  const phase = useUpdateStore((s) => s.phase);
  const latest = useUpdateStore((s) => s.latest);
  const progress = useUpdateStore((s) => s.progress);
  const canInstall = useUpdateStore((s) => s.canInstall);
  const dismissed = useUpdateStore((s) => latest !== undefined && s.dismissed === latest);

  useEffect(() => {
    const { update, restart, dismiss } = useUpdateStore.getState();
    // Every phase fully describes the toast: sonner keeps old fields when an id is reused.
    const base = { id: TOAST_ID, duration: Infinity, onDismiss: dismiss, action: undefined, cancel: undefined };
    const later = { label: "Later", onClick: dismiss };
    // Sonner closes a toast when its action is clicked; this one carries on to the next phase.
    const keepOpen = (run: () => Promise<void>) => (e: React.MouseEvent) => {
      e.preventDefault();
      void run();
    };
    if (dismissed || !latest) {
      toast.dismiss(TOAST_ID);
    } else if (phase === "available") {
      toast(`Korasa ${latest} is available`, {
        ...base,
        description: canInstall ? "Your notes and settings stay as they are." : "Install it over this version. Your notes stay as they are.",
        action: canInstall ? { label: "Update", onClick: keepOpen(update) } : { label: "Download", onClick: () => void update() },
        cancel: later,
      });
    } else if (phase === "downloading") {
      toast.loading(`Downloading Korasa ${latest}`, { ...base, description: `${progress}% done. You can keep working.` });
    } else if (phase === "ready") {
      toast.success(`Korasa ${latest} is ready`, {
        ...base,
        description: "Restart to finish, or it installs when you close Korasa.",
        action: { label: "Restart", onClick: keepOpen(restart) },
        cancel: later,
      });
    } else if (phase === "failed") {
      toast.error("The update couldn’t be installed", {
        ...base,
        description: "You can download it and install it over this version.",
        action: { label: "Download", onClick: () => window.open(DOWNLOAD_PAGE, "_blank") },
        cancel: later,
      });
    }
  }, [phase, latest, progress, canInstall, dismissed]);

  return null;
}
