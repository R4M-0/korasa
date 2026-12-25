"use client";

import { useEffect } from "react";
import { Group, Row, SwitchRow } from "@/components/settings/controls";
import { Button } from "@/components/ui/button";
import { useSettingsStore } from "@/stores/settings-store";
import { DOWNLOAD_PAGE, releaseNotes, useUpdateStore } from "@/stores/update-store";

export function UpdateSettings() {
  const automatic = useSettingsStore((s) => s.updates.check);
  const updateSettings = useSettingsStore((s) => s.update);
  const { phase, current, latest, canInstall, progress, loadInfo, check, update, restart } = useUpdateStore();
  useEffect(() => void loadInfo(), [loadInfo]);

  const status = {
    idle: "Not checked yet.",
    checking: "Checking…",
    current: "This is the latest version.",
    unreachable: "Couldn’t reach GitHub. Check your connection and try again.",
    available: `Korasa ${latest} is available.`,
    downloading: `Downloading Korasa ${latest}: ${progress}%`,
    ready: `Korasa ${latest} is ready. It installs when you restart or close Korasa.`,
    failed: "The update couldn’t be installed. You can download it instead.",
  }[phase];

  return (
    <>
      <Group title="This version">
        <Row label={current ? `Korasa ${current}` : "Korasa"} hint={<span role="status">{status}</span>}>
          {phase === "available" ? (
            <Button size="sm" onClick={() => void update()}>
              {canInstall ? "Update" : "Download"}
            </Button>
          ) : phase === "ready" ? (
            <Button size="sm" onClick={() => void restart()}>
              Restart
            </Button>
          ) : phase === "failed" ? (
            <Button size="sm" onClick={() => window.open(DOWNLOAD_PAGE, "_blank")}>
              Download
            </Button>
          ) : (
            <Button size="sm" variant="outline" disabled={phase === "checking" || phase === "downloading"} onClick={() => void check()}>
              Check now
            </Button>
          )}
        </Row>
        {latest && (
          <Row label="What’s new">
            <Button size="sm" variant="outline" onClick={() => window.open(releaseNotes(latest), "_blank")}>
              Read on GitHub
            </Button>
          </Row>
        )}
      </Group>
      <Group title="Privacy">
        <SwitchRow
          label="Check for updates automatically"
          hint="Asks GitHub for the latest version number when Korasa opens. Nothing about you or your notes is sent."
          checked={automatic}
          onChange={(value) => updateSettings("updates", { check: value })}
        />
      </Group>
    </>
  );
}
