import type { Point } from "@/lib/editor/geometry";
import type { EraserSize, PressureCurve, Settings, Smoothing } from "@/lib/settings";

/** [x, y, pressure] in page units. */
export type InkSample = [number, number, number];

type PointerInfo = { pointerType: string; pressure: number };

/** Length of the "string" the ink trails behind the pointer, in screen px. */
const STRING_LENGTH: Record<Smoothing, number> = { off: 0, light: 2.5, strong: 12 };

/** Exponent applied to raw pressure: below 1, light touches already draw thick. */
const PRESSURE_GAMMA: Record<Exclude<PressureCurve, "off">, number> = { soft: 0.6, balanced: 1, firm: 1.7 };

/** Eraser reach around the pointer, in screen px. */
export const ERASER_RADIUS: Record<EraserSize, number> = { fine: 6, medium: 12, wide: 20 };

export const eraserRadius = (s: Settings) => ERASER_RADIUS[s[s.device].eraser];

/**
 * Pressure stored with a sample. Exactly 0.5 means "no pressure data", which
 * the renderer replaces with thickness simulated from speed.
 */
export function samplePressure(e: PointerInfo, s: Settings): number {
  if (e.pointerType !== "pen") return 0.5;
  const raw = e.pressure || 0.5;
  // Pens without a pressure sensor report a constant 0.5; leave that marker alone.
  if (s.device !== "stylus" || raw === 0.5) return raw;
  return s.stylus.pressure === "off" ? 0.5 : raw ** PRESSURE_GAMMA[s.stylus.pressure];
}

/**
 * Smoothing length for a pointer, in screen px. With the mouse profile only
 * the mouse is steadied; a pen used alongside it keeps its raw path.
 */
export function smoothingLength(pointerType: string, s: Settings): number {
  if (s.device === "mouse") return pointerType === "mouse" ? STRING_LENGTH[s.mouse.smoothing] : 0;
  return STRING_LENGTH[s.stylus.smoothing];
}

/**
 * Pull `from` towards `to` on a string of the given length: movement shorter
 * than the string is hand jitter and returns null. Independent of how often
 * the device reports, unlike averaging.
 */
export function pullString(from: Point, to: Point, length: number): Point | null {
  if (!length) return to;
  const d = Math.hypot(to.x - from.x, to.y - from.y);
  if (d <= length) return null;
  const k = (d - length) / d;
  return { x: from.x + (to.x - from.x) * k, y: from.y + (to.y - from.y) * k };
}

/** Evenly spaced samples along a straight stroke (excluding `from`). */
export function straightSamples(from: InkSample, to: Point, spacing = 3): InkSample[] {
  const [x, y, pressure] = from;
  const n = Math.max(1, Math.ceil(Math.hypot(to.x - x, to.y - y) / spacing));
  return Array.from({ length: n }, (_, i) => {
    const t = (i + 1) / n;
    return [x + (to.x - x) * t, y + (to.y - y) * t, pressure];
  });
}
