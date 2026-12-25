"use client";

import { Check, Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Group, moveRadioFocus, Row, Segmented, SwitchRow } from "@/components/settings/controls";
import { ACCENTS, PALETTES, type Accent, type Palette } from "@/lib/settings";
import { cn } from "@/lib/utils";
import { useSettingsStore } from "@/stores/settings-store";

const PALETTE_LABELS: Record<Palette, string> = {
  paper: "Paper",
  graphite: "Graphite",
  mat: "Cutting mat",
  blueprint: "Blueprint",
  kraft: "Kraft",
  eraser: "Pink eraser",
  violet: "Violet ink",
  contrast: "High contrast",
};

const ACCENT_LABELS: Record<Accent, string> = {
  theme: "Match the theme",
  blue: "Blue",
  teal: "Teal",
  green: "Green",
  rust: "Rust",
  rose: "Rose",
  violet: "Violet",
};

/** A tiny desk drawn with the theme's own tokens, in the current light/dark mode. */
function PalettePreview({ palette }: { palette: Palette }) {
  return (
    <span data-palette={palette} aria-hidden className="flex h-[74px] overflow-hidden rounded-t-[7px] border-b border-border">
      <span className="flex w-[30%] flex-col gap-1.5 border-r border-sidebar-border bg-sidebar p-2">
        <span className="h-2 rounded-[2px] bg-primary" />
        <span className="h-1 w-4/5 rounded-full bg-muted-foreground/50" />
        <span className="h-1 w-3/5 rounded-full bg-muted-foreground/50" />
      </span>
      <span className="flex flex-1 justify-center bg-desk pt-3">
        <span className="w-[46%] space-y-[5px] rounded-t-[2px] bg-paper px-1.5 pt-2 shadow-[var(--paper-shadow)]">
          <span className="block h-[3px] w-3/5 rounded-full bg-[#1f1d1a]/75" />
          <span className="block h-px bg-[#9db4d6]" />
          <span className="block h-px bg-[#9db4d6]" />
          <span className="block h-[3px] w-2/5 rounded-full bg-selection" />
        </span>
      </span>
    </span>
  );
}

export function AppearanceSettings() {
  const { theme, setTheme } = useTheme();
  const look = useSettingsStore((s) => s.appearance);
  const update = useSettingsStore((s) => s.update);

  return (
    <>
      <Group title="Theme">
        <Row label="Mode">
          <Segmented
            label="Mode"
            value={theme}
            options={[
              { value: "light", label: <><Sun /> Light</> },
              { value: "dark", label: <><Moon /> Dark</> },
              { value: "system", label: <><Monitor /> System</> },
            ]}
            onChange={setTheme}
          />
        </Row>
        <div role="radiogroup" aria-label="Theme" onKeyDown={moveRadioFocus} className="grid grid-cols-2 gap-2.5 py-3 sm:grid-cols-4">
          {PALETTES.map((p) => {
            const checked = look.palette === p;
            return (
              <button
                key={p}
                type="button"
                role="radio"
                aria-checked={checked}
                tabIndex={checked ? 0 : -1}
                onClick={() => update("appearance", { palette: p })}
                className={cn(
                  "rounded-lg border bg-card text-left transition-colors outline-none hover:border-primary/40 focus-visible:ring-3 focus-visible:ring-ring/50",
                  checked && "border-primary ring-1 ring-primary hover:border-primary",
                )}
              >
                <PalettePreview palette={p} />
                <span className="flex items-center justify-between px-2.5 py-1.5 text-[13px]">
                  {PALETTE_LABELS[p]}
                  {checked && <Check aria-hidden className="size-3.5 text-primary" />}
                </span>
              </button>
            );
          })}
        </div>
        <Row label="Accent" hint={ACCENT_LABELS[look.accent]}>
          <div role="radiogroup" aria-label="Accent" onKeyDown={moveRadioFocus} className="flex items-center gap-2">
            {ACCENTS.map((a) => {
              const checked = look.accent === a;
              return (
                <button
                  key={a}
                  type="button"
                  role="radio"
                  aria-checked={checked}
                  aria-label={ACCENT_LABELS[a]}
                  title={ACCENT_LABELS[a]}
                  tabIndex={checked ? 0 : -1}
                  onClick={() => update("appearance", { accent: a })}
                  className={cn(
                    "rounded-full outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                    checked && "ring-2 ring-foreground/60 ring-offset-2 ring-offset-popover",
                  )}
                >
                  {a === "theme" ? (
                    <span data-palette={look.palette} className="block size-6 rounded-full border border-foreground/15 bg-[linear-gradient(135deg,var(--desk)_50%,var(--primary)_50%)] roomy:size-8" />
                  ) : (
                    <span data-accent={a} className="block size-6 rounded-full bg-[oklch(0.55_var(--ink-c)_var(--ink-h))] roomy:size-8" />
                  )}
                </button>
              );
            })}
          </div>
        </Row>
      </Group>

      <Group title="Desk and paper">
        <Row label="Desk pattern">
          <Segmented
            label="Desk pattern"
            value={look.desk}
            options={[
              { value: "dots", label: "Dots" },
              { value: "grid", label: "Grid" },
              { value: "plain", label: "Plain" },
            ]}
            onChange={(desk) => update("appearance", { desk })}
          />
        </Row>
        <Row label="Paper on screen" hint="Easier on the eyes at night. Exports and prints stay white.">
          <Segmented
            label="Paper on screen"
            value={look.sheet}
            options={[
              { value: "white", label: "White" },
              { value: "cream", label: "Cream" },
              { value: "dim", label: "Dimmed" },
            ]}
            onChange={(sheet) => update("appearance", { sheet })}
          />
        </Row>
      </Group>

      <Group title="Interface">
        <Row label="Headings">
          <Segmented
            label="Headings"
            value={look.headings}
            options={[
              { value: "classic", label: <span data-headings="classic" className="font-display text-[17px] leading-none">Classic</span> },
              { value: "handwritten", label: <span data-headings="handwritten" className="font-display text-[18px] leading-none">Handwritten</span> },
              { value: "plain", label: <span data-headings="plain" className="font-display text-[13px]">Plain</span> },
            ]}
            onChange={(headings) => update("appearance", { headings })}
          />
        </Row>
        <Row label="Corners">
          <Segmented
            label="Corners"
            value={look.corners}
            options={[
              { value: "sharp", label: "Sharp" },
              { value: "soft", label: "Soft" },
              { value: "round", label: "Round" },
            ]}
            onChange={(corners) => update("appearance", { corners })}
          />
        </Row>
        <SwitchRow
          label="Reduce motion"
          hint="Turns off animations and transitions."
          checked={look.reduceMotion}
          onChange={(reduceMotion) => update("appearance", { reduceMotion })}
        />
      </Group>
    </>
  );
}
