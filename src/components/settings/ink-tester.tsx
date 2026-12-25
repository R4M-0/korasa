"use client";

import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { freehandPath } from "@/lib/editor/geometry";
import { pullString, samplePressure, smoothingLength, type InkSample } from "@/lib/editor/ink";
import { useSettingsStore } from "@/stores/settings-store";

/** A strip of paper that uses the same ink pipeline as the canvas. */
export function InkTester() {
  const [strokes, setStrokes] = useState<InkSample[][]>([]);
  const live = useRef<{ id: number; samples: InkSample[]; tip: InkSample } | null>(null);
  const { penColor, penWidth } = useSettingsStore((s) => s.editor);

  const show = (samples: InkSample[], first = false) => setStrokes((all) => [...(first ? all : all.slice(0, -1)), [...samples]]);
  const at = (e: PointerEvent, box: DOMRect): InkSample => [
    e.clientX - box.left,
    e.clientY - box.top,
    samplePressure(e, useSettingsStore.getState()),
  ];

  return (
    <div className="relative">
      <svg
        role="img"
        aria-label="Try your pen here"
        className="block h-28 w-full cursor-crosshair touch-none rounded-lg border bg-paper select-none"
        onPointerDown={(e) => {
          if (e.button !== 0 || (live.current && e.pointerType === "touch")) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          const tip = at(e.nativeEvent, e.currentTarget.getBoundingClientRect());
          live.current = { id: e.pointerId, samples: [tip], tip };
          show([tip], true);
        }}
        onPointerMove={(e) => {
          const stroke = live.current;
          if (stroke?.id !== e.pointerId) return;
          const box = e.currentTarget.getBoundingClientRect();
          const length = smoothingLength(e.pointerType, useSettingsStore.getState());
          const events = e.nativeEvent.getCoalescedEvents?.() ?? [];
          for (const ev of events.length ? events : [e.nativeEvent]) {
            stroke.tip = at(ev, box);
            const [x, y] = stroke.samples[stroke.samples.length - 1];
            const p = pullString({ x, y }, { x: stroke.tip[0], y: stroke.tip[1] }, length);
            if (p) stroke.samples.push([p.x, p.y, stroke.tip[2]]);
          }
          show(stroke.samples);
        }}
        onPointerUp={(e) => {
          const stroke = live.current;
          if (stroke?.id !== e.pointerId) return;
          live.current = null;
          show([...stroke.samples, stroke.tip]);
        }}
        onPointerCancel={(e) => {
          if (live.current?.id === e.pointerId) live.current = null;
        }}
      >
        {strokes.map((points, i) => (
          <path key={i} d={freehandPath({ points, strokeWidth: penWidth, highlighter: false })} fill={penColor} />
        ))}
      </svg>
      {strokes.length === 0 ? (
        <p className="pointer-events-none absolute inset-0 flex items-center justify-center text-[13px] text-stone-500">
          Draw here to feel the settings below
        </p>
      ) : (
        <Button variant="outline" size="xs" className="absolute right-2 bottom-2" onClick={() => setStrokes([])}>
          Clear
        </Button>
      )}
    </div>
  );
}
