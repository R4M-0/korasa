"use client";

import { useId, type ReactNode } from "react";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";

/** A titled run of settings. */
export function Group({ title, children }: { title: string; children: ReactNode }) {
  const id = useId();
  return (
    <section aria-labelledby={id} className="mt-8 first:mt-0">
      <h3 id={id} className="mb-1 text-[13px] font-semibold">
        {title}
      </h3>
      <div className="divide-y">{children}</div>
    </section>
  );
}

/** Label and explanation on the left, control on the right (stacks when narrow). */
export function Row({ label, hint, id, children }: { label: string; hint?: ReactNode; id?: string; children: ReactNode }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-3">
      <div className="min-w-0 flex-[1_1_220px]">
        <div id={id} className="text-sm">
          {label}
        </div>
        {hint && <div className="mt-0.5 text-[13px] leading-snug text-pretty text-muted-foreground">{hint}</div>}
      </div>
      {children}
    </div>
  );
}

/** Arrow keys move between the options of a radio group, as the role promises. */
export function moveRadioFocus(e: React.KeyboardEvent<HTMLElement>) {
  const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
  if (!step) return;
  const radios = Array.from(e.currentTarget.querySelectorAll<HTMLElement>('[role="radio"]'));
  const i = radios.indexOf(document.activeElement as HTMLElement);
  if (i === -1) return;
  e.preventDefault();
  const next = radios[(i + step + radios.length) % radios.length];
  next.focus();
  next.click();
}

export interface Option<T extends string | number> {
  value: T;
  label: ReactNode;
  /** Accessible name when the label isn't text. */
  name?: string;
}

/** Segmented single choice. */
export function Segmented<T extends string | number>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T | undefined;
  options: readonly Option<T>[];
  onChange: (value: T) => void;
}) {
  return (
    <div role="radiogroup" aria-label={label} onKeyDown={moveRadioFocus} className="flex shrink-0 items-center rounded-lg bg-muted p-0.5">
      {options.map((o, i) => {
        const checked = o.value === value;
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={checked}
            aria-label={o.name}
            title={o.name}
            tabIndex={checked || (value === undefined && i === 0) ? 0 : -1}
            onClick={() => onChange(o.value)}
            className={cn(
              "flex h-7 min-w-9 items-center justify-center gap-1.5 rounded-md px-2.5 text-[13px] text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/60 roomy:h-9 [&_svg]:size-4",
              checked && "bg-card text-foreground shadow-xs ring-1 ring-foreground/8 dark:bg-foreground/14",
            )}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

export function SwitchRow({
  label,
  hint,
  checked,
  onChange,
}: {
  label: string;
  hint?: ReactNode;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  const id = useId();
  return (
    <Row label={label} hint={hint} id={id}>
      <Switch checked={checked} onCheckedChange={onChange} aria-labelledby={id} />
    </Row>
  );
}
