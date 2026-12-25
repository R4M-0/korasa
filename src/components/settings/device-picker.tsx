"use client";

import { Check, Mouse, PenLine } from "lucide-react";
import { moveRadioFocus } from "@/components/settings/controls";
import type { InputDevice } from "@/lib/settings";
import { cn } from "@/lib/utils";
import { useSettingsStore } from "@/stores/settings-store";

const DEVICES: { value: InputDevice; label: string; body: string; icon: typeof Mouse }[] = [
  { value: "mouse", label: "Mouse", body: "Steadier lines and a precise pointer. Trackpads too.", icon: Mouse },
  { value: "stylus", label: "Stylus", body: "Pressure, palm rejection and bigger controls.", icon: PenLine },
];

/** The mouse/stylus choice, shared by Settings and the welcome tour. */
export function DevicePicker({ className }: { className?: string }) {
  const device = useSettingsStore((s) => s.device);
  const setDevice = useSettingsStore((s) => s.setDevice);
  return (
    <div role="radiogroup" aria-label="I write with" onKeyDown={moveRadioFocus} className={cn("grid grid-cols-2 gap-2.5", className)}>
      {DEVICES.map(({ value, label, body, icon: Icon }) => {
        const checked = device === value;
        return (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={checked}
            tabIndex={checked ? 0 : -1}
            onClick={() => setDevice(value)}
            className={cn(
              "relative flex flex-col items-start rounded-lg border bg-card p-3.5 text-left transition-colors outline-none hover:border-primary/40 focus-visible:ring-3 focus-visible:ring-ring/50",
              checked && "border-primary bg-primary/6 hover:border-primary",
            )}
          >
            <span
              aria-hidden
              className={cn(
                "absolute top-3 right-3 flex size-[18px] items-center justify-center rounded-full border border-input",
                checked && "border-primary bg-primary text-primary-foreground",
              )}
            >
              {checked && <Check className="size-3" strokeWidth={3} />}
            </span>
            <Icon className={cn("size-5 text-muted-foreground", checked && "text-primary")} />
            <span className="mt-2.5 block text-sm font-medium text-foreground">{label}</span>
            <span className="mt-0.5 block text-[13px] leading-snug text-muted-foreground">{body}</span>
          </button>
        );
      })}
    </div>
  );
}
