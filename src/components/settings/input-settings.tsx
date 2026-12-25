"use client";

import { Group, Row, Segmented, SwitchRow } from "@/components/settings/controls";
import { DevicePicker } from "@/components/settings/device-picker";
import { InkTester } from "@/components/settings/ink-tester";
import type { EraserSize, Smoothing } from "@/lib/settings";
import { useSettingsStore } from "@/stores/settings-store";

const SMOOTHING_OPTIONS: { value: Smoothing; label: string }[] = [
  { value: "off", label: "Off" },
  { value: "light", label: "Light" },
  { value: "strong", label: "Strong" },
];
const ERASER_OPTIONS: { value: EraserSize; label: string }[] = [
  { value: "fine", label: "Fine" },
  { value: "medium", label: "Medium" },
  { value: "wide", label: "Wide" },
];

export function InputSettings() {
  const device = useSettingsStore((s) => s.device);
  return (
    <>
      <Group title="I write with">
        <div className="space-y-2.5 pt-2">
          <DevicePicker />
          <InkTester />
        </div>
      </Group>
      {device === "mouse" ? <MouseOptions /> : <StylusOptions />}
    </>
  );
}

function MouseOptions() {
  const mouse = useSettingsStore((s) => s.mouse);
  const update = useSettingsStore((s) => s.update);
  return (
    <Group title="Mouse">
      <Row label="Steady my lines" hint="Evens out hand jitter while you draw. Hold Shift for a perfectly straight line.">
        <Segmented label="Steady my lines" value={mouse.smoothing} options={SMOOTHING_OPTIONS} onChange={(smoothing) => update("mouse", { smoothing })} />
      </Row>
      <Row
        label="Scroll wheel"
        hint={mouse.wheel === "zoom" ? "Rolls in and out of the page. Hold Space and drag to move around." : "Moves up and down the pages. Hold Ctrl or ⌘ to zoom."}
      >
        <Segmented
          label="Scroll wheel"
          value={mouse.wheel}
          options={[
            { value: "scroll", label: "Scrolls" },
            { value: "zoom", label: "Zooms" },
          ]}
          onChange={(wheel) => update("mouse", { wheel })}
        />
      </Row>
      <Row label="Eraser size">
        <Segmented label="Eraser size" value={mouse.eraser} options={ERASER_OPTIONS} onChange={(eraser) => update("mouse", { eraser })} />
      </Row>
    </Group>
  );
}

function StylusOptions() {
  const stylus = useSettingsStore((s) => s.stylus);
  const update = useSettingsStore((s) => s.update);
  return (
    <>
      <Group title="Ink">
        <Row label="Pressure" hint="How hard you press for a thick line. Soft suits a light hand.">
          <Segmented
            label="Pressure"
            value={stylus.pressure}
            options={[
              { value: "off", label: "Off" },
              { value: "soft", label: "Soft" },
              { value: "balanced", label: "Balanced" },
              { value: "firm", label: "Firm" },
            ]}
            onChange={(pressure) => update("stylus", { pressure })}
          />
        </Row>
        <Row label="Steady my lines" hint="Off keeps handwriting crisp; stronger settings suit drawing.">
          <Segmented label="Steady my lines" value={stylus.smoothing} options={SMOOTHING_OPTIONS} onChange={(smoothing) => update("stylus", { smoothing })} />
        </Row>
        <Row label="Eraser size">
          <Segmented label="Eraser size" value={stylus.eraser} options={ERASER_OPTIONS} onChange={(eraser) => update("stylus", { eraser })} />
        </Row>
      </Group>
      <Group title="Hand and pen buttons">
        <Row
          label="Fingers"
          hint={
            stylus.fingers === "move"
              ? "One finger moves the page, two zoom. Your resting palm is ignored."
              : "Fingers draw too. Pick this for a rubber-tipped stylus, which screens see as a finger."
          }
        >
          <Segmented
            label="Fingers"
            value={stylus.fingers}
            options={[
              { value: "move", label: "Move the page" },
              { value: "draw", label: "Draw" },
            ]}
            onChange={(fingers) => update("stylus", { fingers })}
          />
        </Row>
        <Row label="Side button" hint="What the pen does while you hold it. Flipping to the eraser end always erases.">
          <Segmented
            label="Side button"
            value={stylus.button}
            options={[
              { value: "erase", label: "Erase" },
              { value: "pan", label: "Move page" },
              { value: "menu", label: "Menu" },
            ]}
            onChange={(button) => update("stylus", { button })}
          />
        </Row>
      </Group>
      <Group title="Comfort">
        <SwitchRow
          label="Start with the pen"
          hint="Projects open with the pen in hand, ready to write."
          checked={stylus.penReady}
          onChange={(penReady) => update("stylus", { penReady })}
        />
        <SwitchRow
          label="Larger controls"
          hint="Bigger tools, colours and resize handles, easier to hit with a pen."
          checked={stylus.largeControls}
          onChange={(largeControls) => update("stylus", { largeControls })}
        />
      </Group>
    </>
  );
}
