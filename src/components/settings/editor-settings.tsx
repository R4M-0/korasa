"use client";

import { PanelBottom, PanelLeft, PanelRight } from "lucide-react";
import { INK_COLORS, Swatch } from "@/components/editor/toolbar/primitives";
import { BACKGROUND_LABELS } from "@/components/editor/render/paper-background";
import { Group, Row, Segmented, SwitchRow } from "@/components/settings/controls";
import { FONT_LABELS, FONT_STACKS } from "@/lib/editor/fonts";
import { BACKGROUNDS, FONT_FAMILIES } from "@/lib/editor/scene";
import { PEN_WIDTHS, TEXT_SIZES } from "@/lib/settings";
import { useSettingsStore } from "@/stores/settings-store";

export function EditorSettings() {
  const ed = useSettingsStore((s) => s.editor);
  const update = useSettingsStore((s) => s.update);
  return (
    <>
      <Group title="Workspace">
        <Row label="Toolbar" hint="Put the tools beside your free hand to keep the page clear.">
          <Segmented
            label="Toolbar"
            value={ed.dock}
            options={[
              { value: "left", label: <><PanelLeft /> Left</> },
              { value: "bottom", label: <><PanelBottom /> Bottom</> },
              { value: "right", label: <><PanelRight /> Right</> },
            ]}
            onChange={(dock) => update("editor", { dock })}
          />
        </Row>
        <Row label="Open projects at">
          <Segmented
            label="Open projects at"
            value={ed.openZoom}
            options={[
              { value: "width", label: "Reading size" },
              { value: "fit", label: "Whole page" },
            ]}
            onChange={(openZoom) => update("editor", { openZoom })}
          />
        </Row>
        <SwitchRow
          label="Keep shape tools active"
          hint="Draw several shapes or arrows in a row without picking the tool again."
          checked={ed.keepTool}
          onChange={(keepTool) => update("editor", { keepTool })}
        />
      </Group>

      <Group title="New pages and text">
        <Row label="Paper for new projects">
          <Segmented
            label="Paper for new projects"
            value={ed.background}
            options={BACKGROUNDS.map((b) => ({ value: b, label: BACKGROUND_LABELS[b] }))}
            onChange={(background) => update("editor", { background })}
          />
        </Row>
        <Row label="Text font">
          <Segmented
            label="Text font"
            value={ed.font}
            options={FONT_FAMILIES.map((f) => ({ value: f, label: <span style={{ fontFamily: FONT_STACKS[f] }}>{FONT_LABELS[f]}</span> }))}
            onChange={(font) => update("editor", { font })}
          />
        </Row>
        <Row label="Text size">
          <Segmented
            label="Text size"
            value={ed.fontSize}
            options={TEXT_SIZES.map((n) => ({ value: n as number, label: <span className="tabular-nums">{n}</span> }))}
            onChange={(fontSize) => update("editor", { fontSize })}
          />
        </Row>
      </Group>

      <Group title="Pen">
        <Row label="Ink">
          <div role="group" aria-label="Ink" className="flex flex-wrap gap-1.5">
            {INK_COLORS.map((c) => (
              <Swatch key={c} color={c} selected={c === ed.penColor.toLowerCase()} onPick={() => update("editor", { penColor: c })} />
            ))}
          </div>
        </Row>
        <Row label="Thickness">
          <Segmented
            label="Thickness"
            value={ed.penWidth}
            options={PEN_WIDTHS.map((w) => ({
              value: w as number,
              name: `${w}px`,
              label: <span className="rounded-full bg-current" style={{ width: w + 2, height: w + 2 }} />,
            }))}
            onChange={(penWidth) => update("editor", { penWidth })}
          />
        </Row>
      </Group>
    </>
  );
}
